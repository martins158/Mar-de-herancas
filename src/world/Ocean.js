// src/world/Ocean.js
import * as THREE from 'three';
import { SKY, OCEAN_COLORS, SUN_DIRECTION } from '../config/constants.js';

const GRAVITY = 9.81;
const WAVE_MEAN = 0.4658;

export class Ocean {
  static WAVES = [
    { direction: 20, wavelength: 160, amplitude: 1.6 },
    { direction: -35, wavelength: 95, amplitude: 0.9 },
    { direction: 115, wavelength: 55, amplitude: 0.5 },
    { direction: 200, wavelength: 32, amplitude: 0.25 },
  ];

  constructor({
    size = 1600,
    segments = 320,
    sunDirection = new THREE.Vector3(...SUN_DIRECTION),
    sunColor = new THREE.Color(1.0, 0.92, 0.75),
    deepColor = new THREE.Color(OCEAN_COLORS.deep),
    shallowColor = new THREE.Color(OCEAN_COLORS.shallow),
    skyTopColor = new THREE.Color(SKY.top),
    skyHorizonColor = new THREE.Color(SKY.horizon),
    speedScale = 0.6,
    island = { x: -51, z: -9, rx: 34, rz: 22, fall: 2.5 }, // elipse da ilha (mundo); fall = distância (em raios) em que as ondas voltam a 100%
    island2 = null, // segunda ilha (Ilha da Lanterna): mesma ideia, { x, z, rx, rz, fall }; null = sem segunda ilha
  } = {}) {
    this.size = size;
    this.cell = size / segments;
    this.speedScale = speedScale;
    this.time = 0;

    this._deepColor = deepColor.clone();
    this._shallowColor = shallowColor.clone();
    this._petrolDeep = new THREE.Color(OCEAN_COLORS.petrolDeep);
    this._petrolShallow = new THREE.Color(OCEAN_COLORS.petrolShallow);
    this._island = { fall: 2.5, ...island };
    this._island2 = island2 ? { fall: 2.5, ...island2 } : null;

    this._waves = Ocean.WAVES.map(({ direction, wavelength, amplitude }) => {
      const angle = THREE.MathUtils.degToRad(direction);
      const k = (Math.PI * 2) / wavelength;
      return {
        dx: Math.cos(angle),
        dz: Math.sin(angle),
        k,
        omega: Math.sqrt(GRAVITY * k) * speedScale,
        amplitude,
      };
    });

    this.geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    this.geometry.rotateX(-Math.PI / 2);

    this.material = new THREE.ShaderMaterial({
      defines: { WAVE_COUNT: this._waves.length },
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uTime: { value: 0 },
          uSpeed: { value: speedScale },
          uWaves: {
            value: this._waves.map((w) => new THREE.Vector4(w.dx, w.dz, w.k, w.amplitude)),
          },
          uSunDir: { value: sunDirection.clone().normalize() },
          uSunColor: { value: sunColor.clone() },
          uDeepColor: { value: deepColor.clone() },
          uShallowColor: { value: shallowColor.clone() },
          uSkyTop: { value: skyTopColor.clone() },
          uSkyHorizon: { value: skyHorizonColor.clone() },
          uIsland: { value: new THREE.Vector4(island.x, island.z, island.rx, island.rz) },
          uIslandFall: { value: this._island.fall },
          // sem segunda ilha: centro longe do mundo, o amortecimento dela fica em 100%
          uIsland2: { value: island2 ? new THREE.Vector4(island2.x, island2.z, island2.rx, island2.rz) : new THREE.Vector4(1e6, 1e6, 1, 1) },
          uIsland2Fall: { value: this._island2 ? this._island2.fall : 2.5 },
        },
      ]),
      vertexShader: Ocean.vertexShader,
      fragmentShader: Ocean.fragmentShader,
      fog: true,
    });
    this.uniforms = this.material.uniforms;

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.onBeforeRender = (renderer, scene, camera) => this._followCamera(camera);
  }

  _followCamera(camera) {
    const e = camera.matrixWorld.elements;
    const x = Math.round(e[12] / this.cell) * this.cell;
    const z = Math.round(e[14] / this.cell) * this.cell;
    if (x !== this.mesh.position.x || z !== this.mesh.position.z) {
      this.mesh.position.set(x, 0, z);
      this.mesh.updateMatrixWorld();
    }
  }

  update(elapsedTime) {
    this.time = elapsedTime;
    this.uniforms.uTime.value = elapsedTime;
  }

  /** Fator de amortecimento de onda idêntico ao do shader (0 = calmo na costa, 1 = mar aberto). */
  _getDamping(x, z) {
    const dx = (x - this._island.x) / this._island.rx;
    const dz = (z - this._island.z) / this._island.rz;
    const d = Math.sqrt(dx * dx + dz * dz);
    // d < 1 é dentro da ilha; de 1 até `fall` o mar vai de calmo a 100% (mesma fórmula do shader)
    let damp = THREE.MathUtils.smoothstep(d, 1.0, this._island.fall);
    if (this._island2) {
      const ex = (x - this._island2.x) / this._island2.rx;
      const ez = (z - this._island2.z) / this._island2.rz;
      damp = Math.min(damp, THREE.MathUtils.smoothstep(Math.sqrt(ex * ex + ez * ez), 1.0, this._island2.fall));
    }
    return damp;
  }

  getHeightAt(x, z) {
    const damp = this._getDamping(x, z);
    if (damp <= 0.001) return 0; // colado na costa, mar mansinho

    let h = 0;
    for (const w of this._waves) {
      const phase = w.k * (w.dx * x + w.dz * z) + w.omega * this.time;
      h += w.amplitude * (Math.exp(Math.sin(phase) - 1) - WAVE_MEAN);
    }
    return h * damp;
  }

  setPetrol(amount) {
    const t = THREE.MathUtils.clamp(amount, 0, 1);
    this.uniforms.uDeepColor.value.copy(this._deepColor).lerp(this._petrolDeep, t);
    this.uniforms.uShallowColor.value.copy(this._shallowColor).lerp(this._petrolShallow, t);
  }

  setSunDirection(direction) {
    this.uniforms.uSunDir.value.copy(direction).normalize();
  }

  addTo(scene) {
    scene.add(this.mesh);
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}

Ocean.vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform vec4 uWaves[WAVE_COUNT];
  uniform vec4 uIsland; // xy = centro, z = rx, w = rz
  uniform float uIslandFall; // distância (em raios da elipse) em que o mar volta a 100%
  uniform vec4 uIsland2; // segunda ilha: xy = centro, z = rx, w = rz
  uniform float uIsland2Fall;

  varying vec3 vWorldPos;
  varying vec2 vSlope;
  varying float vHeight;
  varying float vDamp;

  const float GRAVITY = 9.81;
  const float WAVE_MEAN = 0.4658;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);

    // Fator de amortecimento próximo à ilha oval
    vec2 ic = uIsland.xy;
    vec2 ir = uIsland.zw;
    vec2 delta = (world.xz - ic) / ir;
    float dist = length(delta);
    float damp = smoothstep(1.0, uIslandFall, dist);
    vec2 delta2 = (world.xz - uIsland2.xy) / uIsland2.zw;
    damp = min(damp, smoothstep(1.0, uIsland2Fall, length(delta2)));

    float h = 0.0;
    vec2 slope = vec2(0.0);
    for (int i = 0; i < WAVE_COUNT; i++) {
      vec2 dir = uWaves[i].xy;
      float k = uWaves[i].z;
      float amp = uWaves[i].w;
      float phase = k * dot(dir, world.xz) + sqrt(GRAVITY * k) * uSpeed * uTime;
      float crest = exp(sin(phase) - 1.0);
      h += amp * (crest - WAVE_MEAN);
      slope += dir * (amp * k * crest * cos(phase));
    }

    h *= damp;
    slope *= damp;

    world.y += h;
    vWorldPos = world.xyz;
    vSlope = slope;
    vHeight = h;
    vDamp = damp;

    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

Ocean.fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyHorizon;

  #ifdef USE_FOG
    uniform vec3 fogColor;
    uniform float fogNear;
    uniform float fogFar;
  #endif

  varying vec3 vWorldPos;
  varying vec2 vSlope;
  varying float vHeight;
  varying float vDamp;

  float oceanHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float oceanNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = oceanHash(i);
    float b = oceanHash(i + vec2(1.0, 0.0));
    float c = oceanHash(i + vec2(0.0, 1.0));
    float d = oceanHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float oceanFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * oceanNoise(p);
      p = p * 2.03 + 17.0;
      a *= 0.5;
    }
    return v;
  }

  vec2 ripple(vec2 p, vec2 dir, float k, float amp, float speed) {
    vec2 d = normalize(dir);
    return d * (amp * k * cos(k * dot(d, p) + speed * uTime));
  }

  vec3 skyColor(vec3 dir) {
    return mix(uSkyHorizon, uSkyTop, pow(clamp(dir.y, 0.0, 1.0), 0.6));
  }

  void main() {
    vec3 toCamera = cameraPosition - vWorldPos;
    float dist = length(toCamera);
    vec3 V = toCamera / dist;
    vec3 L = normalize(uSunDir);

    float detail = (1.0 - smoothstep(80.0, 400.0, dist)) * vDamp;
    vec2 p = vWorldPos.xz;
    vec2 slope = vSlope;
    slope += detail * (
        ripple(p, vec2( 1.0,  0.3), 0.55, 0.16, 1.1)
      + ripple(p, vec2(-0.7,  1.0), 0.95, 0.09, 1.5)
      + ripple(p, vec2( 0.2, -1.0), 1.60, 0.05, 2.0)
    );
    vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float ndl = max(dot(N, L), 0.0);

    float crest = smoothstep(-0.2, 1.4, vHeight);
    float backlit = pow(clamp(dot(L, -V), 0.0, 1.0), 2.0);
    vec3 body = mix(uDeepColor, uShallowColor, 0.12 + 0.30 * ndl + 0.30 * crest);
    body += uShallowColor * crest * backlit * 0.8;

    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 sky = skyColor(R) + uSunColor * pow(max(dot(R, L), 0.0), 24.0) * 0.25;
    float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
    vec3 color = mix(body, sky, fresnel);

    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float spec = pow(ndh, 400.0) * 4.0 + pow(ndh, 60.0) * 0.18;
    color += uSunColor * spec * mix(0.5, 1.0, fresnel);

    float n1 = oceanFbm(p * 0.22 + vec2(uTime * 0.05, -uTime * 0.04));
    float foam = smoothstep(0.62, 1.05, vHeight + (n1 - 0.5) * 0.55) * vDamp;
    vec3 foamColor = mix(vec3(0.55, 0.62, 0.68), vec3(0.95, 0.98, 1.0), ndl);
    color = mix(color, foamColor, foam * 0.9);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>

    #ifdef USE_FOG
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, dist));
    #endif
  }
`;

export default Ocean;