// src/entities/FishBox.js
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * FishBox
 * A caixa de peixes do barco: uma caixa de tábuas com alças de corda, onde cada peixe pescado
 * cai (com um quique e uns sacolejos), fica deitado e vai balançando junto com o barco: quando o
 * barco inclina, os peixes escorregam para o lado baixo (com um pouco de atraso, como numa mola)
 * e mexem de leve o tempo todo.
 *
 * Desempenho: a caixa é UMA malha (tábuas, cantoneiras e alças fundidas) e todos os peixes são
 * UM `InstancedMesh` (uma chamada de desenho para todos, cor por instância). Nenhum objeto novo
 * é criado por quadro. Cabem `capacity` peixes visíveis (padrão 18); passando disso os mais
 * antigos saem da vista (o `total` continua contando).
 *
 * Lugar: na PROA, entre o mastro e a lanterna. A câmera de seguimento olha o barco de trás e de cima, então
 * qualquer coisa no fundo da popa some atrás do casco, e o meio do barco é onde fica o marinheiro. A parede
 * do lado da popa (+Z) é baixa para os peixes aparecerem para a câmera.
 * Eixos (locais ao barco): a caixa tem o lado comprido em X; o centro da base fica em `position`.
 * roll > 0 = boreste (+X) sobe → os peixes escorregam para bombordo (-X); pitch > 0 = proa (-Z) sobe
 * → escorregam para a popa (+Z). São os mesmos sinais do Player.
 *
 * Uso:
 *   const box = new FishBox({ position: [0, 0.4, -1.85] }); // na proa: a câmera olha de trás e a popa do casco esconderia a caixa
 *   boat.add(box.group);
 *   box.addFish({ rarity: 'rare', kg: 3.2 });           // ao pescar (raridade: ver RARITY_TINT)
 *   box.setFish([{ rarity: 'common', kg: 1 }, ...]);     // ao carregar o save (sem animação de queda)
 *   box.update(delta, { roll, pitch });                  // todo quadro (o Player já faz isso)
 *   box.count; box.total;                                // visíveis / total pescado
 *   box.dispose();
 *
 * Ajustes a olho: `capacity`, `INNER`, `SLOSH`, `RARITY_TINT` e o tamanho dos peixes (`LENGTH`).
 */

/** Cor de cada raridade (aceita os nomes em português e em inglês). */
export const RARITY_TINT = {
  common: '#9fb4c2', comum: '#9fb4c2', // prata azulado
  uncommon: '#7fb98f', incomum: '#7fb98f', // verde-água
  rare: '#e2b85a', raro: '#e2b85a', // dourado
  legendary: '#b48cf0', lendario: '#b48cf0', 'lendário': '#b48cf0', // violeta
};

/** Área interna útil da caixa (metade da largura em X e em Z) e altura do fundo (antes da escala do grupo). */
const INNER = { hx: 0.34, hz: 0.2, floor: 0.06 };
/** Quanto os peixes escorregam por radiano de inclinação do barco, e a rigidez/amortecimento da mola. */
const SLOSH = { perRad: 0.9, stiffness: 38, damping: 5.5 };
/** Comprimento (m) de um peixe de 0,5 kg e de 10 kg: o tamanho cresce com o peso. */
const LENGTH = { min: 0.2, max: 0.42, kgSmall: 0.5, kgBig: 10 };
const COLS = 3;
const ROWS = 2;
const FISH_UNIT_LENGTH = 0.92; // comprimento do modelo de peixe (focinho a cauda), antes da escala

// ---------- geometria (fundida; só no carregamento) ----------

function paint(geometry, color) {
  const c = new THREE.Color(color);
  const n = geometry.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geometry;
}

/** Caixa de tábuas: base, 3 tábuas por lado, cantoneiras, alças de corda e o fundo molhado. */
function createBoxGeometry() {
  const parts = [];
  const add = (w, h, d, x, y, z, color) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    parts.push(paint(g, color));
  };
  // tábuas pintadas de azul desbotado (destacam do convés marrom); as marcas de uso variam o tom
  const woods = ['#5f98a4', '#548c98', '#6aa2ad', '#4b8390'];
  add(0.84, 0.04, 0.56, 0, 0.02, 0, '#5a3f26'); // base
  add(0.74, 0.006, 0.48, 0, 0.043, 0, '#2a3a44'); // fundo molhado
  for (let k = 0; k < 3; k++) {
    const y = 0.1 + k * 0.115;
    add(0.84, 0.095, 0.035, 0, y, -0.2625, woods[k % 4]); // parede do lado da proa: alta (3 tábuas)
    if (k === 0) add(0.84, 0.095, 0.035, 0, y, 0.2625, woods[1]); // parede do lado da popa (a câmera olha daqui): baixa, só 1 tábua, os peixes ficam à vista
    if (k < 2) for (const sx of [-1, 1]) add(0.035, 0.095, 0.49, sx * 0.4025, y, 0, woods[(k + 2 + (sx > 0 ? 1 : 0)) % 4]); // laterais: 2 tábuas
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(0.055, 0.4, 0.055, sx * 0.4, 0.2, sz * 0.26, '#2f4c55'); // cantoneiras
  for (const sx of [-1, 1]) {
    const handle = new THREE.TorusGeometry(0.085, 0.013, 5, 10, Math.PI);
    handle.rotateY(Math.PI / 2); // o arco fica no plano YZ, saindo para cima
    handle.translate(sx * 0.43, 0.3, 0);
    parts.push(paint(handle, '#e0c27a'));
  }
  return mergeGeometries(parts);
}

/** Um peixe (comprimento no eixo X, focinho em +X): corpo, cauda, nadadeiras e olhos, cor de vértice (costas escuras, barriga clara). */
function createFishGeometry() {
  const parts = [];
  const body = new THREE.SphereGeometry(1, 12, 8);
  body.scale(0.34, 0.12, 0.075);
  // costas mais escuras, barriga clara (pela normal)
  const n = body.attributes.normal;
  const bc = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) {
    const v = 0.78 + 0.22 * (0.5 - n.getY(i) * 0.5) * 1.6; // 0.78 (costas) .. ~1.0 (barriga)
    bc[i * 3] = bc[i * 3 + 1] = bc[i * 3 + 2] = Math.min(1, v);
  }
  body.setAttribute('color', new THREE.BufferAttribute(bc, 3));
  parts.push(body);

  const tail = new THREE.ConeGeometry(0.115, 0.26, 4);
  tail.rotateZ(-Math.PI / 2); // o cone aponta para +Y; girado, a ponta (estreita) vai para o corpo (+X) e a base larga para trás
  tail.scale(1, 1, 0.22);
  tail.translate(-0.42, 0, 0);
  parts.push(paint(tail, '#c9c9c9'));

  const dorsal = new THREE.ConeGeometry(0.06, 0.12, 3);
  dorsal.scale(1.4, 1, 0.2);
  dorsal.rotateZ(-0.35);
  dorsal.translate(-0.02, 0.14, 0);
  parts.push(paint(dorsal, '#bdbdbd'));

  const fin = new THREE.ConeGeometry(0.035, 0.1, 3);
  fin.scale(1, 1, 0.25);
  fin.rotateZ(Math.PI / 2 + 0.6);
  fin.translate(0.12, -0.07, 0.075);
  parts.push(paint(fin, '#c4c4c4'));
  const fin2 = fin.clone();
  fin2.translate(0, 0, -0.15);
  parts.push(fin2);

  for (const sz of [-1, 1]) {
    const eye = new THREE.SphereGeometry(0.028, 6, 5);
    eye.translate(0.24, 0.03, sz * 0.062);
    parts.push(paint(eye, '#0a0a0a'));
  }
  return mergeGeometries(parts);
}

const clamp = THREE.MathUtils.clamp;

export class FishBox {
  constructor({ position = [0, 0.4, -1.85], yaw = 0.06, scale = 1.2, capacity = 18 } = {}) {
    this.capacity = capacity;
    this.total = 0; // todos os peixes já postos na caixa (inclusive os que saíram da vista)
    this.group = new THREE.Group();
    this.group.position.set(position[0], position[1], position[2]);
    this.group.rotation.y = yaw;
    this.group.scale.setScalar(scale); // 1,2 = maior que o desenho base e ainda cabe na proa (meia-largura 0,50 contra 0,57 do casco no fundo)

    this._boxGeo = createBoxGeometry();
    this._boxMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, emissive: '#16323a', emissiveIntensity: 0.55 }); // brilho leve: não some na sombra
    const box = new THREE.Mesh(this._boxGeo, this._boxMat);
    box.castShadow = true;
    box.receiveShadow = true;
    this.group.add(box);

    this._fishGeo = createFishGeometry();
    this._fishMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.08, emissive: '#222a30', emissiveIntensity: 0.6 });
    this._mesh = new THREE.InstancedMesh(this._fishGeo, this._fishMat, capacity);
    this._mesh.castShadow = true;
    this._mesh.count = 0;
    this._mesh.frustumCulled = false; // as instâncias mudam de lugar; a caixa é pequena
    this.group.add(this._mesh);

    this._fish = []; // estado de cada peixe visível (o mais antigo primeiro)
    this._slosh = { x: 0, z: 0, vx: 0, vz: 0 };
    this._time = 0;
    this._o = new THREE.Object3D();
    this._o.rotation.order = 'YXZ';
    this._color = new THREE.Color();
    this._slotSeed = 1;
  }

  get count() {
    return this._fish.length;
  }

  /** Raridade desconhecida vira comum. */
  static tint(rarity) {
    return RARITY_TINT[String(rarity ?? 'common').toLowerCase()] ?? RARITY_TINT.common;
  }

  /** Põe um peixe na caixa: ele cai de cima, quica e fica deitado. `instant: true` = já assentado (carregar save). */
  addFish({ rarity = 'common', kg = 1 } = {}, { instant = false } = {}) {
    // lugar na pilha: grade 3x2 por camada, camadas alternando o deslocamento
    const idx = this.total;
    const slot = idx % (COLS * ROWS);
    const layer = Math.floor(idx / (COLS * ROWS)) % 3;
    const rnd = this._rand();
    const col = slot % COLS;
    const row = Math.floor(slot / COLS);
    const baseX = (col - 1) * 0.2 + (layer % 2 ? 0.05 : -0.05) + (rnd() - 0.5) * 0.06;
    const baseZ = (row - 0.5) * 0.2 + (rnd() - 0.5) * 0.05;
    const length = THREE.MathUtils.lerp(LENGTH.min, LENGTH.max, clamp((kg - LENGTH.kgSmall) / (LENGTH.kgBig - LENGTH.kgSmall), 0, 1));
    const fish = {
      baseX, baseZ,
      restY: INNER.floor + 0.045 + layer * 0.048 + rnd() * 0.01,
      scale: length / FISH_UNIT_LENGTH,
      yaw: (rnd() - 0.5) * 1.6 + (col === 1 ? 0 : (col - 1) * 0.3),
      lie: Math.PI / 2 + (rnd() - 0.5) * 0.5, // deitado de lado (com variação)
      tilt: (rnd() - 0.5) * 0.22,
      loose: 0.7 + rnd() * 0.6, // quanto escorrega
      phase: rnd() * 6.28,
      age: instant ? 10 : 0, // segundos desde que caiu
      color: new THREE.Color(FishBox.tint(rarity)),
    };
    this.total++;
    this._fish.push(fish);
    if (this._fish.length > this.capacity) this._fish.shift(); // o mais antigo sai da vista
    this._mesh.count = this._fish.length;
    this._writeColors();
    this._write(0);
    return fish;
  }

  /** Substitui o conteúdo (ex.: ao carregar o save): [{ rarity, kg }, ...], sem animação de queda. */
  setFish(list = []) {
    this.clear();
    for (const f of list) this.addFish(f, { instant: true });
  }

  clear() {
    this._fish.length = 0;
    this.total = 0;
    this._mesh.count = 0;
  }

  /** Gerador determinístico por peixe (cada peixe nasce sempre igual para o mesmo número de ordem). */
  _rand() {
    let a = (this.total * 2654435761 + 12345) >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  _writeColors() {
    for (let i = 0; i < this._fish.length; i++) this._mesh.setColorAt(i, this._fish[i].color);
    if (this._mesh.instanceColor) this._mesh.instanceColor.needsUpdate = true;
  }

  /** Chame a cada quadro: delta (s) e a inclinação atual do barco ({ roll, pitch } em radianos). */
  update(delta, { roll = 0, pitch = 0 } = {}) {
    if (this._fish.length === 0) return;
    const dt = Math.min(delta, 0.05); // um quadro lento não explode a mola
    this._time += dt;

    // mola amortecida: os peixes ficam um pouco atrás do barco ao inclinar
    const s = this._slosh;
    const tx = -roll * SLOSH.perRad;
    const tz = pitch * SLOSH.perRad;
    s.vx += ((tx - s.x) * SLOSH.stiffness - s.vx * SLOSH.damping) * dt;
    s.vz += ((tz - s.z) * SLOSH.stiffness - s.vz * SLOSH.damping) * dt;
    s.x += s.vx * dt;
    s.z += s.vz * dt;

    this._write(dt, roll);
  }

  _write(dt, roll = 0) {
    const o = this._o;
    const s = this._slosh;
    const t = this._time;
    for (let i = 0; i < this._fish.length; i++) {
      const f = this._fish[i];
      f.age += dt;

      // queda com um quique (só nos primeiros ~0,9 s): cai de ~0,7 m em 0,34 s e quica amortecendo
      let lift = 0;
      let thrash = 0;
      if (f.age < 0.9) {
        const a = f.age;
        if (a < 0.34) lift = 0.7 * (1 - (a / 0.34) ** 2);
        else {
          const b = a - 0.34;
          lift = 0.09 * Math.abs(Math.sin(b * 10)) * Math.exp(-b * 4.5);
        }
        thrash = Math.sin(a * 22) * 0.5 * (1 - a / 0.9);
      }
      // se debatendo um tempo e depois só balançando devagar
      const flop = Math.exp(-f.age * 0.7) * Math.sin(f.age * 13 + f.phase) * 0.25;

      const x = clamp(f.baseX + s.x * f.loose + Math.sin(t * 1.3 + f.phase) * 0.006, -INNER.hx, INNER.hx);
      const z = clamp(f.baseZ + s.z * f.loose + Math.cos(t * 1.1 + f.phase) * 0.005, -INNER.hz, INNER.hz);
      const sway = Math.sin(t * 1.7 + f.phase) * 0.05 + roll * 0.4;

      o.position.set(x, f.restY + lift, z);
      o.rotation.set(f.lie + sway * 0.3, f.yaw + flop + thrash * 0.4 + s.x * 0.5, f.tilt + sway * 0.5 + s.z * 0.3);
      o.scale.setScalar(f.scale);
      o.updateMatrix();
      this._mesh.setMatrixAt(i, o.matrix);
    }
    this._mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    this._boxGeo.dispose();
    this._boxMat.dispose();
    this._fishGeo.dispose();
    this._fishMat.dispose();
    this._mesh.dispose();
    this.group.removeFromParent();
  }
}

export default FishBox;