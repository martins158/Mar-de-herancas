// src/world/HarborPier3D.js
import * as THREE from 'three';
import { seededRandom as makeRng, valueNoise as vnoise, fbm2 as fbm, smoothRange as S } from '../utils/MathUtils.js';
import { glowTexture, foamTexture, netTexture } from '../utils/CanvasTextures.js';

/**
 * HarborPier3D
 * O mesmo porto do início, agora em 3D, para o barco nascer "perto de casa":
 * um cais de tábuas e pilares, lampiões acesos, caixotes e barris, dois cascos
 * apodrecendo na água, a vila (as mesmas casas e cores do porto 2D) em terra
 * firme à esquerda e o farol com seu feixe de luz girando ao longe.
 *
 * Visual (redesenho de 23/11/2026):
 *  - TERRENO com relevo (malha com altura por ruído e COR POR VÉRTICE): praia de areia molhada e seca,
 *    platô de capim sob a vila (plano sob as casas e o farol), as três colinas escuras de sempre
 *    ("as grandes rochas"), borda irregular, uma RUA de terra que acompanha a fileira de casas e sai do cais.
 *  - VEGETAÇÃO instanciada (capim, arbustos, florzinhas) e árvores baixas curvadas pelo vento.
 *  - PEDRAS com líquen/musgo, madeira de naufrágio, ESPUMA na linha d'água.
 *  - PRAIA com vida: barco de remo virado, redes secando, caixotes, barris, covos.
 *  - CASAS com alicerce de pedra, chaminé, degraus, caixilhos, floreiras e lampião na porta (acende e tremula).
 *  - FAROL de pedra caiada com faixas, porta, galeria com guarda-corpo e o feixe girando.
 *  - CAIS com corrimão de corda, cordas de amarração e um bote amarrado (sólido na colisão).
 *
 * Layout (o barco nasce em (0, 0.6, 0), olhando para -Z):
 *   - o cais sai da praia (x = -34) e acaba em x = -4, a ~4 m do barco;
 *   - a terra é uma ILHA OVAL pequena a oeste do cais (ISLAND_L); a vila, as
 *     colinas (as "grandes rochas") e o farol ficam dentro dela.
 * O porto inteiro é escalado por HARBOR_SCALE em torno do fim do cais (o fim do
 * cais continua a ~4 m do barco; o resto encolhe). Os sólidos (terra, cais com
 * pilares, os dois cascos velhos e o bote) saem de getObstacles(), já em coordenadas do
 * mundo, para o BoatCollider. A elipse da ilha (ISLAND_CONFIG) NÃO mudou: a terra visível fica sempre dentro dela.
 *
 * Uso:
 *   const pier = new HarborPier3D();
 *   pier.addTo(scene);
 *   pier.update(elapsed);   // chama no loop (farol girando, lampiões tremulando, copas e espuma)
 *   collider.addObstacles(pier.getObstacles());
 *   pier.dispose();
 *
 * Ajustes a olho: SHORE, BEACH_TOP, LAND_TOP, HILLS, COUNT e as posições em ROWBOAT/DINGHY.
 */

const DECK_Y = 3.4; // altura do convés (local; com a escala 0,6 fica ~2 m acima da água)
const PIER_X0 = -36;
const PIER_X1 = -4;
const PIER_Z = -3;
const PIER_W = 3.2;
const LAND_TOP = 4.0; // topo da ilha (local): acima das cristas mesmo sem amortecimento
const BEACH_TOP = 1.0; // praia quase ao nível da água
const SHORE = 0.975; // u (0 = centro, 1 = borda da colisão) em que a areia encontra a água
const COUNT = { grass: 420, shrubs: 70, flowers: 220, rocks: 70, logs: 8 };

/** Quanto o porto encolhe (1 = tamanho original). O fim do cais fica no lugar. */
export const HARBOR_SCALE = 0.6;
const PIVOT_X = PIER_X1;
const PIVOT_Z = PIER_Z;

// ilha oval, em coordenadas locais (antes da escala): centro e semieixos
const ISLAND_L = { x: -82, z: -13, rx: 50, rz: 33 };
const SAND_K = 1.12; // a praia é a elipse da ilha x 1,12 (é a elipse da colisão)
const PLATEAU_K = 0.93; // o platô (onde ficam as casas) é x 0,93
const HOUSE_K = 0.8; // casas menores que as originais

// sólidos, em coordenadas locais (antes da escala)
const PIER_BOX = {
  minX: PIER_X0,
  maxX: PIER_X1 + 0.5,
  minZ: PIER_Z - (PIER_W / 2 + 0.3), // inclui os pilares das bordas
  maxZ: PIER_Z + (PIER_W / 2 + 0.3),
};
const WRECKS = [
  { x: -16, z: -10, yaw: 0.35 },
  { x: -24, z: 7, yaw: -0.2 },
];
const DINGHY = { x: -19, z: PIER_Z + 4.1, yaw: 0.1 }; // bote amarrado do lado sul do cais
const ROWBOAT = { x: -31, z: 9.5, yaw: -0.5 }; // barco virado na praia

// ---------- ruído, terreno e cor ----------

const AX = ISLAND_L.rx * SAND_K;
const AZ = ISLAND_L.rz * SAND_K;

/** Contorno irregular: raio relativo da borda por ângulo (sempre <= 1: nunca passa da colisão). */
function edgeR(theta) {
  return 0.955 + 0.02 * Math.sin(2 * theta + 0.9) + 0.012 * Math.sin(3 * theta + 2.2) + 0.008 * Math.sin(7 * theta + 0.3);
}

/** u local: 0 no centro, ~SHORE na linha d'água, 1 na borda da colisão. (lx, lz relativos ao centro da ilha) */
function uAt(lx, lz) {
  const dx = lx / AX;
  const dz = lz / AZ;
  return Math.hypot(dx, dz) / edgeR(Math.atan2(dz, dx));
}

/** Casas (as mesmas posições de antes), calculadas uma vez para o terreno e a vila usarem. */
function computeHouses() {
  const base = [
    { row: 0, z: -31, d: 6, l: 7.5, h: 5, wall: '#a8734f', roof: '#4a2f2a' },
    { row: 0, z: -20, d: 6, l: 7, h: 6.2, wall: '#7d8fa3', roof: '#35404f' },
    { row: 0, z: -10, d: 5, l: 6, h: 4.4, wall: '#c29a5b', roof: '#5a3a2e' },
    { row: 0, z: 6, d: 5.5, l: 6, h: 4, wall: '#9a8f7a', roof: '#4a2f2a' },
    { row: 1, z: -26, d: 5, l: 6.5, h: 4.6, wall: '#6f7f6a', roof: '#3a2f2a' },
    { row: 1, z: -4, d: 5.5, l: 7, h: 5.2, wall: '#b08a6a', roof: '#4a3a30' },
  ];
  // a fachada fica a 2,5 da borda leste do platô, medida nas DUAS pontas da casa
  // (a elipse curva para dentro: assim nenhum canto sai da terra)
  const { x: cx, z: cz, rx, rz } = ISLAND_L;
  const edge = (zz) => cx + PLATEAU_K * rx * Math.sqrt(Math.max(0, 1 - ((zz - cz) / (PLATEAU_K * rz)) ** 2));
  return base.map((h) => {
    const d = h.d * HOUSE_K;
    const l = h.l * HOUSE_K;
    const e = Math.min(edge(h.z - l / 2), edge(h.z + l / 2));
    const front = e - 2.5 - d / 2;
    return { ...h, d, l, h: h.h * HOUSE_K, x: h.row === 0 ? front : front - 13 };
  });
}
const HOUSES = computeHouses();
const LIGHTHOUSE_AT = [-96, -34];
const edgeXAt = (zz) => ISLAND_L.x + PLATEAU_K * ISLAND_L.rx * Math.sqrt(Math.max(0, 1 - ((zz - ISLAND_L.z) / (PLATEAU_K * ISLAND_L.rz)) ** 2));

// a rua: de frente para as casas (um pouco à frente das fachadas) e a ligação com o cais (pontos em coords do MUNDO LOCAL)
const STREET = (() => {
  const pts = [];
  for (let z = 14; z >= -38; z -= 4) pts.push([edgeXAt(z) - 1.3 - (z < -33 ? 0 : 0), z]);
  const out = [[-26, PIER_Z], [-30, PIER_Z - 0.5]];
  // do cais sobe até a rua no ponto mais próximo
  const near = pts.reduce((b, p) => (Math.abs(p[1] - PIER_Z) < Math.abs(b[1] - PIER_Z) ? p : b), pts[0]);
  out.push([near[0], PIER_Z]);
  return { street: pts, link: out };
})();

function distToPolyline(x, z, pts) {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const vx = bx - ax;
    const vz = bz - az;
    const t = Math.min(1, Math.max(0, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)));
    best = Math.min(best, Math.hypot(x - (ax + vx * t), z - (az + vz * t)));
  }
  return best;
}
const distToStreet = (x, z) => Math.min(distToPolyline(x, z, STREET.street), distToPolyline(x, z, STREET.link));

// as grandes colinas escuras (x, z, raio, altura acima do platô), as mesmas de antes
const HILLS = [[-112, 4, 18, 6.1], [-116, -22, 13, 3.9], [-98, 14, 9, 2.1]];
// chão firme sob construções (x, z, raio plano)
const FLATS = [
  ...HOUSES.map((h) => [h.x, h.z, Math.max(h.d, h.l) / 2 + 1.6]),
  [LIGHTHOUSE_AT[0], LIGHTHOUSE_AT[1], 5],
];

/** Altura do terreno em coordenadas locais ABSOLUTAS (x, z do mundo local do porto). */
function hAbs(x, z) {
  const lx = x - ISLAND_L.x;
  const lz = z - ISLAND_L.z;
  const u = uAt(lx, lz);
  let h = -3.4 * S(SHORE, 1.14, u) + 0.5 * S(1.06, 0.92, u);
  h += (BEACH_TOP - 0.1) * S(0.985, 0.9, u);
  h += (LAND_TOP - BEACH_TOP) * S(0.89, 0.8, u);
  h += (fbm(x * 0.09 + 3, z * 0.09 - 5) - 0.5) * 0.9 * S(0.95, 0.75, u);
  for (const [hx, hz, r, hh] of HILLS) h += hh * Math.exp(-(((x - hx) ** 2 + (z - hz) ** 2) / (0.62 * r * r)));
  for (const [fx, fz, r] of FLATS) h += (LAND_TOP - h) * S(r + 3, r, Math.hypot(x - fx, z - fz));
  h -= 0.08 * Math.exp(-((distToStreet(x, z) / 1.2) ** 2)) * S(0.9, 0.8, u); // a rua afunda um tiquinho
  return h;
}

const C = (hex) => new THREE.Color(hex);
const COL = {
  wet: C('#7a6a4e'), sand: C('#c4ae86'), sand2: C('#a89574'), dry: C('#98925c'), grass: C('#5a6d42'), grass2: C('#43583a'),
  dirt: C('#7b6850'), rock: C('#6e6d70'), hill: C('#3b3d66'), hill2: C('#4a4d78'),
};

function terrainColor(x, z, h, out) {
  const n = fbm(x * 0.28 + 11, z * 0.28 + 4);
  const n2 = vnoise(x * 1.3, z * 1.3);
  if (h < 0.55) out.copy(COL.wet).lerp(COL.sand2, S(-0.3, 0.55, h) * 0.55);
  else {
    out.copy(COL.sand).lerp(COL.sand2, n * 0.9);
    out.lerp(COL.dry, S(0.9, 2.2, h + (n - 0.5) * 1.0));
    out.lerp(n2 > 0.5 ? COL.grass : COL.grass2, S(2.5, 3.8, h + (n - 0.5) * 1.2));
  }
  // as colinas puxam para o azul-arroxeado e para a pedra nua no alto
  const hill = S(5.0, 8.5, h);
  if (hill > 0) {
    out.lerp(n2 > 0.55 ? COL.hill2 : COL.hill, hill * 0.8);
    out.lerp(COL.rock, S(0.7, 0.9, vnoise(x * 0.5 + 40, z * 0.5)) * hill * 0.4);
  }
  const p = Math.exp(-((distToStreet(x, z) / 1.0) ** 2)) * S(2.8, 3.6, h);
  if (p > 0.01) out.lerp(COL.dirt, Math.min(1, p * 0.9));
  return out;
}

function woodTexture(base, grain, seed) {
  const rng = makeRng(seed);
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 64, 128);
  ctx.fillStyle = grain;
  for (let i = 0; i < 26; i++) {
    ctx.globalAlpha = 0.15 + rng() * 0.35;
    ctx.fillRect(Math.floor(rng() * 64), 0, 1 + Math.floor(rng() * 2), 128);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#2a1a0e'; // pregos
  ctx.fillRect(10, 8, 3, 3);
  ctx.fillRect(50, 8, 3, 3);
  ctx.fillRect(10, 117, 3, 3);
  ctx.fillRect(50, 117, 3, 3);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export class HarborPier3D {
  constructor() {
    this.group = new THREE.Group();
    this._glows = []; // { material, base, phase }
    this._beam = null;
    this._rng = makeRng(1847);
    this._sway = []; // copas das árvores
    this._foam = []; // fitas de espuma
    this._tmp = new THREE.Object3D();

    this._glowMap = glowTexture();
    this._foamMap = foamTexture();
    this._netMap = netTexture();
    this._plankMats = [
      new THREE.MeshStandardMaterial({ map: woodTexture('#85593a', '#5a3a22', 1), roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ map: woodTexture('#6d4a2b', '#47301c', 2), roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ map: woodTexture('#7a5233', '#4f331d', 3), roughness: 0.95 }),
    ];
    this._darkWood = new THREE.MeshStandardMaterial({ color: '#3d2a18', roughness: 1 });
    this._beamWood = new THREE.MeshStandardMaterial({ color: '#2e1f12', roughness: 1 });

    this._buildLand();
    this._buildFoam();
    this._buildRocks();
    this._buildVegetation();
    this._buildTrees();
    this._buildBeach();
    this._buildPier();
    this._buildPierDetails();
    this._buildProps();
    this._buildLamps();
    this._buildWrecks();
    this._buildVillage();
    this._buildLighthouse();

    // encolhe o porto em torno do fim do cais (a água fica em y = 0)
    this.group.scale.setScalar(HARBOR_SCALE);
    this.group.position.set(PIVOT_X * (1 - HARBOR_SCALE), 0, PIVOT_Z * (1 - HARBOR_SCALE));
  }

  // ---------- helpers ----------

  _box(w, h, d, material, x, y, z, parent = this.group) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  _std(color, extra = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...extra });
  }

  _hide(inst, i) {
    const o = this._tmp;
    o.position.set(0, -50, 0);
    o.scale.setScalar(0.0001);
    o.updateMatrix();
    inst.setMatrixAt(i, o.matrix);
  }

  /** Sorteia um ponto livre (fora da rua, das casas, do farol, do cais e da água). Coordenadas ABSOLUTAS locais. */
  _spot({ uMin = 0, uMax = 0.86, hMin = 2.6, avoidStreet = true } = {}) {
    const rnd = this._rng;
    for (let i = 0; i < 70; i++) {
      const x = ISLAND_L.x + (rnd() * 2 - 1) * AX;
      const z = ISLAND_L.z + (rnd() * 2 - 1) * AZ;
      const u = uAt(x - ISLAND_L.x, z - ISLAND_L.z);
      if (u < uMin || u > uMax) continue;
      const h = hAbs(x, z);
      if (h < hMin) continue;
      if (avoidStreet && distToStreet(x, z) < 1.6) continue;
      if (HOUSES.some((hs) => Math.abs(x - hs.x) < hs.d / 2 + 1.1 && Math.abs(z - hs.z) < hs.l / 2 + 1.1)) continue;
      if (Math.hypot(x - LIGHTHOUSE_AT[0], z - LIGHTHOUSE_AT[1]) < 4.4) continue;
      if (x > PIER_X0 - 3 && Math.abs(z - PIER_Z) < 3.4) continue; // chegada do cais
      if (Math.hypot(x - ROWBOAT.x, z - ROWBOAT.z) < 4.5) continue;
      return [x, h, z];
    }
    return null;
  }

  // ---------- construção ----------

  _buildLand() {
    const W = AX * 2 * 1.2;
    const D = AZ * 2 * 1.2;
    const geo = new THREE.PlaneGeometry(W, D, 200, 130);
    geo.rotateX(-Math.PI / 2);
    geo.translate(ISLAND_L.x, 0, ISLAND_L.z);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = hAbs(x, z);
      pos.setY(i, h);
      terrainColor(x, z, h, c);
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

  /** Espuma na linha d'água: duas fitas que respiram fora de fase, seguindo o contorno irregular. */
  _buildFoam() {
    if (!this._foamMap) return;
    this._foamMap.wrapS = THREE.RepeatWrapping;
    this._foamMap.repeat.set(6, 1);
    const N = 240;
    for (const [uIn, uOut, y, phase] of [[0.97, 1.1, 0.2, 0], [1.02, 1.2, 0.15, Math.PI]]) {
      const positions = new Float32Array((N + 1) * 2 * 3);
      const uvs = new Float32Array((N + 1) * 2 * 2);
      const index = [];
      for (let i = 0; i <= N; i++) {
        const theta = (i / N) * Math.PI * 2;
        const r = edgeR(theta);
        const wob = 1 + 0.02 * Math.sin(theta * 11 + phase) + 0.012 * Math.sin(theta * 23);
        for (let s = 0; s < 2; s++) {
          const u = (s === 0 ? uIn : uOut) * wob;
          const k = i * 2 + s;
          positions.set([ISLAND_L.x + Math.cos(theta) * AX * u * r, y, ISLAND_L.z + Math.sin(theta) * AZ * u * r], k * 3);
          uvs.set([i / N, s], k * 2);
        }
        if (i < N) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      g.setIndex(index);
      const mat = new THREE.MeshBasicMaterial({ map: this._foamMap, color: '#eef6fa', transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
      const ribbon = new THREE.Mesh(g, mat);
      ribbon.renderOrder = 2;
      ribbon.frustumCulled = false;
      this.group.add(ribbon);
      this._foam.push({ mesh: ribbon, phase, cx: ISLAND_L.x, cz: ISLAND_L.z });
    }
  }

  /** Pedras irregulares com líquen/musgo: a maioria na costa e nas colinas. */
  _buildRocks() {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = 0.78 + vnoise(x * 2.3 + 3, z * 2.3 + y * 2) * 0.5;
      p.setXYZ(i, x * k, y * k * 0.8, z * k);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.InstancedMesh(geo, this._std('#ffffff', { flatShading: true }), COUNT.rocks);
    mesh.castShadow = true;
    const o = this._tmp;
    const col = new THREE.Color();
    const rnd = this._rng;
    for (let i = 0; i < COUNT.rocks; i++) {
      const spot = i % 3 === 0 ? this._spot({ uMin: 0.82, uMax: 0.96, hMin: 0.4, avoidStreet: false }) : i % 3 === 1 ? this._spot({ uMax: 0.7, hMin: 6.5 }) : this._spot({ uMin: 0.7, uMax: 0.9, hMin: 1.2 });
      if (!spot) { this._hide(mesh, i); continue; }
      const s = 0.35 + rnd() * rnd() * 1.9;
      o.position.set(spot[0], spot[1] + s * 0.2, spot[2]);
      o.rotation.set(rnd() * 0.5, rnd() * 6.28, rnd() * 0.5);
      o.scale.set(s * (1 + rnd() * 0.6), s * (0.7 + rnd() * 0.4), s);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      col.set('#6d6c70').lerp(C('#a09c94'), rnd() * 0.7);
      if (spot[1] > 2.4 && rnd() > 0.45) col.lerp(C('#5d7048'), 0.5); // musgo
      if (spot[1] < 1.4) col.lerp(C('#3a3d3f'), 0.45); // pedra molhada
      mesh.setColorAt(i, col);
    }
    this.group.add(mesh);
  }

  /** Capim em tufos inclinados pelo vento, arbustos e florzinhas. */
  _buildVegetation() {
    const o = this._tmp;
    const col = new THREE.Color();
    const rnd = this._rng;

    const bladeGeo = new THREE.ConeGeometry(0.1, 1, 4, 1);
    bladeGeo.translate(0, 0.5, 0);
    const blades = new THREE.InstancedMesh(bladeGeo, this._std('#ffffff', { roughness: 1 }), COUNT.grass * 6);
    let b = 0;
    for (let t = 0; t < COUNT.grass; t++) {
      const spot = this._spot({ uMax: 0.9, hMin: 2.0 });
      if (!spot) continue;
      const tall = 0.7 + rnd() * 0.9;
      const base = C('#587a3f').lerp(C('#b3a45f'), rnd() * (spot[1] < 3.4 ? 0.8 : 0.45));
      for (let k = 0; k < 6; k++, b++) {
        const a = rnd() * 6.28;
        const r = rnd() * 0.6;
        o.position.set(spot[0] + Math.cos(a) * r, spot[1] - 0.05, spot[2] + Math.sin(a) * r);
        o.rotation.set((rnd() - 0.5) * 0.5, 0, 0.25 + rnd() * 0.35); // o vento sopra para -X (terra adentro)
        o.scale.set(1, tall * (0.6 + rnd() * 0.7), 1);
        o.updateMatrix();
        blades.setMatrixAt(b, o.matrix);
        col.copy(base).offsetHSL(0, 0, (rnd() - 0.5) * 0.08);
        blades.setColorAt(b, col);
      }
    }
    blades.count = b;
    this.group.add(blades);

    const shrubs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), this._std('#ffffff', { roughness: 1, flatShading: true }), COUNT.shrubs);
    shrubs.castShadow = true;
    for (let i = 0; i < COUNT.shrubs; i++) {
      const spot = this._spot({ uMax: 0.86, hMin: 2.8 });
      if (!spot) { this._hide(shrubs, i); continue; }
      const r = 0.7 + rnd() * 1.1;
      o.position.set(spot[0], spot[1] + r * 0.35, spot[2]);
      o.rotation.set(0, rnd() * 6.28, 0);
      o.scale.set(r * 1.2, r * 0.7, r);
      o.updateMatrix();
      shrubs.setMatrixAt(i, o.matrix);
      col.set('#3b5a3f').lerp(C('#6b7d3f'), rnd() * 0.7).lerp(C('#2c4a35'), rnd() * 0.4);
      shrubs.setColorAt(i, col);
    }
    this.group.add(shrubs);

    const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 5, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' }), COUNT.flowers);
    const palette = ['#f2d36b', '#f4efe0', '#b9a2d8', '#e79a7a'];
    for (let i = 0; i < COUNT.flowers; i++) {
      const spot = this._spot({ uMax: 0.84, hMin: 3.0 });
      if (!spot) { this._hide(flowers, i); continue; }
      o.position.set(spot[0], spot[1] + 0.3 + rnd() * 0.3, spot[2]);
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(0.8 + rnd() * 0.7);
      o.updateMatrix();
      flowers.setMatrixAt(i, o.matrix);
      flowers.setColorAt(i, col.set(palette[Math.floor(rnd() * palette.length)]));
    }
    this.group.add(flowers);
  }

  /** Árvores baixas curvadas pelo vento, nas colinas e no fundo da vila. */
  _buildTrees() {
    const trunkMat = this._std('#5b4631');
    const leafMats = [this._std('#44663a', { flatShading: true }), this._std('#55743f', { flatShading: true })];
    const rnd = this._rng;
    let placed = 0;
    for (let i = 0; i < 40 && placed < 14; i++) {
      const spot = this._spot({ uMax: 0.82, hMin: 3.6 });
      if (!spot) continue;
      const [x, h, z] = spot;
      if (x > edgeXAt(z) - 6) continue; // árvore não fica na frente das casas
      placed++;
      const height = 3.8 + rnd() * 2.6 + Math.max(0, h - 4) * 0.2;
      const g = new THREE.Group();
      g.position.set(x, h - 0.1, z);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(-0.1, height * 0.4, 0.15),
        new THREE.Vector3(-0.7, height * 0.8, -0.1),
        new THREE.Vector3(-1.5, height, 0),
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.22, 6), trunkMat);
      trunk.castShadow = true;
      g.add(trunk);
      const crown = new THREE.Group();
      crown.position.copy(curve.getPoint(1));
      for (let k = 0; k < 4; k++) {
        const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), leafMats[k % 2]);
        const a = (k / 4) * 6.28 + 0.6;
        blob.position.set(Math.cos(a) * 1.1 - 0.5, (k % 2) * 0.3, Math.sin(a) * 1.0);
        blob.scale.set(1.9 - k * 0.12, 1.0, 1.5);
        blob.castShadow = true;
        crown.add(blob);
      }
      g.add(crown);
      this.group.add(g);
      this._sway.push({ crown, phase: x });
    }
  }

  /** Praia com vida: barco virado, redes secando, covos e troncos. */
  _buildBeach() {
    const rnd = this._rng;
    // barco de remo virado (tábuas por faixa, quilha e uma faixa de tinta)
    const geo = new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = geo.attributes.position;
    const colors = new Float32Array(p.count * 3);
    const plankA = C('#8a5a36');
    const plankB = C('#6f4527');
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      let z = p.getZ(i);
      const ax = Math.abs(x);
      z *= 1 - 0.7 * ax * ax * ax;
      const yy = y + 0.18 * x * x;
      p.setXYZ(i, x, yy, z);
      const band = Math.floor(Math.acos(Math.min(1, Math.max(-1, y / 1.3))) * 9);
      c.copy(band % 2 ? plankA : plankB).offsetHSL(0, 0, (((band * 2654435761) >>> 0) % 100) / 100 * 0.04 - 0.02);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(geo, this._std('#ffffff', { vertexColors: true }));
    hull.scale.set(3.4, 1.1, 1.4);
    hull.castShadow = true;
    boat.add(hull);
    this._box(6.2, 0.14, 0.16, this._std('#4a301b'), 0, 1.12, 0, boat);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 4, 40, Math.PI), this._std('#41667a'));
    stripe.scale.set(3.3, 0.8, 1.35);
    stripe.rotation.x = Math.PI / 2;
    stripe.position.y = 0.15;
    boat.add(stripe);
    boat.position.set(ROWBOAT.x, hAbs(ROWBOAT.x, ROWBOAT.z) - 0.05, ROWBOAT.z);
    boat.rotation.set(0.05, ROWBOAT.yaw, -0.04);
    this.group.add(boat);

    // redes secando em dois postes (duas redes, uma de cada lado do caminho da praia)
    const post = this._std('#6b5237');
    const makeNet = (x, z, ry) => {
      const g = new THREE.Group();
      g.position.set(x, hAbs(x, z), z);
      g.rotation.y = ry;
      for (const dx of [-2, 2]) {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 3.2, 6), post);
        m.position.set(dx, 1.4, 0);
        m.castShadow = true;
        g.add(m);
      }
      const beam = this._box(4.4, 0.1, 0.1, post, 0, 2.9, 0, g);
      void beam;
      if (this._netMap) {
        this._netMap.wrapS = this._netMap.wrapT = THREE.RepeatWrapping;
        const geoN = new THREE.PlaneGeometry(3.8, 1.9, 14, 5);
        const pp = geoN.attributes.position;
        for (let i = 0; i < pp.count; i++) {
          const t = pp.getX(i) / 3.8 + 0.5;
          pp.setZ(i, Math.sin(t * Math.PI * 3) * 0.07);
          pp.setY(i, pp.getY(i) - Math.sin(t * Math.PI) * 0.3 * (1 - (pp.getY(i) + 0.95) / 1.9));
        }
        geoN.computeVertexNormals();
        const net = new THREE.Mesh(geoN, new THREE.MeshBasicMaterial({ map: this._netMap, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, color: '#b9a27a' }));
        net.position.y = 1.9;
        g.add(net);
      }
      this.group.add(g);
    };
    makeNet(-31, -9, 1.3);
    makeNet(-30, 17, 1.6);

    // covos de pesca empilhados perto do barco virado
    const wicker = this._std('#8a6f45', { side: THREE.DoubleSide });
    for (const [dx, dz, ry, up] of [[2.6, 1.2, 0.4, 0], [3.2, -0.2, -0.3, 0], [2.9, 0.6, 0.1, 0.62]]) {
      const x = ROWBOAT.x + dx;
      const z = ROWBOAT.z + dz;
      const trap = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.44, 1.0, 8, 1, true).rotateZ(Math.PI / 2), wicker);
      trap.position.set(x, hAbs(x, z) + 0.45 + up, z);
      trap.rotation.y = ry;
      trap.castShadow = true;
      this.group.add(trap);
    }

    // troncos e tábuas trazidos pelo mar
    const wood = this._std('#a79b86', { roughness: 1 });
    for (let i = 0; i < COUNT.logs; i++) {
      const spot = this._spot({ uMin: 0.86, uMax: 0.95, hMin: 0.5, avoidStreet: false });
      if (!spot) continue;
      const len = 1.4 + rnd() * 2.6;
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, len, 6), wood);
      log.rotation.set(Math.PI / 2 + (rnd() - 0.5) * 0.2, 0, rnd() * 3.14);
      log.position.set(spot[0], spot[1] + 0.15, spot[2]);
      log.castShadow = true;
      this.group.add(log);
    }
  }

  _buildPier() {
    const length = PIER_X1 - PIER_X0;
    const cx = (PIER_X0 + PIER_X1) / 2;

    // tábuas do convés (cada uma um pouco diferente, como as do porto 2D)
    const step = 0.58;
    for (let x = PIER_X0 + 0.3, i = 0; x < PIER_X1; x += step, i++) {
      const mat = this._plankMats[Math.floor(this._rng() * this._plankMats.length)];
      const plank = this._box(0.5, 0.14, PIER_W, mat, x, DECK_Y - 0.07 + (this._rng() - 0.5) * 0.03, PIER_Z);
      plank.rotation.y = (this._rng() - 0.5) * 0.03;
      plank.receiveShadow = true;
    }

    // longarinas e vigas transversais sob o convés
    for (const dz of [-(PIER_W / 2 - 0.2), 0, PIER_W / 2 - 0.2]) {
      this._box(length, 0.22, 0.26, this._beamWood, cx, DECK_Y - 0.28, PIER_Z + dz);
    }
    for (let x = PIER_X0 + 1; x <= PIER_X1; x += 3) {
      this._box(0.3, 0.26, PIER_W + 0.5, this._beamWood, x, DECK_Y - 0.55, PIER_Z);
    }

    // pilares: sobem acima do convés de dois em dois (postes de amarração)
    const rng = this._rng;
    const pile = (x, z, top) => {
      const height = top + 4;
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, height, 8), this._darkWood);
      mesh.position.set(x, top - height / 2, z);
      mesh.rotation.z = (rng() - 0.5) * 0.04;
      mesh.castShadow = true;
      this.group.add(mesh);
    };
    let i = 0;
    for (let x = PIER_X0 + 1; x <= PIER_X1; x += 4, i++) {
      for (const side of [-1, 1]) {
        const top = i % 2 === 0 ? DECK_Y + 0.4 : DECK_Y - 0.3;
        pile(x, PIER_Z + side * (PIER_W / 2 + 0.05), top);
      }
    }

    // poste de amarração no fim do cais (o mesmo do porto 2D)
    const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.7, 10), this._std('#2b2622'));
    bollard.position.set(PIER_X1 - 0.5, DECK_Y + 0.35, PIER_Z);
    this.group.add(bollard);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.28, 0.16, 10), this._std('#2b2622'));
    cap.position.set(PIER_X1 - 0.5, DECK_Y + 0.75, PIER_Z);
    this.group.add(cap);
  }

  _buildProps() {
    const crateMat = this._std('#8a6238');
    const crateBand = this._std('#4a3220');
    const crate = (x, y, z) => {
      const c = this._box(1.4, 1.4, 1.4, crateMat, x, y + 0.7, z);
      // cintas escuras nas bordas
      this._box(1.44, 0.1, 1.44, crateBand, x, y + 0.14, z);
      this._box(1.44, 0.1, 1.44, crateBand, x, y + 1.26, z);
      return c;
    };
    crate(-12, DECK_Y, PIER_Z + 0.5);
    crate(-10.5, DECK_Y, PIER_Z + 0.2);
    crate(-11.3, DECK_Y + 1.4, PIER_Z + 0.4).rotation.y = 0.2;

    const barrelMat = this._std('#6b4a2f');
    const hoop = this._std('#2e2018');
    const barrel = (x, z) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.4, 12), barrelMat);
      b.position.set(x, DECK_Y + 0.7, z);
      b.castShadow = true;
      this.group.add(b);
      for (const dy of [-0.35, 0.35]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.1, 12), hoop);
        ring.position.set(x, DECK_Y + 0.7 + dy, z);
        this.group.add(ring);
      }
    };
    barrel(-22, PIER_Z - 0.6);
    barrel(-8, PIER_Z - 0.7);
    barrel(-6.6, PIER_Z + 0.5);

    // rolo de corda perto do fim do cais
    const rope = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.1, 8, 16), this._std('#b59b6a'));
    rope.rotation.x = Math.PI / 2;
    rope.position.set(-5.4, DECK_Y + 0.1, PIER_Z + 0.9);
    this.group.add(rope);
  }

  _buildLamps() {
    const pole = this._std('#2b2622');
    const flame = new THREE.MeshBasicMaterial({ color: '#ffcf70' });
    const xs = [-30, -22, -14, -7];

    xs.forEach((x, i) => {
      const z = PIER_Z - PIER_W / 2 + 0.15;
      this._box(0.12, 3.4, 0.12, pole, x, DECK_Y + 1.7, z);
      this._box(0.5, 0.1, 0.5, pole, x, DECK_Y + 3.45, z);
      this._box(0.34, 0.4, 0.34, flame, x, DECK_Y + 3.25, z).castShadow = false;

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this._glowMap, color: '#ffb85c', transparent: true, opacity: 0.55,
          depthWrite: false, blending: THREE.AdditiveBlending,
        })
      );
      glow.position.set(x, DECK_Y + 3.25, z);
      glow.scale.setScalar(4.2);
      this.group.add(glow);
      this._glows.push({ material: glow.material, base: 0.5, phase: i * 2.1 });
    });

    // um ponto de luz quente perto do barco (ilumina o convés e o casco)
    const light = new THREE.PointLight('#ffb55a', 28, 26, 2);
    light.position.set(-7, DECK_Y + 3.2, PIER_Z - PIER_W / 2 + 0.15);
    this.group.add(light);
  }

  /** Dois cascos apodrecendo na água ("barcos que o porto afunda devagar"). */
  /** Corrimão de corda entre os postes altos do cais, cordas de amarração e um bote amarrado. */
  _buildPierDetails() {
    const ropeMat = this._std('#b59b6a', { roughness: 1 });
    const highs = [];
    let i = 0;
    for (let x = PIER_X0 + 1; x <= PIER_X1; x += 4, i++) if (i % 2 === 0) highs.push(x);
    for (const side of [-1, 1]) {
      const z = PIER_Z + side * (PIER_W / 2 + 0.05);
      for (let k = 0; k < highs.length - 1; k++) {
        const a = new THREE.Vector3(highs[k], DECK_Y + 0.38, z);
        const b = new THREE.Vector3(highs[k + 1], DECK_Y + 0.38, z);
        const mid = a.clone().lerp(b, 0.5);
        mid.y -= 0.55; // a corda cai no meio
        this.group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 10, 0.05, 4), ropeMat));
      }
    }
    // cabo do poste de amarração até o fim do cais (enrolado)
    for (let k = 0; k < 3; k++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.31 + k * 0.01, 0.04, 4, 14), ropeMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(PIER_X1 - 0.5, DECK_Y + 0.2 + k * 0.1, PIER_Z);
      this.group.add(ring);
    }

    // bote amarrado do lado sul do cais (balança de leve em update)
    const dinghy = new THREE.Group();
    const bowl = new THREE.Mesh(
      new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      this._std('#7a5232', { side: THREE.DoubleSide })
    );
    bowl.scale.set(2.3, 0.75, 0.95);
    bowl.castShadow = true;
    dinghy.add(bowl);
    // as pontas do bote afinam como a do barco virado: usa um segundo casco escuro dentro
    const floor = this._box(3.2, 0.06, 0.9, this._std('#3b2a1a'), 0, -0.32, 0, dinghy);
    void floor;
    for (const x of [-0.9, 0.2, 1.2]) this._box(0.14, 0.08, 1.7, this._std('#9a7a4c'), x, 0.02, 0, dinghy);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 4, 32, Math.PI), this._std('#41667a'));
    stripe.scale.set(2.3, 0.75, 0.95);
    stripe.rotation.set(Math.PI / 2, 0, Math.PI);
    stripe.position.y = -0.05;
    dinghy.add(stripe);
    dinghy.position.set(DINGHY.x, 0.28, DINGHY.z);
    dinghy.rotation.y = DINGHY.yaw;
    this.group.add(dinghy);
    this._dinghy = dinghy;
    // cabo do bote ao pilar mais próximo
    const pile = new THREE.Vector3(DINGHY.x - 0.8, DECK_Y - 0.3, PIER_Z + PIER_W / 2 + 0.05);
    const bow = new THREE.Vector3(DINGHY.x - 2.0, 0.55, DINGHY.z - 0.3);
    const midRope = pile.clone().lerp(bow, 0.5);
    midRope.y -= 0.5;
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(pile, midRope, bow), 10, 0.04, 4), ropeMat));
  }

  _buildWrecks() {
    const hullMat = this._std('#4a3220');
    const ribMat = this._std('#35261a');

    const wreck = (x, z, yaw, roll) => {
      const g = new THREE.Group();
      const profile = new THREE.Shape([
        new THREE.Vector2(-3.2, 0.9), new THREE.Vector2(3.4, 1.2),
        new THREE.Vector2(2.6, -0.6), new THREE.Vector2(-2.6, -0.6),
      ]);
      const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(profile, { depth: 1.8, bevelEnabled: false }), hullMat);
      hull.position.z = -0.9;
      hull.castShadow = true;
      g.add(hull);

      // costelas e mastro quebrado saindo do casco
      for (let i = -2; i <= 2; i++) {
        const rib = this._box(0.12, 1.5, 0.12, ribMat, i * 1.15, 1.45, i % 2 ? 0.7 : -0.7, g);
        rib.rotation.z = (this._rng() - 0.5) * 0.25;
      }
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 3.2, 6), ribMat);
      mast.position.set(0.4, 2.2, 0);
      mast.rotation.z = -0.35;
      g.add(mast);

      g.position.set(x, -0.15, z);
      g.rotation.set(0, yaw, roll);
      this.group.add(g);
    };
    wreck(WRECKS[0].x, WRECKS[0].z, WRECKS[0].yaw, 0.22);
    wreck(WRECKS[1].x, WRECKS[1].z, WRECKS[1].yaw, -0.18);
  }

  _buildVillage() {
    // as mesmas casas e cores do porto 2D, de frente para o mar (porta virada para +x),
    // agora com alicerce de pedra, chaminé, degraus, caixilhos, floreiras e lampião na porta
    const houses = HOUSES;
    HarborPier3D._houses = houses; // (só para teste/inspeção)
    const rnd = makeRng(4242);

    const beam = this._std('#3b2a20');
    const windowMat = new THREE.MeshBasicMaterial({ color: '#ffd47a' });
    const doorMat = this._std('#3a2418');
    const stoneMat = this._std('#6b675f', { flatShading: true });
    const frameMat = this._std('#2a1d15');
    const shutterColors = ['#3f5f5a', '#5a3f3f', '#3f4f6a', '#4f5f3f'];
    const flowerColors = ['#e79a7a', '#f2d36b', '#d98fb0', '#f4efe0'];

    houses.forEach((hs, hi) => {
      const g = new THREE.Group();
      g.position.set(hs.x, LAND_TOP, hs.z);

      // alicerce de pedra (esconde qualquer vão entre a casa e o terreno)
      this._box(hs.d + 0.24, 0.8, hs.l + 0.24, stoneMat, 0, -0.15, 0, g);
      this._box(hs.d, hs.h, hs.l, this._std(hs.wall), 0, hs.h / 2, 0, g);

      // telhado: prisma triangular com a cumeeira ao longo de z
      const roofShape = new THREE.Shape([
        new THREE.Vector2(-hs.d / 2 - 0.5, 0), new THREE.Vector2(hs.d / 2 + 0.5, 0),
        new THREE.Vector2(0, hs.d * 0.4),
      ]);
      const roof = new THREE.Mesh(
        new THREE.ExtrudeGeometry(roofShape, { depth: hs.l + 0.8, bevelEnabled: false }),
        this._std(hs.roof)
      );
      roof.position.set(0, hs.h, -(hs.l + 0.8) / 2);
      roof.castShadow = true;
      g.add(roof);
      // cumeeira e fiadas de telha
      this._box(0.18, 0.14, hs.l + 0.9, beam, 0, hs.h + hs.d * 0.4 + 0.04, 0, g);
      for (const sx of [-1, 1]) {
        for (let k = 1; k <= 2; k++) {
          const t = k / 3;
          const rib = this._box(0.05, 0.04, hs.l + 0.85, this._std(hs.roof).clone(), sx * (hs.d / 2 + 0.5) * (1 - t), hs.h + hs.d * 0.4 * t + 0.03, 0, g);
          rib.material.color.offsetHSL(0, 0, 0.05);
          rib.rotation.z = -sx * Math.atan2(hs.d * 0.4, hs.d / 2 + 0.5);
        }
      }
      // chaminé de pedra em metade das casas
      if (hi % 2 === 0) {
        const chim = this._box(0.6, 1.8, 0.6, stoneMat, -hs.d * 0.18, hs.h + hs.d * 0.4 * 0.7 + 0.55, hs.l * 0.22, g);
        this._box(0.78, 0.14, 0.78, this._std('#3b3a38'), chim.position.x, chim.position.y + 0.95, chim.position.z, g);
      }

      // fachada (+x): vigas estilo enxaimel, porta e janelas acesas
      const fx = hs.d / 2 + 0.03;
      this._box(0.1, 0.18, hs.l, beam, fx, hs.h * 0.5, 0, g);
      for (const dz of [-1, 1]) this._box(0.1, hs.h, 0.18, beam, fx, hs.h / 2, dz * (hs.l / 2 - 0.09), g);

      const cols = Math.max(1, Math.round(hs.l / 3));
      const span = hs.l / cols;
      for (let i = 0; i < cols; i++) {
        const wz = -hs.l / 2 + (i + 0.5) * span;
        const shutter = shutterColors[(hi + i) % shutterColors.length];
        const addWindow = (wy) => {
          const win = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.9), windowMat);
          win.position.set(fx + 0.01, wy, wz);
          win.rotation.y = Math.PI / 2;
          g.add(win);
          // caixilho em cruz e peitoril
          this._box(0.05, 0.06, 0.85, frameMat, fx + 0.03, wy, wz, g);
          this._box(0.05, 0.95, 0.06, frameMat, fx + 0.03, wy, wz, g);
          this._box(0.1, 0.07, 1.0, frameMat, fx + 0.07, wy - 0.5, wz, g);
          // venezianas
          for (const dz of [-1, 1]) this._box(0.06, 0.95, 0.34, this._std(shutter), fx + 0.04, wy, wz + dz * 0.6, g);
        };
        if (i === 0) {
          const door = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2), doorMat);
          door.position.set(fx + 0.01, 1.3, wz);
          door.rotation.y = Math.PI / 2;
          g.add(door);
          this._box(0.08, 2.3, 0.08, frameMat, fx + 0.03, 1.45, wz - 0.65, g);
          this._box(0.08, 2.3, 0.08, frameMat, fx + 0.03, 1.45, wz + 0.65, g);
          this._box(0.08, 0.1, 1.4, frameMat, fx + 0.03, 2.62, wz, g);
          // degraus de pedra
          this._box(0.55, 0.2, 1.7, stoneMat, fx + 0.35, 0.32, wz, g);
          this._box(0.45, 0.2, 1.5, stoneMat, fx + 0.8, 0.12, wz, g);
          // lampião na porta: caixa acesa e brilho que tremula
          const lampPos = new THREE.Vector3(fx + 0.2, 2.9, wz + 0.95);
          this._box(0.06, 0.5, 0.06, frameMat, lampPos.x, lampPos.y + 0.05, lampPos.z, g);
          const lamp = this._box(0.22, 0.28, 0.22, new THREE.MeshBasicMaterial({ color: '#ffcf70' }), lampPos.x + 0.12, lampPos.y - 0.25, lampPos.z, g);
          lamp.castShadow = false;
          if (this._glowMap) {
            const glow = new THREE.Sprite(new THREE.SpriteMaterial({
              map: this._glowMap, color: '#ffb85c', transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending,
            }));
            glow.position.copy(lamp.position);
            glow.scale.setScalar(2.2);
            g.add(glow);
            this._glows.push({ material: glow.material, base: 0.38, phase: hi * 1.7 });
          }
        } else {
          addWindow(hs.h * 0.3 + 0.35);
          // floreira sob a janela baixa
          const fb = this._box(0.28, 0.2, 1.0, this._std('#5a3f2a'), fx + 0.17, hs.h * 0.3 + 0.35 - 0.62, wz, g);
          for (let k = 0; k < 4; k++) {
            const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 5, 4), new THREE.MeshBasicMaterial({ color: flowerColors[Math.floor(rnd() * 4)] }));
            bloom.position.set(fb.position.x, fb.position.y + 0.17, wz - 0.4 + k * 0.27);
            g.add(bloom);
          }
        }
        addWindow(hs.h * 0.72 + 0.2);
      }

      // barril e caixote ao lado de algumas casas
      if (hi % 2 === 1) {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.9, 10), this._std('#6b4a2f'));
        br.position.set(fx + 0.6, 0.45 + 0.1, hs.l / 2 + 0.2);
        br.castShadow = true;
        g.add(br);
        this._box(0.7, 0.6, 0.7, this._std('#8a6238'), fx + 0.4, 0.4, -hs.l / 2 - 0.1, g).rotation.y = 0.3;
      }
      this.group.add(g);
    });
  }

  _buildLighthouse() {
    const g = new THREE.Group();
    g.position.set(LIGHTHOUSE_AT[0], LAND_TOP, LIGHTHOUSE_AT[1]);
    g.scale.setScalar(0.8);

    const white = this._std('#e8e0d0');
    const red = this._std('#b5473a');
    const dark = this._std('#2b2a35');
    const stone = this._std('#6b675f', { flatShading: true });

    // base de pedra e degraus
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.8, 1.8, 12), stone);
    base.position.y = 0.4;
    g.add(base);
    // torre caiada com três faixas vermelhas
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.5, 16, 14), white);
    tower.position.y = 8;
    tower.castShadow = true;
    g.add(tower);
    for (const [y, h] of [[4.2, 2.2], [8.6, 2.2], [13, 2.2]]) {
      const t0 = (y - 0) / 16;
      const r = 2.5 - 1.0 * (y / 16);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.2 * (h / 16) + 0.06, r + 0.2 * (h / 16) + 0.06, h, 14), red);
      band.position.y = y;
      g.add(band);
      void t0;
    }
    // janelinhas e porta (voltadas para o mar, +x)
    for (const y of [6.4, 10.8]) {
      const r = 2.5 - 1.0 * (y / 16) + 0.05;
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.8), new THREE.MeshBasicMaterial({ color: '#ffd47a' }));
      win.position.set(r, y, 0);
      win.rotation.y = Math.PI / 2;
      g.add(win);
    }
    const doorR = 2.5 - 1.0 * (2.7 / 16) + 0.03;
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.9), this._std('#2a1b10'));
    door.position.set(doorR, 2.7, 0);
    door.rotation.y = Math.PI / 2;
    g.add(door);
    this._box(0.9, 0.3, 1.7, stone, doorR + 0.4, 1.4, 0, g); // soleira de pedra

    // galeria com guarda-corpo
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.95, 0.45, 14), dark);
    gallery.position.y = 16.2;
    g.add(gallery);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 4), dark);
      post.position.set(Math.cos(a) * 2.3, 16.85, Math.sin(a) * 2.3);
      g.add(post);
    }
    const rail = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.04, 4, 28), dark);
    rail.rotation.x = Math.PI / 2;
    rail.position.y = 17.3;
    g.add(rail);

    // lanterna com montantes, telhado e catavento
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.2, 12), new THREE.MeshBasicMaterial({ color: '#ffd47a' }));
    lantern.position.y = 17.5;
    g.add(lantern);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.3, 4), dark);
      bar.position.set(Math.cos(a) * 1.24, 17.5, Math.sin(a) * 1.24);
      g.add(bar);
    }
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.8, 12), red);
    top.position.y = 19.5;
    g.add(top);
    const spike = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 4), dark);
    spike.position.y = 20.7;
    g.add(spike);

    // feixe de luz que gira devagar
    const beamGeo = new THREE.ConeGeometry(5, 80, 16, 1, true);
    beamGeo.translate(0, -40, 0); // ponta na lanterna
    beamGeo.rotateZ(Math.PI / 2); // aponta para +x
    const beam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({
        color: '#ffe9b0', transparent: true, opacity: 0.13, side: THREE.DoubleSide,
        depthWrite: false, blending: THREE.AdditiveBlending,
      })
    );
    this._beam = new THREE.Group();
    this._beam.position.y = 17.5;
    this._beam.add(beam);
    g.add(this._beam);

    this.group.add(g);
  }

  // ---------- API ----------

  /**
   * Sólidos do porto em coordenadas do mundo (já com a escala), no plano XZ:
   * { boxes: [{ minX, maxX, minZ, maxZ }], circles: [{ x, z, r }], ellipses: [{ x, z, rx, rz }] }
   */
  getObstacles() {
    const toX = (x) => PIVOT_X + (x - PIVOT_X) * HARBOR_SCALE;
    const toZ = (z) => PIVOT_Z + (z - PIVOT_Z) * HARBOR_SCALE;
    const box = (b) => ({ minX: toX(b.minX), maxX: toX(b.maxX), minZ: toZ(b.minZ), maxZ: toZ(b.maxZ) });

    const circles = [];
    for (const w of WRECKS) {
      // o casco tem ~6,6 de comprimento ao longo do eixo local x: uma fileira de círculos cobre ele
      for (const t of [-2.4, -0.8, 0.8, 2.4]) {
        circles.push({
          x: toX(w.x + t * Math.cos(w.yaw)),
          z: toZ(w.z - t * Math.sin(w.yaw)),
          r: 1.15 * HARBOR_SCALE,
        });
      }
    }
    // o bote amarrado ao cais (~4,6 de comprimento): dois círculos
    for (const t of [-1.1, 1.1]) {
      circles.push({
        x: toX(DINGHY.x + t * Math.cos(DINGHY.yaw)),
        z: toZ(DINGHY.z - t * Math.sin(DINGHY.yaw)),
        r: 1.25 * HARBOR_SCALE,
      });
    }
    return { boxes: [box(PIER_BOX)], circles, ellipses: [HarborPier3D.ISLAND_CONFIG] };
  }

  addTo(scene) {
    scene.add(this.group);
  }

  update(elapsed) {
    if (this._beam) this._beam.rotation.y = elapsed * 0.35;
    for (const glow of this._glows) {
      glow.material.opacity = glow.base + 0.08 * Math.sin(elapsed * 3 + glow.phase);
    }
    for (const t of this._sway) {
      t.crown.rotation.z = Math.sin(elapsed * 0.7 + t.phase) * 0.035;
      t.crown.rotation.x = Math.sin(elapsed * 0.53 + t.phase * 2) * 0.025;
    }
    for (const f of this._foam) {
      const k = 0.5 + 0.5 * Math.sin(elapsed * 0.9 + f.phase);
      f.mesh.material.opacity = 0.25 + 0.4 * k;
      const s = 1 + 0.012 * k;
      f.mesh.scale.set(s, 1, s);
      f.mesh.position.set(f.cx * (1 - s), 0, f.cz * (1 - s)); // cresce em torno do centro da ilha, não da origem
    }
    if (this._dinghy) {
      this._dinghy.position.y = 0.28 + Math.sin(elapsed * 1.4) * 0.05;
      this._dinghy.rotation.z = Math.sin(elapsed * 1.1) * 0.025;
      this._dinghy.rotation.x = Math.sin(elapsed * 0.9 + 1) * 0.02;
    }
  }

  dispose() {
    this.group.traverse((child) => {
      child.geometry?.dispose();
      const materials = Array.isArray(child.material) ? child.material : child.material ? [child.material] : [];
      for (const material of materials) {
        material.map?.dispose();
        material.dispose();
      }
    });
    this._glowMap?.dispose();
    this._foamMap?.dispose();
    this._netMap?.dispose();
    this.group.removeFromParent();
  }
}

/**
 * Elipse da ilha em coordenadas do MUNDO (praia incluída), já com a escala.
 * Usada na colisão do barco e para acalmar as ondas perto da costa
 * (new Ocean({ island: HarborPier3D.ISLAND_CONFIG })). `fall` = a quantos raios
 * da ilha o mar volta a ter 100% das ondas.
 */
HarborPier3D.ISLAND_CONFIG = {
  x: PIVOT_X + (ISLAND_L.x - PIVOT_X) * HARBOR_SCALE,
  z: PIVOT_Z + (ISLAND_L.z - PIVOT_Z) * HARBOR_SCALE,
  rx: ISLAND_L.rx * SAND_K * HARBOR_SCALE,
  rz: ISLAND_L.rz * SAND_K * HARBOR_SCALE,
  fall: 2.5,
};

export default HarborPier3D;