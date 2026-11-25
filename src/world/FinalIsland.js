// src/world/FinalIsland.js
import * as THREE from 'three';
import { seededRandom as mulberry32, hash2, valueNoise as vnoise, fbm2 as fbm, smoothRange as S } from '../utils/MathUtils.js';
import { glowTexture, foamTexture, netTexture } from '../utils/CanvasTextures.js';

/**
 * FinalIsland
 * A Ilha Final, onde o avô espera. Uma ilha baixa, silenciosa e varrida pelo vento:
 *  - TERRENO com relevo de verdade (malha com altura por ruído): praia de areia molhada, areia seca,
 *    capim e platô mais escuro, dunas, borda irregular, e uma trilha gasta da praia até o centro.
 *  - COR POR VÉRTICE (sem texturas): areia molhada -> areia clara -> capim seco -> mato escuro.
 *  - VEGETAÇÃO instanciada (tufos de capim, arbustos, florzinhas) e 4 árvores baixas, retorcidas pelo
 *    vento (a copa balança de leve).
 *  - PEDRAS irregulares com musgo, madeira de naufrágio, um BARCO DE REMO virado (o do avô, com tábuas
 *    e quilha) e dois remos na areia, uma REDE de pesca secando entre dois postes.
 *  - CAIS curto de tábuas (cada tábua com tom próprio), vigas, estacas, cordas, barril e caixotes, e a
 *    lamparina pendurada na ponta, que respira.
 *  - ESPUMA na linha d'água em volta da ilha, para ela não parecer recortada no mar.
 *
 * É desenhada em torno do centro `position` (o mesmo ponto do aro 'ilha-final' em data/story.js) e só
 * aparece depois de setActive(true). Não tem torre: o único ponto de luz é a lamparina do cais.
 *
 * Os sólidos (a terra oval e o cais) saem de getObstacles(), no formato do BoatCollider. A terra visível
 * fica sempre DENTRO da elipse de colisão (a borda irregular só encolhe, nunca passa dela).
 * ATENÇÃO: o Ocean só calma as ondas em volta de DUAS ilhas (a do porto e a Lanterna). Aqui as ondas
 * continuam normais; por isso a praia sobe devagar e o platô fica bem acima das cristas. Se ainda
 * cobrirem muito a areia, suba `BEACH_RISE`/`PLATEAU_RISE` (ou peça um `island3` para o Ocean.js).
 *
 * Uso:
 *   const finalIsland = new FinalIsland({ position: [x, z] });
 *   finalIsland.addTo(scene);
 *   finalIsland.setActive(true);          // quando a história liberar a ilha
 *   finalIsland.update(elapsed);          // no loop (lamparina respira, copas e espuma se mexem)
 *   collider.addObstacles(finalIsland.getObstacles());
 *   finalIsland.dispose();
 *
 * Ajustes a olho: FINAL_SIZE, BEACH_RISE, PLATEAU_RISE, SHORE (onde a areia toca a água), DOCK e as
 * quantidades em COUNT.
 */

/** Semieixos da terra (sem a praia), em unidades do mundo. */
export const FINAL_SIZE = { rx: 16, rz: 10 };
const SAND_K = 1.15; // a praia é a elipse da ilha x 1,15 (é a elipse da colisão)
const BEACH_RISE = 1.15; // quanto a praia sobe até o pé do platô
const PLATEAU_RISE = 1.5; // quanto o platô sobe acima da praia
const SHORE = 0.975; // u (0 = centro, 1 = borda da colisão) em que a areia encontra a água
const COUNT = { grass: 230, shrubs: 26, flowers: 90, rocks: 24, logs: 5 };

// cais (coordenadas locais: o centro da ilha é a origem); aponta para +Z
const DOCK = { x: 2, z0: 8.4, z1: 18.5, w: 1.8, y: 1.65 };

// ---------- ruído e utilidades ----------

/** Contorno irregular: raio relativo da borda por ângulo (sempre <= 1: nunca passa da colisão). */
function edgeR(theta) {
  return 0.955 + 0.02 * Math.sin(2 * theta + 1.3) + 0.012 * Math.sin(3 * theta + 0.4) + 0.008 * Math.sin(5 * theta + 2.1);
}

const AX = FINAL_SIZE.rx * SAND_K;
const AZ = FINAL_SIZE.rz * SAND_K;

/** u local: 0 no centro, ~SHORE na linha d'água, 1 na borda da colisão. */
function uAt(lx, lz) {
  const dx = lx / AX;
  const dz = lz / AZ;
  return Math.hypot(dx, dz) / edgeR(Math.atan2(dz, dx));
}

// trilha da praia até o centro (pontos locais)
const PATH = [[2, 9.5], [1.6, 6.5], [0.4, 3.4], [-1.2, 0.6], [-3.4, -2.2]];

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

const DUNES = [[-6, -4, 4.5, 1.1], [5, -5.5, 3.6, 0.9], [-11, 1.5, 3, 0.55], [10.5, 2, 2.6, 0.5]];

/** Altura do terreno (local) em (lx, lz). */
function hAt(lx, lz) {
  const u = uAt(lx, lz);
  let h = -2.8 * S(SHORE, 1.14, u) + 0.55 * S(1.06, 0.9, u); // a praia fica um pouco acima das cristas
  h += BEACH_RISE * S(0.98, 0.72, u);
  h += PLATEAU_RISE * S(0.78, 0.5, u);
  for (const [dx, dz, r, dh] of DUNES) h += dh * Math.exp(-(((lx - dx) ** 2 + (lz - dz) ** 2) / (r * r)));
  h += (fbm(lx * 0.13 + 3, lz * 0.13 - 2) - 0.5) * 1.1 * S(0.92, 0.6, u);
  h -= 0.1 * Math.exp(-((distToPath(lx, lz) / 0.9) ** 2)) * S(0.9, 0.7, u); // a trilha afunda um tiquinho
  return h;
}

const C = (hex) => new THREE.Color(hex);
const COL = {
  wet: C('#7d6c4d'), sand: C('#d9c698'), sand2: C('#c6ad7c'), dry: C('#a9a766'), grass: C('#5c7743'),
  grass2: C('#3f5b36'), dark: C('#2f4a2f'), path: C('#bfa578'), rock: C('#7c7a76'),
};

function terrainColor(lx, lz, h, u, out) {
  const n = fbm(lx * 0.35 + 11, lz * 0.35 + 4);
  const n2 = vnoise(lx * 1.6, lz * 1.6);
  if (h < 0.35) out.copy(COL.wet).lerp(COL.sand2, S(-0.2, 0.35, h) * 0.5);
  else {
    out.copy(COL.sand).lerp(COL.sand2, n * 0.9);
    out.lerp(COL.dry, S(0.9, 1.7, h + (n - 0.5) * 0.8));
    out.lerp(n2 > 0.5 ? COL.grass : COL.grass2, S(1.55, 2.3, h + (n - 0.5) * 0.9));
    out.lerp(COL.dark, S(2.9, 3.6, h + (n2 - 0.5) * 0.6) * 0.8);
  }
  const p = Math.exp(-((distToPath(lx, lz) / 0.8) ** 2)) * S(0.55, 0.85, h);
  if (p > 0.01) out.lerp(COL.path, Math.min(1, p * 0.85));
  // bolsões de pedra solta no platô
  if (h > 1.8 && vnoise(lx * 0.5 + 40, lz * 0.5) > 0.74) out.lerp(COL.rock, 0.45);
  return out;
}

export class FinalIsland {
  constructor({ position = [0, 0] } = {}) {
    this.x = position[0];
    this.z = position[1];
    this.group = new THREE.Group();
    this.group.position.set(this.x, 0, this.z);
    this.group.visible = false;
    this.active = false;

    this._rnd = mulberry32(20261118);
    this._glowMap = glowTexture();
    this._foamMap = foamTexture();
    this._netMap = netTexture();
    this._glow = null;
    this._light = null;
    this._sway = []; // copas das árvores
    this._foam = []; // fitas de espuma
    this._tmp = new THREE.Object3D();

    this._buildLand();
    this._buildFoam();
    this._buildRocks();
    this._buildVegetation();
    this._buildTrees();
    this._buildDriftwood();
    this._buildRowboat();
    this._buildNet();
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

  /** Sorteia um ponto livre do platô/praia alta (fora da trilha, do cais e do barco). */
  _spot({ uMin = 0, uMax = 0.74, hMin = 1.3, avoidPath = true } = {}) {
    for (let i = 0; i < 60; i++) {
      const lx = (this._rnd() * 2 - 1) * AX;
      const lz = (this._rnd() * 2 - 1) * AZ;
      const u = uAt(lx, lz);
      if (u < uMin || u > uMax) continue;
      const h = hAt(lx, lz);
      if (h < hMin) continue;
      if (avoidPath && distToPath(lx, lz) < 1.3) continue;
      if (lx > -1.5 && lx < 5.5 && lz > 5) continue; // chegada do cais
      if (Math.hypot(lx + 5.5, lz - 8) < 3.6) continue; // barco virado
      return [lx, h, lz];
    }
    return null;
  }

  // ---------- construção ----------

  _buildLand() {
    const W = AX * 2 * 1.2;
    const D = AZ * 2 * 1.2;
    const nx = 120;
    const nz = 80;
    const geo = new THREE.PlaneGeometry(W, D, nx, nz);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const h = hAt(lx, lz);
      pos.setY(i, h);
      terrainColor(lx, lz, h, uAt(lx, lz), c);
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
    this._foamMap.repeat.set(3, 1);
    const N = 160;
    for (const [uIn, uOut, y, phase] of [[0.97, 1.12, 0.16, 0], [1.02, 1.22, 0.12, Math.PI]]) {
      const positions = new Float32Array((N + 1) * 2 * 3);
      const uvs = new Float32Array((N + 1) * 2 * 2);
      const index = [];
      for (let i = 0; i <= N; i++) {
        const theta = (i / N) * Math.PI * 2;
        const r = edgeR(theta);
        // um vai-e-vem irregular, para a fita não ficar um anel perfeito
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
      const mat = new THREE.MeshBasicMaterial({
        map: this._foamMap, color: '#f4fbff', transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide,
      });
      const ribbon = new THREE.Mesh(g, mat);
      ribbon.renderOrder = 2;
      ribbon.frustumCulled = false;
      this.group.add(ribbon);
      this._foam.push({ mesh: ribbon, phase });
    }
  }

  /** Pedras irregulares (ícosaedro deformado) com musgo no topo. */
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
    for (let i = 0; i < COUNT.rocks; i++) {
      // metade na praia/ao redor da costa, metade no platô
      const spot = i % 2 ? this._spot({ uMin: 0.55, uMax: 0.9, hMin: 0.4 }) : this._spot({ uMax: 0.6, hMin: 1.8 });
      if (!spot) { o.scale.setScalar(0.0001); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); continue; }
      const s = 0.35 + this._rnd() * this._rnd() * 1.5;
      o.position.set(spot[0], spot[1] + s * 0.25, spot[2]);
      o.rotation.set(this._rnd() * 0.5, this._rnd() * 6.28, this._rnd() * 0.5);
      o.scale.set(s * (1 + this._rnd() * 0.5), s * (0.7 + this._rnd() * 0.3), s);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      col.set('#6f6d6a').lerp(C('#9a968e'), this._rnd());
      if (spot[1] > 1.6 && this._rnd() > 0.45) col.lerp(C('#566b3f'), 0.55); // musgo
      mesh.setColorAt(i, col);
    }
    this.group.add(mesh);
  }

  /** Capim em tufos, arbustos e florzinhas, tudo instanciado. */
  _buildVegetation() {
    const o = this._tmp;
    const col = new THREE.Color();

    // capim: cada tufo é um punhado de lâminas (cones finos) inclinadas pelo vento (para -X)
    const bladeGeo = new THREE.ConeGeometry(0.07, 1, 4, 1);
    bladeGeo.translate(0, 0.5, 0);
    const blades = new THREE.InstancedMesh(bladeGeo, this._std('#ffffff', { roughness: 1 }), COUNT.grass * 8);
    let b = 0;
    for (let t = 0; t < COUNT.grass; t++) {
      const spot = this._spot({ uMax: 0.82, hMin: 1.05 });
      if (!spot) continue;
      const tall = 0.55 + this._rnd() * 0.7;
      const base = C('#5b7a3f').lerp(C('#b3a45f'), this._rnd() * (spot[1] < 1.8 ? 0.8 : 0.4));
      for (let k = 0; k < 8 && b < COUNT.grass * 8; k++, b++) {
        const a = this._rnd() * 6.28;
        const r = this._rnd() * 0.45;
        o.position.set(spot[0] + Math.cos(a) * r, spot[1] - 0.05, spot[2] + Math.sin(a) * r);
        o.rotation.set((this._rnd() - 0.5) * 0.5, 0, 0.25 + this._rnd() * 0.35);
        o.scale.set(1, tall * (0.6 + this._rnd() * 0.7), 1);
        o.updateMatrix();
        blades.setMatrixAt(b, o.matrix);
        col.copy(base).offsetHSL(0, 0, (this._rnd() - 0.5) * 0.08);
        blades.setColorAt(b, col);
      }
    }
    blades.count = b;
    this.group.add(blades);

    // arbustos: bolas amassadas de tons diferentes
    const shrubs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), this._std('#ffffff', { roughness: 1, flatShading: true }), COUNT.shrubs);
    shrubs.castShadow = true;
    for (let i = 0; i < COUNT.shrubs; i++) {
      const spot = this._spot({ uMax: 0.72, hMin: 1.6 });
      if (!spot) { o.scale.setScalar(0.0001); o.updateMatrix(); shrubs.setMatrixAt(i, o.matrix); continue; }
      const r = 0.55 + this._rnd() * 0.9;
      o.position.set(spot[0], spot[1] + r * 0.35, spot[2]);
      o.rotation.set(0, this._rnd() * 6.28, 0);
      o.scale.set(r * 1.2, r * 0.7, r);
      o.updateMatrix();
      shrubs.setMatrixAt(i, o.matrix);
      col.set('#3b5a3f').lerp(C('#6b7d3f'), this._rnd() * 0.7).lerp(C('#2c4a35'), this._rnd() * 0.4);
      shrubs.setColorAt(i, col);
    }
    this.group.add(shrubs);

    // florzinhas (pontinhos de cor no capim: amarelo, branco, lilás)
    const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 5, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' }), COUNT.flowers);
    const palette = ['#f2d36b', '#f4efe0', '#b9a2d8', '#e79a7a'];
    for (let i = 0; i < COUNT.flowers; i++) {
      const spot = this._spot({ uMax: 0.7, hMin: 1.7 });
      if (!spot) { o.scale.setScalar(0.0001); o.updateMatrix(); flowers.setMatrixAt(i, o.matrix); continue; }
      o.position.set(spot[0], spot[1] + 0.25 + this._rnd() * 0.25, spot[2]);
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(0.8 + this._rnd() * 0.7);
      o.updateMatrix();
      flowers.setMatrixAt(i, o.matrix);
      flowers.setColorAt(i, col.set(palette[Math.floor(this._rnd() * palette.length)]));
    }
    this.group.add(flowers);
  }

  /** Árvores baixas e retorcidas pelo vento (tronco curvo e copa achatada que balança). */
  _buildTrees() {
    const trunkMat = this._std('#5b4631');
    const leafMats = [this._std('#44663a', { flatShading: true }), this._std('#55743f', { flatShading: true })];
    const lean = -1; // o vento sopra para -X
    for (const [lx, lz, height] of [[-8.2, -1.6, 3.6], [-3.4, -5.2, 2.9], [7.4, -2.4, 3.3], [-11.4, 3.3, 2.4]]) {
      const baseY = hAt(lx, lz) - 0.1;
      const g = new THREE.Group();
      g.position.set(lx, baseY, lz);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.1 * lean, height * 0.4, 0.15),
        new THREE.Vector3(0.7 * lean, height * 0.8, -0.1),
        new THREE.Vector3(1.4 * lean, height, 0),
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.17, 6), trunkMat);
      trunk.castShadow = true;
      g.add(trunk);
      const crown = new THREE.Group();
      crown.position.copy(curve.getPoint(1));
      for (let i = 0; i < 4; i++) {
        const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), leafMats[i % 2]);
        const a = (i / 4) * 6.28 + 0.6;
        blob.position.set(Math.cos(a) * 0.9 + lean * 0.5, (i % 2) * 0.25, Math.sin(a) * 0.8);
        blob.scale.set(1.5 - i * 0.1, 0.8, 1.2);
        blob.castShadow = true;
        crown.add(blob);
      }
      g.add(crown);
      this.group.add(g);
      this._sway.push({ crown, phase: lx });
    }
  }

  /** Troncos e tábuas trazidos pelo mar, jogados na praia. */
  _buildDriftwood() {
    const mat = this._std('#a79b86', { roughness: 1 });
    for (let i = 0; i < COUNT.logs; i++) {
      const spot = this._spot({ uMin: 0.74, uMax: 0.9, hMin: 0.25, avoidPath: true });
      if (!spot) continue;
      const len = 0.9 + this._rnd() * 1.8;
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, len, 6), mat);
      log.rotation.set(Math.PI / 2 + (this._rnd() - 0.5) * 0.2, 0, this._rnd() * 3.14);
      log.position.set(spot[0], spot[1] + 0.12, spot[2]);
      log.castShadow = true;
      this.group.add(log);
    }
  }

  /** O barco de remo virado do avô: casco com tábuas, quilha, e dois remos na areia. */
  _buildRowboat() {
    const g = new THREE.Group();
    const geo = new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = geo.attributes.position;
    const colors = new Float32Array(p.count * 3);
    const plankA = C('#7a5232');
    const plankB = C('#6a4527');
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const ax = Math.abs(x);
      z *= 1 - 0.7 * ax * ax * ax; // proa e popa afinam
      y += 0.18 * x * x; // as pontas sobem (curva do casco)
      p.setXYZ(i, x, y, z);
      // tábuas: faixas por altura do vértice (linhas de costura)
      const band = Math.floor(Math.acos(Math.min(1, Math.max(-1, p.getY(i) / 1.3))) * 9);
      c.copy(band % 2 ? plankA : plankB).offsetHSL(0, 0, (hash2(band, 3) - 0.5) * 0.04);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const hull = new THREE.Mesh(geo, this._std('#ffffff', { vertexColors: true }));
    hull.scale.set(2.4, 0.78, 0.95);
    hull.castShadow = true;
    g.add(hull);
    // quilha (a barriga do barco virado)
    const keel = this._box(4.4, 0.1, 0.12, this._std('#4a301b'), 0, 0.78, 0, g);
    keel.rotation.z = 0;
    // fiada de tinta gasta, azul desbotado, no costado
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 4, 40, Math.PI), this._std('#41667a'));
    stripe.scale.set(2.35, 0.55, 0.92);
    stripe.rotation.set(0, 0, 0);
    stripe.position.y = 0.1;
    stripe.rotation.x = Math.PI / 2;
    g.add(stripe);

    const lx = -5.5, lz = 8;
    g.position.set(lx, hAt(lx, lz) - 0.02, lz);
    g.rotation.set(0.04, 0.35, -0.03);
    this.group.add(g);

    // remos na areia
    const oarMat = this._std('#a58660');
    for (const [ox, oz, ry] of [[-3.3, 6.2, 0.9], [-3.8, 6.9, 1.05]]) {
      const oar = new THREE.Group();
      oar.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.3, 6).rotateZ(Math.PI / 2), oarMat));
      const blade = this._box(0.55, 0.05, 0.22, oarMat, 1.35, 0, 0, oar);
      blade.castShadow = true;
      oar.position.set(ox, hAt(ox, oz) + 0.08, oz);
      oar.rotation.y = ry;
      this.group.add(oar);
    }
  }

  /** Rede de pesca secando entre dois postes. */
  _buildNet() {
    const post = this._std('#6b5237');
    const ax = -9.5, bx = -9.5;
    const az0 = 5.6, az1 = 8.6;
    for (const z of [az0, az1]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 2.3, 6), post);
      m.position.set(ax, hAt(ax, z) + 1.0, z);
      m.castShadow = true;
      this.group.add(m);
    }
    if (!this._netMap) return;
    this._netMap.wrapS = this._netMap.wrapT = THREE.RepeatWrapping;
    const w = az1 - az0;
    const geo = new THREE.PlaneGeometry(w, 1.3, 14, 5);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = (p.getX(i) / w) + 0.5; // 0..1 ao longo da corda
      p.setZ(i, Math.sin(t * Math.PI * 3) * 0.05); // ondinhas na rede
      p.setY(i, p.getY(i) - Math.sin(t * Math.PI) * 0.22 * (1 - (p.getY(i) + 0.65) / 1.3)); // barriga que cai no meio
    }
    geo.computeVertexNormals();
    const net = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this._netMap, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, color: '#b9a27a' }));
    net.rotation.y = Math.PI / 2;
    net.position.set(ax, hAt(ax, (az0 + az1) / 2) + 1.85, (az0 + az1) / 2);
    this.group.add(net);
  }

  _buildDock() {
    const len = DOCK.z1 - DOCK.z0;
    const cz = (DOCK.z0 + DOCK.z1) / 2;
    const halfW = DOCK.w / 2;

    // tábuas: uma a uma, com tom, folga e altura levemente diferentes
    const plankGeo = new THREE.BoxGeometry(DOCK.w, 0.1, 0.34);
    const nPlanks = Math.floor(len / 0.4);
    const planks = new THREE.InstancedMesh(plankGeo, this._std('#ffffff', { roughness: 1 }), nPlanks);
    planks.castShadow = true;
    planks.receiveShadow = true;
    const o = this._tmp;
    const col = new THREE.Color();
    for (let i = 0; i < nPlanks; i++) {
      o.position.set(DOCK.x + (hash2(i, 1) - 0.5) * 0.04, DOCK.y + (hash2(i, 2) - 0.5) * 0.025, DOCK.z0 + 0.2 + i * 0.4);
      o.rotation.set(0, (hash2(i, 3) - 0.5) * 0.02, 0);
      o.scale.set(1, 1, 1);
      o.updateMatrix();
      planks.setMatrixAt(i, o.matrix);
      col.set('#b99a6c').lerp(C('#8f764f'), hash2(i, 4) * 0.7).offsetHSL(0, 0, (hash2(i, 5) - 0.5) * 0.04);
      planks.setColorAt(i, col);
    }
    this.group.add(planks);

    // vigas longitudinais por baixo
    const beamMat = this._std('#6d5436');
    for (const dx of [-1, 1]) this._box(0.16, 0.2, len, beamMat, DOCK.x + dx * (halfW - 0.12), DOCK.y - 0.16, cz);

    // estacas (pares) que descem até o fundo
    const postMat = this._std('#4f3b27');
    const stakeZ = [];
    for (let z = DOCK.z0 + 0.6; z < DOCK.z1; z += 2.2) stakeZ.push(z);
    stakeZ.push(DOCK.z1 - 0.2);
    for (const z of stakeZ) {
      for (const dx of [-1, 1]) {
        const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 3.6, 7), postMat);
        pile.position.set(DOCK.x + dx * (halfW - 0.12), DOCK.y - 1.6, z);
        pile.castShadow = true;
        this.group.add(pile);
      }
    }

    // cordas de corrimão entre as 3 últimas estacas de um dos lados
    const ropeMat = this._std('#cdb98b', { roughness: 1 });
    const railZ = stakeZ.slice(-4);
    for (const dx of [-1]) {
      for (const z of railZ) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 5), postMat);
        rail.position.set(DOCK.x + dx * (halfW - 0.12), DOCK.y + 0.4, z);
        this.group.add(rail);
      }
      for (let i = 0; i < railZ.length - 1; i++) {
        const a = new THREE.Vector3(DOCK.x + dx * (halfW - 0.12), DOCK.y + 0.72, railZ[i]);
        const b = new THREE.Vector3(DOCK.x + dx * (halfW - 0.12), DOCK.y + 0.72, railZ[i + 1]);
        const mid = a.clone().lerp(b, 0.5);
        mid.y -= 0.14; // a corda cai no meio
        const curve = new THREE.QuadraticBezierCurve3(a, mid.clone().setY(mid.y - 0.06), b);
        this.group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.025, 4), ropeMat));
      }
    }

    // barril e caixotes no começo do cais
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.8, 10), this._std('#7a4f2c'));
    barrel.position.set(DOCK.x + 0.5, DOCK.y + 0.45, DOCK.z0 + 1.1);
    barrel.castShadow = true;
    this.group.add(barrel);
    for (const dy of [-0.22, 0.22]) {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.02, 4, 12), this._std('#3b3b3e'));
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(DOCK.x + 0.5, DOCK.y + 0.45 + dy, DOCK.z0 + 1.1);
      this.group.add(hoop);
    }
    const crateMat = this._std('#9a7a4c');
    this._box(0.6, 0.5, 0.6, crateMat, DOCK.x - 0.45, DOCK.y + 0.3, DOCK.z0 + 1.7).rotation.y = 0.3;
    this._box(0.45, 0.4, 0.45, crateMat, DOCK.x - 0.4, DOCK.y + 0.75, DOCK.z0 + 1.72).rotation.y = -0.2;

    // a lamparina na ponta do cais: poste, braço, gaiola, chama e brilho que respira
    const lampX = DOCK.x + halfW - 0.2;
    const lampZ = DOCK.z1 - 0.4;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.7, 6), this._std('#4a3626'));
    pole.position.set(lampX, DOCK.y + 1.35, lampZ);
    pole.castShadow = true;
    this.group.add(pole);
    const arm = this._box(0.5, 0.06, 0.06, this._std('#4a3626'), lampX - 0.22, DOCK.y + 2.62, lampZ);
    const lampPos = new THREE.Vector3(lampX - 0.44, DOCK.y + 2.35, lampZ);
    const chain = this._box(0.02, 0.3, 0.02, this._std('#2b2b2b'), lampPos.x, DOCK.y + 2.5, lampZ);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe2a0' }));
    flame.position.copy(lampPos);
    this.group.add(flame);
    const cageMat = this._std('#2a2a2e');
    for (const [cx, cz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 4), cageMat);
      bar.position.set(lampPos.x + cx * 0.13, lampPos.y, lampPos.z + cz * 0.13);
      this.group.add(bar);
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 8), cageMat);
    cap.position.set(lampPos.x, lampPos.y + 0.27, lampPos.z);
    this.group.add(cap);

    if (this._glowMap) {
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this._glowMap, color: '#ffd990', transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      glow.scale.setScalar(4.2);
      glow.position.copy(lampPos);
      this.group.add(glow);
      this._glow = glow;
    }
    const light = new THREE.PointLight('#ffd990', 0.8, 30, 1.6);
    light.position.copy(lampPos);
    this.group.add(light);
    this._light = light;
    void arm; void chain;
  }

  // ---------- API ----------

  /** Mostra/esconde a ilha (some até a história liberar). */
  setActive(active) {
    this.active = active;
    this.group.visible = active;
  }

  /** Sólidos em coordenadas do mundo, no formato do BoatCollider. */
  getObstacles() {
    const half = DOCK.w / 2 + 0.2;
    return {
      boxes: [
        {
          minX: this.x + DOCK.x - half,
          maxX: this.x + DOCK.x + half,
          minZ: this.z + DOCK.z0,
          maxZ: this.z + DOCK.z1,
        },
      ],
      circles: [],
      ellipses: [{ x: this.x, z: this.z, rx: AX, rz: AZ, fall: 2.5 }],
    };
  }

  addTo(scene) {
    scene.add(this.group);
  }

  update(elapsed) {
    if (!this.active) return;
    const breath = Math.sin(elapsed * 1.3);
    if (this._glow) this._glow.material.opacity = 0.4 + 0.06 * breath;
    if (this._light) this._light.intensity = 0.8 + 0.12 * breath;
    for (const t of this._sway) {
      t.crown.rotation.z = Math.sin(elapsed * 0.7 + t.phase) * 0.035;
      t.crown.rotation.x = Math.sin(elapsed * 0.53 + t.phase * 2) * 0.025;
    }
    for (const f of this._foam) {
      const k = 0.5 + 0.5 * Math.sin(elapsed * 0.9 + f.phase);
      f.mesh.material.opacity = 0.25 + 0.4 * k;
      f.mesh.scale.set(1 + 0.018 * k, 1, 1 + 0.018 * k);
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
    this._netMap?.dispose();
    this.group.removeFromParent();
  }
}

export default FinalIsland;