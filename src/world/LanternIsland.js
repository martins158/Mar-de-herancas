// src/world/LanternIsland.js
import * as THREE from 'three';
import { seededRandom as mulberry32, hash2, valueNoise as vnoise, fbm2 as fbm, smoothRange as S } from '../utils/MathUtils.js';
import { glowTexture, foamTexture } from '../utils/CanvasTextures.js';

/**
 * LanternIsland
 * A Ilha da Lanterna, onde o mar escurece: uma ilha rochosa, escura e castigada pelo vento.
 *  - TERRENO com relevo (malha com altura por ruído e cor por vértice): praia de seixos, platô de rocha
 *    escura com musgo, duas colinas e um afloramento a leste, borda irregular, trilha até a torre.
 *  - TORRE de pedra com fiadas, porta, degraus, galeria com guarda-corpo e lanterna acesa (a luz que
 *    nunca apaga: fixa, só "respira", sem girar). Brilho e PointLight como antes.
 *  - CABANA do avô de tábuas, com telhado de beiral, chaminé de pedra, porta com moldura, janela acesa,
 *    lenha empilhada e uma lamparina na porta.
 *  - CAIS curto virado para o oeste (-X, de onde o barco chega), com tábuas, estacas, corrimão de corda,
 *    covos de pesca, barril e um bote velho.
 *  - Pedras grandes e miúdas com líquen, capim ralo, dois arbustos secos e ESPUMA na linha d'água.
 *
 * É desenhada em torno do centro `position` (o mesmo ponto do aro 'ilha-lanterna' em data/story.js) e só
 * aparece depois de setActive(true).
 *
 * Os sólidos (a terra oval e o cais) saem de getObstacles(), no formato do BoatCollider (iguais aos de
 * antes: a terra visível fica dentro da elipse). A elipse de calmaria das ondas sai de
 * lanternIslandConfig(x, z) e vai para o `island2` do Ocean.
 *
 * Uso:
 *   const island = new LanternIsland({ position: [x, z] });
 *   island.addTo(scene);
 *   island.setActive(true);            // quando a história liberar a ilha
 *   island.update(elapsed);            // no loop (a luz respira, a espuma se mexe)
 *   collider.addObstacles(island.getObstacles());
 *   const { x, z, radius } = island.getLanding(); // onde o barco encosta para a cabana
 *   island.dispose();
 *
 * Ajustes a olho: LANTERN_SIZE, SHORE, FLAT (altura do platô), DOCK, TOWER_AT, CABIN_AT e COUNT.
 */

/** Semieixos da terra (sem a praia), em unidades do mundo. */
export const LANTERN_SIZE = { rx: 18, rz: 12 };
const SAND_K = 1.12; // a praia é a elipse da ilha x 1,12 (é a elipse da colisão)
const SHORE = 0.975; // u (0 = centro, 1 = borda da colisão) em que a pedra encontra a água
const FLAT = 2.4; // altura do platô plano onde ficam a torre e a cabana
const TOWER_AT = [4, -1.5];
const CABIN_AT = [-10.5, 2];
const COUNT = { grass: 90, rocks: 34, shrubs: 5 };

// cais (coordenadas locais: o centro da ilha é a origem). Os sólidos usam x0..x1; a parte visível
// avança até `xLand` para encostar na pedra.
const DOCK = { x0: -23.5, x1: -17.5, xLand: -14.8, z: 2, w: 1.8, y: 1.25 };
const LANDING_GAP = 4.5; // o barco para a esta distância da ponta do cais
const LANDING_RADIUS = 7;

/** Elipse da ilha em coordenadas do MUNDO (praia incluída) para a colisão e as ondas. */
export function lanternIslandConfig(x, z) {
  return { x, z, rx: LANTERN_SIZE.rx * SAND_K, rz: LANTERN_SIZE.rz * SAND_K, fall: 2.5 };
}

// ---------- ruído e utilidades ----------


/** Contorno irregular: raio relativo da borda por ângulo (sempre <= 1: nunca passa da colisão). */
function edgeR(theta) {
  return 0.95 + 0.022 * Math.sin(2 * theta + 0.6) + 0.014 * Math.sin(3 * theta + 2.4) + 0.009 * Math.sin(6 * theta + 1.1);
}

const AX = LANTERN_SIZE.rx * SAND_K;
const AZ = LANTERN_SIZE.rz * SAND_K;

function uAt(lx, lz) {
  const dx = lx / AX;
  const dz = lz / AZ;
  return Math.hypot(dx, dz) / edgeR(Math.atan2(dz, dx));
}

// trilha da cabana até a torre (pontos locais)
const PATH = [[-14.5, 2], [-10.5, 2.2], [-6.5, 0.8], [-1.8, -0.8], [1.6, -1.5]];

function distToPath(x, z) {
  let best = Infinity;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i];
    const [bx, bz] = PATH[i + 1];
    const vx = bx - ax;
    const vz = bz - az;
    const t = Math.min(1, Math.max(0, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)));
    best = Math.min(best, Math.hypot(x - (ax + vx * t), z - (az + vz * t)));
  }
  return best;
}

const HILLS = [[9, 4, 5.5, 1.9], [11, -4.5, 3.8, 1.5], [-2, -7.2, 3.2, 0.8], [14.5, 0.5, 3, 0.9]];
const FLATS = [[TOWER_AT[0], TOWER_AT[1], 3.4], [CABIN_AT[0], CABIN_AT[1], 4.2]];

function hAt(lx, lz) {
  const u = uAt(lx, lz);
  let h = -2.8 * S(SHORE, 1.14, u) + 0.35 * S(1.06, 0.9, u);
  h += 0.85 * S(0.98, 0.76, u); // praia de seixos
  h += (FLAT - 0.85) * S(0.82, 0.58, u); // platô
  for (const [dx, dz, r, dh] of HILLS) h += dh * Math.exp(-(((lx - dx) ** 2 + (lz - dz) ** 2) / (r * r)));
  h += (fbm(lx * 0.16 + 8, lz * 0.16 + 1) - 0.5) * 1.0 * S(0.92, 0.6, u);
  for (const [fx, fz, r] of FLATS) h += (FLAT - h) * S(r + 2.4, r, Math.hypot(lx - fx, lz - fz)); // chão firme sob as construções
  return h;
}

const C = (hex) => new THREE.Color(hex);
const COL = {
  wet: C('#3f3a33'), pebble: C('#7a6e5a'), pebble2: C('#5e5648'), rock: C('#3a3a3c'), rock2: C('#2c2d33'),
  moss: C('#46563a'), grass: C('#5a6a43'), path: C('#6d6250'), hill: C('#2f3158'),
};

function terrainColor(lx, lz, h, out) {
  const n = fbm(lx * 0.4 + 2, lz * 0.4 + 9);
  const n2 = vnoise(lx * 1.7, lz * 1.7);
  if (h < 0.4) out.copy(COL.wet).lerp(COL.pebble2, S(-0.2, 0.4, h) * 0.6);
  else {
    out.copy(COL.pebble).lerp(COL.pebble2, n * 0.9);
    out.lerp(n2 > 0.5 ? COL.rock : COL.rock2, S(0.9, 1.9, h + (n - 0.5) * 0.7));
    out.lerp(COL.moss, S(1.9, 2.5, h + (n2 - 0.5) * 0.8) * (0.35 + 0.5 * n)); // manchas de musgo no platô
    out.lerp(COL.hill, S(3.0, 4.0, h) * 0.55); // as colinas puxam para o azul-arroxeado de sempre
  }
  const p = Math.exp(-((distToPath(lx, lz) / 0.75) ** 2)) * S(1.2, 1.8, h);
  if (p > 0.01) out.lerp(COL.path, Math.min(1, p * 0.8));
  return out;
}


export class LanternIsland {
  constructor({ position = [0, 0] } = {}) {
    this.x = position[0];
    this.z = position[1];
    this.group = new THREE.Group();
    this.group.position.set(this.x, 0, this.z);
    this.group.visible = false;
    this.active = false;

    this._rnd = mulberry32(777);
    this._glowMap = glowTexture();
    this._foamMap = foamTexture();
    this._glow = null;
    this._light = null;
    this._foam = [];
    this._tmp = new THREE.Object3D();

    this._buildLand();
    this._buildFoam();
    this._buildRocks();
    this._buildScrub();
    this._buildTower();
    this._buildCabin();
    this._buildDock();
  }

  // ---------- helpers ----------

  _std(color, extra = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...extra });
  }

  _box(w, h, d, material, x, y, z, parent = this.group) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  _spot({ uMin = 0, uMax = 0.78, hMin = 1.2, avoidPath = true } = {}) {
    for (let i = 0; i < 60; i++) {
      const lx = (this._rnd() * 2 - 1) * AX;
      const lz = (this._rnd() * 2 - 1) * AZ;
      const u = uAt(lx, lz);
      if (u < uMin || u > uMax) continue;
      const h = hAt(lx, lz);
      if (h < hMin) continue;
      if (avoidPath && distToPath(lx, lz) < 1.2) continue;
      if (Math.hypot(lx - TOWER_AT[0], lz - TOWER_AT[1]) < 2.4) continue; // pé da torre
      if (Math.hypot(lx - CABIN_AT[0], lz - CABIN_AT[1]) < 3.8) continue; // cabana
      if (lx < -13 && Math.abs(lz - DOCK.z) < 2) continue; // chegada do cais
      return [lx, h, lz];
    }
    return null;
  }

  // ---------- construção ----------

  _buildLand() {
    const W = AX * 2 * 1.2;
    const D = AZ * 2 * 1.2;
    const geo = new THREE.PlaneGeometry(W, D, 130, 86);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const h = hAt(lx, lz);
      pos.setY(i, h);
      terrainColor(lx, lz, h, c);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, this._std('#ffffff', { vertexColors: true, roughness: 1, flatShading: true }));
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.group.add(mesh);
  }

  /** Espuma na linha d'água: duas fitas que respiram fora de fase. */
  _buildFoam() {
    if (!this._foamMap) return;
    this._foamMap.wrapS = THREE.RepeatWrapping;
    this._foamMap.repeat.set(3, 1);
    const N = 160;
    for (const [uIn, uOut, y, phase] of [[0.97, 1.1, 0.1, 0], [1.02, 1.2, 0.08, Math.PI]]) {
      const positions = new Float32Array((N + 1) * 2 * 3);
      const uvs = new Float32Array((N + 1) * 2 * 2);
      const index = [];
      for (let i = 0; i <= N; i++) {
        const theta = (i / N) * Math.PI * 2;
        const r = edgeR(theta);
        const wob = 1 + 0.025 * Math.sin(theta * 9 + phase) + 0.015 * Math.sin(theta * 17);
        for (let s = 0; s < 2; s++) {
          const u = (s === 0 ? uIn : uOut) * wob;
          const k = i * 2 + s;
          positions.set([Math.cos(theta) * AX * u * r, y, Math.sin(theta) * AZ * u * r], k * 3);
          uvs.set([i / N, s], k * 2);
        }
        if (i < N) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      g.setIndex(index);
      const mat = new THREE.MeshBasicMaterial({ map: this._foamMap, color: '#dfe9f0', transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
      const ribbon = new THREE.Mesh(g, mat);
      ribbon.renderOrder = 2;
      ribbon.frustumCulled = false;
      this.group.add(ribbon);
      this._foam.push({ mesh: ribbon, phase });
    }
  }

  /** Pedras (ícosaedro deformado) com líquen e musgo; as grandes ficam nas colinas a leste. */
  _buildRocks() {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = 0.75 + vnoise(x * 2.1 + 1, z * 2.1 + y * 2) * 0.55;
      p.setXYZ(i, x * k, y * k * 0.85, z * k);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.InstancedMesh(geo, this._std('#ffffff', { flatShading: true }), COUNT.rocks);
    mesh.castShadow = true;
    const o = this._tmp;
    const col = new THREE.Color();
    for (let i = 0; i < COUNT.rocks; i++) {
      const big = i < 8;
      const spot = big
        ? [8 + this._rnd() * 7, 0, (this._rnd() * 2 - 1) * 7]
        : this._spot({ uMin: 0.3, uMax: 0.95, hMin: 0.3 });
      if (!spot) { o.scale.setScalar(0.0001); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); continue; }
      const h = big ? hAt(spot[0], spot[2]) : spot[1];
      if (big && (h < 1.2 || uAt(spot[0], spot[2]) > 0.93)) { o.scale.setScalar(0.0001); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); continue; }
      const s = big ? 1.0 + this._rnd() * 1.4 : 0.3 + this._rnd() * this._rnd() * 1.1;
      o.position.set(spot[0], h + s * 0.2, spot[2]);
      o.rotation.set(this._rnd() * 0.5, this._rnd() * 6.28, this._rnd() * 0.5);
      o.scale.set(s * (1 + this._rnd() * 0.6), s * (0.7 + this._rnd() * 0.4), s);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      col.set('#4a4a4f').lerp(C('#807c76'), this._rnd() * 0.8);
      if (this._rnd() > 0.55) col.lerp(C('#7d8b6a'), 0.4); // líquen
      if (h < 1) col.lerp(C('#2f332f'), 0.5); // pedra molhada na beira
      mesh.setColorAt(i, col);
    }
    this.group.add(mesh);
  }

  /** Capim ralo, de vento, e dois arbustos secos e retorcidos. */
  _buildScrub() {
    const o = this._tmp;
    const col = new THREE.Color();
    const bladeGeo = new THREE.ConeGeometry(0.06, 1, 4, 1);
    bladeGeo.translate(0, 0.5, 0);
    const blades = new THREE.InstancedMesh(bladeGeo, this._std('#ffffff', { roughness: 1 }), COUNT.grass * 6);
    let b = 0;
    for (let t = 0; t < COUNT.grass; t++) {
      const spot = this._spot({ uMax: 0.8, hMin: 1.4 });
      if (!spot) continue;
      const tall = 0.4 + this._rnd() * 0.55;
      const base = C('#58683f').lerp(C('#9a9468'), this._rnd() * 0.7);
      for (let k = 0; k < 6; k++, b++) {
        const a = this._rnd() * 6.28;
        const r = this._rnd() * 0.35;
        o.position.set(spot[0] + Math.cos(a) * r, spot[1] - 0.05, spot[2] + Math.sin(a) * r);
        o.rotation.set((this._rnd() - 0.5) * 0.4, 0, 0.3 + this._rnd() * 0.3); // o vento sopra para -X
        o.scale.set(1, tall * (0.6 + this._rnd() * 0.7), 1);
        o.updateMatrix();
        blades.setMatrixAt(b, o.matrix);
        col.copy(base).offsetHSL(0, 0, (this._rnd() - 0.5) * 0.06);
        blades.setColorAt(b, col);
      }
    }
    blades.count = b;
    this.group.add(blades);

    const twig = this._std('#4a3d30');
    for (let i = 0; i < COUNT.shrubs; i++) {
      const spot = this._spot({ uMax: 0.74, hMin: 1.8 });
      if (!spot) continue;
      const g = new THREE.Group();
      g.position.set(spot[0], spot[1] - 0.05, spot[2]);
      for (let k = 0; k < 5; k++) {
        const len = 0.9 + this._rnd() * 0.7;
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.045, len, 4), twig);
        branch.position.y = len / 2;
        const pivot = new THREE.Group();
        pivot.rotation.set((this._rnd() - 0.5) * 0.9, this._rnd() * 6.28, 0.35 + this._rnd() * 0.5);
        pivot.add(branch);
        g.add(pivot);
      }
      this.group.add(g);
    }
  }

  _buildTower() {
    const g = new THREE.Group();
    g.position.set(TOWER_AT[0], FLAT - 0.25, TOWER_AT[1]);

    const stone = this._std('#6b675f', { flatShading: true });
    const stone2 = this._std('#5a564f', { flatShading: true });
    const dark = this._std('#2b2a35');

    // fundação irregular
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 0.9, 10), stone2);
    base.position.y = 0.35;
    g.add(base);
    // fuste em fiadas de pedra (cada fiada um pouco mais estreita e de tom diferente)
    const courses = 14;
    for (let i = 0; i < courses; i++) {
      const t = i / courses;
      const r0 = 1.8 - 0.7 * t;
      const r1 = 1.8 - 0.7 * (i + 1) / courses;
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, 10 / courses + 0.02, 12), i % 2 ? stone : stone2);
      m.position.y = 0.8 + (i + 0.5) * (10 / courses);
      m.rotation.y = hash2(i, 9) * 1.5;
      m.castShadow = true;
      g.add(m);
    }
    // faixa escura (a "cinta" do farol) e janelinhas
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.55, 0.28, 12), dark);
    band.position.y = 6;
    g.add(band);
    for (const [a, y] of [[0.5, 4.2], [3.4, 7.4]]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.55), new THREE.MeshBasicMaterial({ color: '#c9a35a' }));
      const r = 1.8 - 0.7 * ((y - 0.8) / 10) + 0.02;
      win.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      win.rotation.y = -a + Math.PI / 2;
      g.add(win);
    }
    // porta de madeira virada para o cais (-X) com degraus
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.5), this._std('#2a1b10'));
    door.position.set(-1.78, 1.55, 0);
    door.rotation.y = -Math.PI / 2;
    g.add(door);
    for (let i = 0; i < 3; i++) this._box(0.5, 0.18, 1.3 - i * 0.12, stone2, -2.05 - (2 - i) * 0.25, 0.4 + i * 0.15 - 0.2, 0, g);

    // galeria com guarda-corpo
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.45, 0.35, 12), dark);
    gallery.position.y = 10.95;
    g.add(gallery);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 4), dark);
      post.position.set(Math.cos(a) * 1.68, 11.4, Math.sin(a) * 1.68);
      g.add(post);
    }
    const rail = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.03, 4, 24), dark);
    rail.rotation.x = Math.PI / 2;
    rail.position.y = 11.75;
    g.add(rail);

    // lanterna: vidro aceso, montantes e telhado
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.7, 10), new THREE.MeshBasicMaterial({ color: '#ffe2a0' }));
    lantern.position.y = 12.0;
    g.add(lantern);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 4), dark);
      bar.position.set(Math.cos(a) * 0.93, 12.0, Math.sin(a) * 0.93);
      g.add(bar);
    }
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.5, 10), dark);
    top.position.y = 13.55;
    g.add(top);
    const spike = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 4), dark);
    spike.position.y = 14.5;
    g.add(spike);

    const gy = 12.0;
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this._glowMap, color: '#ffd990', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.scale.setScalar(8);
    glow.position.y = gy;
    g.add(glow);
    this._glow = glow;

    const light = new THREE.PointLight('#ffd990', 1.2, 60, 1.6);
    light.position.y = gy;
    g.add(light);
    this._light = light;

    this.group.add(g);
  }

  _buildCabin() {
    // a cabana do avô: tábuas escuras, beiral, chaminé de pedra, porta virada para o cais (oeste)
    const g = new THREE.Group();
    g.position.set(CABIN_AT[0], FLAT, CABIN_AT[1]);
    g.rotation.y = Math.PI; // a fachada (+x local) passa a olhar para -X do mundo

    const d = 4;
    const l = 5;
    const h = 2.8;
    // paredes de tábuas horizontais (cada uma de um tom)
    const nB = 14;
    for (let i = 0; i < nB; i++) {
      const col = C('#4a3626').lerp(C('#33241a'), hash2(i, 7) * 0.9);
      this._box(d, h / nB + 0.01, l, this._std(col), 0, (i + 0.5) * (h / nB), 0, g);
    }
    // cantoneiras
    const corner = this._std('#2e1f14');
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) this._box(0.2, h, 0.2, corner, sx * (d / 2), h / 2, sz * (l / 2), g);
    // embasamento de pedra
    this._box(d + 0.3, 0.35, l + 0.3, this._std('#5a564f', { flatShading: true }), 0, 0.12, 0, g);

    // telhado de duas águas com beiral
    const roofShape = new THREE.Shape([
      new THREE.Vector2(-d / 2 - 0.5, 0), new THREE.Vector2(d / 2 + 0.5, 0), new THREE.Vector2(0, d * 0.42),
    ]);
    const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: l + 0.8, bevelEnabled: false }), this._std('#2a2420'));
    roof.position.set(0, h, -(l + 0.8) / 2);
    roof.castShadow = true;
    g.add(roof);
    // telhas: três fiadas mais claras na água da frente e de trás
    for (const sx of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const t = 0.2 + k * 0.25;
        const rib = this._box(0.05, 0.04, l + 0.9, this._std('#3a322c'), sx * (d / 2 + 0.5) * (1 - t) , h + d * 0.42 * t + 0.03, 0, g);
        rib.rotation.z = -sx * Math.atan2(d * 0.42, d / 2 + 0.5);
      }
    }

    // chaminé de pedra (do lado do fundo)
    const chim = this._box(0.8, 3.4, 0.8, this._std('#5a564f', { flatShading: true }), -d / 2 + 0.2, h + 0.9, -l / 2 + 0.9, g);
    this._box(0.95, 0.15, 0.95, this._std('#3b3a38'), chim.position.x, h + 2.65, chim.position.z, g);

    // porta com moldura e janela acesa (fachada +x)
    const fx = d / 2 + 0.03;
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.0), this._std('#241710'));
    door.position.set(fx + 0.01, 1.0, -0.9);
    door.rotation.y = Math.PI / 2;
    g.add(door);
    const frame = this._std('#1b120b');
    this._box(0.08, 2.15, 0.08, frame, fx + 0.03, 1.07, -0.9 - 0.6, g);
    this._box(0.08, 2.15, 0.08, frame, fx + 0.03, 1.07, -0.9 + 0.6, g);
    this._box(0.08, 0.08, 1.3, frame, fx + 0.03, 2.15, -0.9, g);
    this._box(0.5, 0.12, 1.4, this._std('#5a564f', { flatShading: true }), fx + 0.25, 0.1, -0.9, g); // soleira
    const windowPane = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.8), new THREE.MeshBasicMaterial({ color: '#c9a35a' }));
    windowPane.position.set(fx + 0.01, 1.6, 1.1);
    windowPane.rotation.y = Math.PI / 2;
    g.add(windowPane);
    this._box(0.06, 0.06, 1.05, frame, fx + 0.03, 1.6, 1.1, g);
    this._box(0.06, 0.95, 0.06, frame, fx + 0.03, 1.6, 1.1, g);
    this._box(0.1, 0.06, 1.15, frame, fx + 0.04, 1.17, 1.1, g); // peitoril

    // lenha empilhada na lateral
    const log = this._std('#6b5237');
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6 - r; k++) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.1, 6).rotateZ(Math.PI / 2), log);
      m.position.set(0, 0.15 + r * 0.19, l / 2 + 0.2 + 0.0);
      m.position.x = -d / 2 + 0.45 + k * 0.2 + r * 0.1;
      m.position.z = l / 2 + 0.55;
      m.rotation.y = Math.PI / 2;
      g.add(m);
    }

    this.group.add(g);
  }

  _buildDock() {
    const x0 = DOCK.x0;
    const x1 = DOCK.xLand;
    const len = x1 - x0;
    const cx = (x0 + x1) / 2;
    const halfW = DOCK.w / 2;

    // tábuas uma a uma (a tábua atravessa o cais, ao longo de Z)
    const nPlanks = Math.floor(len / 0.4);
    const planks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.1, DOCK.w), this._std('#ffffff', { roughness: 1 }), nPlanks);
    planks.castShadow = true;
    planks.receiveShadow = true;
    const o = this._tmp;
    const col = new THREE.Color();
    for (let i = 0; i < nPlanks; i++) {
      o.position.set(x0 + 0.2 + i * 0.4, DOCK.y + (hash2(i, 12) - 0.5) * 0.025, DOCK.z + (hash2(i, 11) - 0.5) * 0.04);
      o.rotation.set(0, (hash2(i, 13) - 0.5) * 0.02, 0);
      o.scale.set(1, 1, 1);
      o.updateMatrix();
      planks.setMatrixAt(i, o.matrix);
      col.set('#5a3d25').lerp(C('#3d2a18'), hash2(i, 14) * 0.8).offsetHSL(0, 0, (hash2(i, 15) - 0.5) * 0.04);
      planks.setColorAt(i, col);
    }
    this.group.add(planks);

    const beamMat = this._std('#3d2a18');
    for (const dz of [-1, 1]) this._box(len, 0.2, 0.14, beamMat, cx, DOCK.y - 0.17, DOCK.z + dz * (halfW - 0.1));

    const pileMat = this._std('#2e1f12');
    const xs = [];
    for (let x = x0 + 0.3; x < x1; x += 2.3) xs.push(x);
    xs.push(x1 - 0.2);
    for (const x of xs) {
      for (const dz of [-1, 1]) {
        const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.4, 7), pileMat);
        pile.position.set(x, DOCK.y - 1.5, DOCK.z + dz * (halfW - 0.1));
        pile.castShadow = true;
        this.group.add(pile);
      }
    }

    // corrimão de corda do lado norte (-Z) nos últimos vãos
    const ropeMat = this._std('#a8946a', { roughness: 1 });
    const railX = xs.slice(0, 4);
    const rz = DOCK.z - (halfW - 0.1);
    for (const x of railX) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.75, 5), pileMat);
      rail.position.set(x, DOCK.y + 0.4, rz);
      this.group.add(rail);
    }
    for (let i = 0; i < railX.length - 1; i++) {
      const a = new THREE.Vector3(railX[i], DOCK.y + 0.72, rz);
      const b = new THREE.Vector3(railX[i + 1], DOCK.y + 0.72, rz);
      const mid = a.clone().lerp(b, 0.5);
      mid.y -= 0.2;
      this.group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 8, 0.025, 4), ropeMat));
    }

    // covos de pesca (gaiolas) e um barril perto de terra
    const wicker = this._std('#8a6f45');
    for (const [cx2, cz2, ry] of [[x1 - 1.0, DOCK.z + 0.45, 0.2], [x1 - 1.0, DOCK.z - 0.2, -0.1]]) {
      const trap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.7, 8, 1, true).rotateZ(Math.PI / 2), wicker);
      trap.material.side = THREE.DoubleSide;
      trap.position.set(cx2, DOCK.y + 0.4, cz2);
      trap.rotation.y = ry;
      trap.castShadow = true;
      this.group.add(trap);
    }
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.29, 0.8, 10), this._std('#5a3d25'));
    barrel.position.set(x1 - 2.0, DOCK.y + 0.45, DOCK.z - 0.4);
    barrel.castShadow = true;
    this.group.add(barrel);
    for (const dy of [-0.22, 0.22]) {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.02, 4, 12), this._std('#2f2f33'));
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(barrel.position.x, barrel.position.y + dy, barrel.position.z);
      this.group.add(hoop);
    }

    // bote velho amarrado do lado sul (meio afundado, só a borda e o fundo à mostra)
    const boat = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), this._std('#4a3626', { side: THREE.DoubleSide }));
    boat.scale.set(2, 0.5, 0.8);
    boat.position.set(x0 + 2.6, 0.55, DOCK.z + halfW + 1.0);
    boat.rotation.y = 0.12;
    boat.castShadow = true;
    this.group.add(boat);
  }

  // ---------- API ----------

  /** Mostra/esconde a ilha (some até a história liberar). */
  setActive(active) {
    this.active = active;
    this.group.visible = active;
  }

  /** Onde o barco encosta para entrar na cabana (mundo). */
  getLanding() {
    return { x: this.x + DOCK.x0 - LANDING_GAP, z: this.z + DOCK.z, radius: LANDING_RADIUS };
  }

  /** Sólidos em coordenadas do mundo, no formato do BoatCollider. */
  getObstacles() {
    const half = DOCK.w / 2 + 0.2;
    return {
      boxes: [
        {
          minX: this.x + DOCK.x0,
          maxX: this.x + DOCK.x1,
          minZ: this.z + DOCK.z - half,
          maxZ: this.z + DOCK.z + half,
        },
      ],
      circles: [],
      ellipses: [lanternIslandConfig(this.x, this.z)],
    };
  }

  addTo(scene) {
    scene.add(this.group);
  }

  update(elapsed) {
    if (!this.active) return;
    const breath = Math.sin(elapsed * 1.1);
    if (this._glow) this._glow.material.opacity = 0.45 + 0.05 * breath;
    if (this._light) this._light.intensity = 1.2 + 0.15 * breath;
    for (const f of this._foam) {
      const k = 0.5 + 0.5 * Math.sin(elapsed * 0.8 + f.phase);
      f.mesh.material.opacity = 0.2 + 0.35 * k;
      f.mesh.scale.set(1 + 0.015 * k, 1, 1 + 0.015 * k);
    }
  }

  dispose() {
    this.group.traverse((child) => {
      child.geometry?.dispose();
      const materials = Array.isArray(child.material) ? child.material : child.material ? [child.material] : [];
      for (const material of materials) material.dispose();
    });
    this._glowMap?.dispose();
    this._foamMap?.dispose();
    this.group.removeFromParent();
  }
}

export default LanternIsland;