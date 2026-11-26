// src/world/SeaFog.js
import * as THREE from 'three';
import { mistTexture } from '../utils/CanvasTextures.js';

/**
 * AJUSTES DA NÉVOA (tudo o que se acerta a olho fica aqui).
 *
 * `stages`: a cada marco da história a névoa baixa para o `level` indicado (1 = névoa cheia, 0 = mar limpo, como era
 * antes da névoa existir). O último marco já cumprido vale; sem nenhum, vale `startLevel`. O nível sobe e desce
 * devagar (`duration` segundos, com entrada e saída suaves), nunca de uma vez.
 */
export const FOG = {
  startLevel: 1.0,
  stages: [
    { flag: 'note-found', level: 0.78 }, // bilhete do avô: o naufrágio vira o destino
    { flag: 'dutra-rescued', level: 0.58 }, // Dutra a bordo: a Ilha da Lanterna vira o destino
    { flag: 'dutra-home', level: 0.38 }, // o Dutra pede para voltar: o porto vira o destino
    { flag: 'home-returned', level: 0.18 }, // de volta ao porto: a Ilha Final vira o destino
    { flag: 'grandfather-met', level: 0.0 }, // o reencontro: a névoa vai embora de vez
  ],
  duration: 16, // s para ir de um nível ao próximo

  mistColor: 0xaebcc6, // cinza-pérola frio; o horizonte, o mar distante e o céu baixo tendem a ela
  dense: { near: 20, far: 300 }, // fog linear com névoa cheia (limpo = o fog que o SceneManager já tinha)
  skyWash: 0.22, // quanto do céu todo (não só o horizonte) é lavado pela névoa cheia

  // bancos de névoa: planos horizontais sobre a água, com ruído que deriva com o vento
  size: 900, // lado de cada plano (acompanha a câmera); a borda some sozinha
  maxAlpha: 0.62,
  nearFade: [8, 55], // m: perto da câmera os bancos somem (nunca tela branca em cima do barco)
  // scale = 1 / (m que o ruído leva para repetir): menor = bancos maiores; speed = quanto a camada anda em relação ao vento
  layers: [
    { y: 0.9, scale: 0.0022, speed: 1.0, strength: 0.55, seed: 0.0 }, // rente à água (as cristas furam)
    { y: 3.2, scale: 0.0016, speed: 0.7, strength: 0.45, seed: 0.37 },
    { y: 6.2, scale: 0.0012, speed: 0.45, strength: 0.35, seed: 0.71 },
  ],
  wind: [1.6, 0.6], // m/s (x, z)

  // clareira: em volta do destino atual os bancos se abrem (o fog linear não dá para abrir só num lugar)
  clearing: { radiusMul: 2.4, minRadius: 45, strength: 0.85, rate: 1.2 },
};

/** Nível de névoa (0..1) para as flags da história. `hasFlag(nome)` → boolean. */
export function fogLevelFor(hasFlag) {
  let level = FOG.startLevel;
  for (const s of FOG.stages) if (hasFlag(s.flag)) level = s.level;
  return level;
}

const smoother = (k) => k * k * k * (k * (k * 6 - 15) + 10);

/**
 * SeaFog
 * A névoa do mar: some aos poucos conforme os pontos de interesse são liberados (ver `FOG.stages`).
 * Camadas, de longe para perto:
 *   1. `scene.fog` (linear): perto/longe e cor vão do fog original até a névoa cheia (as ilhas, o barco e o `Ocean`
 *      usam esse mesmo fog, então tudo some junto);
 *   2. céu (`Skybox.setFog`) e reflexo do céu na água (uniforms do `Ocean`) com a mesma cor, sem emenda no horizonte;
 *   3. bancos de névoa: planos horizontais sobre a água com ruído fractal (textura gerada por código, `mistTexture`)
 *      que deriva com o vento, com distorção do próprio ruído; somem perto da câmera e se abrem em volta do destino.
 * Com `level` 0 tudo volta exatamente ao que era antes (fog do SceneManager, céu e água sem alteração; bancos ocultos).
 *
 * Uso:
 *   const fog = new SeaFog({ scene: sceneManager.scene, skybox, ocean });
 *   fog.addTo(scene);
 *   fog.setLevel(fogLevelFor((f) => gameState.hasFlag(f)));   // a 1ª chamada vai direto ao nível (sem animação)
 *   fog.setFocus(x, z, radius);                               // clareira em volta do destino (ou fog.clearFocus())
 *   // no loop de render (câmera já movida):
 *   fog.update(delta, elapsed, camera.position);
 */
export class SeaFog {
  constructor({ scene, skybox = null, ocean = null, texture } = {}) {
    this.scene = scene;
    this.skybox = skybox;
    this.ocean = ocean;

    if (!scene.fog) scene.fog = new THREE.Fog(0x87ceeb, 100, 800);
    this.fog = scene.fog;
    this._base = { color: this.fog.color.clone(), near: this.fog.near, far: this.fog.far };
    this._mist = new THREE.Color(FOG.mistColor);

    const u = ocean?.uniforms;
    this._oceanBase = u?.uSkyHorizon
      ? { horizon: u.uSkyHorizon.value.clone(), top: u.uSkyTop.value.clone() }
      : null;

    // nível (0..1): _from → _to ao longo de FOG.duration
    this._level = FOG.startLevel;
    this._from = FOG.startLevel;
    this._to = FOG.startLevel;
    this._k = 1;
    this._first = true; // a 1ª setLevel vai direto ao nível (carregar o jogo não anima)
    this._applied = NaN;

    // clareira
    this._focus = { x: 0, z: 0, radius: 0, want: 0, w: 0 };

    // bancos de névoa
    this._texture = texture === undefined ? mistTexture() : texture; // null em Node (sem canvas)
    this._ownsTexture = texture === undefined;
    const shared = {
      uNoise: { value: this._texture },
      uTime: { value: 0 },
      uLevel: { value: FOG.startLevel },
      uColor: { value: new THREE.Color(FOG.mistColor) },
      uCam: { value: new THREE.Vector3() },
      uClear: { value: new THREE.Vector4(0, 0, 1, 0) }, // xy = centro, z = raio, w = força
      uNearFade: { value: new THREE.Vector2(FOG.nearFade[0], FOG.nearFade[1]) },
      uHalfSize: { value: FOG.size / 2 },
      uMaxAlpha: { value: FOG.maxAlpha },
      uWind: { value: new THREE.Vector2(FOG.wind[0], FOG.wind[1]) },
    };
    this._shared = shared;

    this.geometry = new THREE.PlaneGeometry(FOG.size, FOG.size, 1, 1);
    this.geometry.rotateX(-Math.PI / 2);

    this.group = new THREE.Group();
    this.group.name = 'SeaFog';
    this._layers = FOG.layers.map((L, i) => {
      const material = new THREE.ShaderMaterial({
        uniforms: {
          ...shared,
          uStrength: { value: L.strength },
          uScale: { value: L.scale },
          uSpeed: { value: L.speed },
          uSeed: { value: L.seed },
        },
        vertexShader: SeaFog.vertexShader,
        fragmentShader: SeaFog.fragmentShader,
        transparent: true,
        depthWrite: false,
        fog: false, // a névoa não é afetada por ela mesma: o fade é dela
      });
      const mesh = new THREE.Mesh(this.geometry, material);
      mesh.position.y = L.y;
      mesh.frustumCulled = false;
      mesh.renderOrder = 10 + i; // depois de tudo que é transparente, do mais baixo (mais longe) ao mais alto
      this.group.add(mesh);
      return { mesh, material, y: L.y };
    });

    this._apply(true);
  }

  /** Nível atual (0..1), já com a animação. */
  get level() {
    return this._level;
  }

  /** Nível para onde a névoa vai. */
  get target() {
    return this._to;
  }

  /** true enquanto o nível ainda anda. */
  get transitioning() {
    return this._k < 1;
  }

  /**
   * Define o nível que a névoa deve ter (0..1). A 1ª chamada (ou `{ snap: true }`) vai direto; as outras andam
   * devagar até lá (`FOG.duration`), partindo do nível de agora.
   */
  setLevel(level, { snap = false } = {}) {
    const to = THREE.MathUtils.clamp(level, 0, 1);
    if (this._first || snap) {
      this._first = false;
      this._level = this._from = this._to = to;
      this._k = 1;
      this._apply(true);
      return;
    }
    if (to === this._to) return;
    this._from = this._level;
    this._to = to;
    this._k = 0;
  }

  /** Abre uma clareira nos bancos em volta de (x, z), com o raio do destino (a clareira cresce `radiusMul` vezes). */
  setFocus(x, z, radius = 20) {
    const f = this._focus;
    f.x = x;
    f.z = z;
    f.radius = Math.max(FOG.clearing.minRadius, radius * FOG.clearing.radiusMul);
    f.want = FOG.clearing.strength;
  }

  /** Fecha a clareira (os bancos voltam a cobrir tudo). */
  clearFocus() {
    this._focus.want = 0;
  }

  addTo(scene) {
    scene.add(this.group);
  }

  /** Chame todo quadro (com a câmera já movida): anima o nível, leva os bancos à câmera e deriva o ruído. */
  update(delta, elapsed, cameraPos) {
    if (this._k < 1) {
      this._k = Math.min(1, this._k + delta / FOG.duration);
      this._level = this._from + (this._to - this._from) * smoother(this._k);
      if (this._k >= 1) this._level = this._to;
    }
    this._apply(false);

    const sh = this._shared;
    sh.uTime.value = elapsed;
    if (cameraPos) {
      sh.uCam.value.copy(cameraPos);
      this.group.position.set(cameraPos.x, 0, cameraPos.z); // os bancos usam a posição do MUNDO no ruído: não deslizam
    }

    // clareira: a força anda devagar (abre ao ganhar um destino, fecha ao perder)
    const f = this._focus;
    f.w += (f.want - f.w) * (1 - Math.exp(-FOG.clearing.rate * delta));
    if (Math.abs(f.want - f.w) < 0.001) f.w = f.want;
    sh.uClear.value.set(f.x, f.z, Math.max(f.radius, 1), f.w);
  }

  /** Aplica o nível atual ao fog, ao céu, à água e aos bancos (só se mudou, ou com `force`). */
  _apply(force) {
    const t = this._level;
    if (!force && t === this._applied) return;
    this._applied = t;

    const fog = this.fog;
    fog.near = THREE.MathUtils.lerp(this._base.near, FOG.dense.near, t);
    fog.far = THREE.MathUtils.lerp(this._base.far, FOG.dense.far, t);
    fog.color.copy(this._base.color).lerp(this._mist, t);

    this.skybox?.setFog(this._mist, t);

    if (this._oceanBase) {
      const u = this.ocean.uniforms;
      u.uSkyHorizon.value.copy(this._oceanBase.horizon).lerp(this._mist, t); // o reflexo do horizonte vira névoa
      u.uSkyTop.value.copy(this._oceanBase.top).lerp(this._mist, t * FOG.skyWash);
    }

    this._shared.uLevel.value = t;
    this.group.visible = t > 0.005;
  }

  dispose() {
    this.group.removeFromParent();
    this.geometry.dispose();
    for (const l of this._layers) l.material.dispose();
    if (this._ownsTexture) this._texture?.dispose();
  }
}

SeaFog.vertexShader = /* glsl */ `
  varying vec3 vWorld;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

SeaFog.fragmentShader = /* glsl */ `
  uniform sampler2D uNoise;
  uniform float uTime;
  uniform float uLevel;
  uniform float uStrength;
  uniform float uScale;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uHalfSize;
  uniform float uMaxAlpha;
  uniform vec3 uColor;
  uniform vec3 uCam;
  uniform vec2 uWind;
  uniform vec2 uNearFade;
  uniform vec4 uClear; // xy = centro da clareira, z = raio, w = força

  varying vec3 vWorld;

  void main() {
    // o ruído é lido pela posição do MUNDO (não desliza quando o plano acompanha a câmera) e deriva com o vento
    vec2 p = (vWorld.xz - uWind * (uTime * uSpeed)) * uScale;

    // distorção: um ruído lento entorta a leitura dos outros, para os bancos incharem e se desmancharem
    vec2 warp = texture2D(uNoise, p * 0.5 + vec2(uSeed, uSeed * 0.7) + vec2(uTime * 0.0021, -uTime * 0.0016)).rg - 0.5;
    float a = texture2D(uNoise, p + warp * 0.30 + vec2(uSeed * 1.7, 0.31)).r;                        // corpo do banco
    float b = texture2D(uNoise, p * 2.7 - warp * 0.18 + vec2(0.57, uSeed * 2.3) - vec2(uTime * 0.0016 * uSpeed)).g; // franjas
    float c = texture2D(uNoise, p * 7.3 + warp * 0.10).b;                                              // fiapos finos
    float d = a * 0.72 + b * 0.22 + c * 0.06;

    // cobertura: com mais névoa o limiar baixa e os bancos se juntam; com pouca, ficam só os maiores
    float mid = mix(0.66, 0.40, uLevel);
    float bank = smoothstep(mid - 0.19, mid + 0.19, d); // borda larga = bancos macios, sem recorte

    float horiz = distance(vWorld.xz, uCam.xz);
    float fadeNear = smoothstep(uNearFade.x, uNearFade.y, horiz);          // nunca branco em cima do barco
    float fadeFar = 1.0 - smoothstep(uHalfSize * 0.55, uHalfSize * 0.98, horiz); // a borda do plano some
    float fadeV = smoothstep(0.5, 3.0, abs(uCam.y - vWorld.y));            // sem estalo se a câmera cruzar a camada
    float clearD = distance(vWorld.xz, uClear.xy);
    float clear = mix(1.0, smoothstep(uClear.z * 0.3, uClear.z, clearD), uClear.w); // clareira em volta do destino

    float amount = mix(0.45, 1.0, uLevel) * smoothstep(0.0, 0.2, uLevel); // some por inteiro quando o nível chega a 0
    float alpha = bank * uStrength * amount * fadeNear * fadeFar * fadeV * clear;

    vec3 col = uColor * mix(0.88, 1.06, a); // miolo dos bancos um pouco mais claro que as bordas
    gl_FragColor = vec4(col, clamp(alpha, 0.0, uMaxAlpha));
    #include <colorspace_fragment>
  }
`;

export default SeaFog;