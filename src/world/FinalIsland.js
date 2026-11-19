// src/world/FinalIsland.js
import * as THREE from 'three';

/**
 * FinalIsland
 * A Ilha Final, onde o avô espera: uma ilha oval baixa e silenciosa, de areia clara e capim escuro,
 * com arbustos baixos, algumas pedras, um barco de remo virado na praia e um cais curto de tábuas claras
 * virado para o sul (+Z, o lado de onde o barco chega, vindo do porto). Não tem torre: só uma lamparina
 * pequena na ponta do cais, que respira de leve. Ninguém mora aqui (até o avô aparecer).
 *
 * É desenhada em torno do centro `position` (o mesmo ponto do aro 'ilha-final' em data/story.js) e só
 * aparece depois de setActive(true).
 *
 * Os sólidos (a terra oval e o cais) saem de getObstacles(), no formato do BoatCollider.
 * ATENÇÃO: o Ocean só calma as ondas em volta de DUAS ilhas (a do porto e a Lanterna). Aqui as ondas
 * continuam normais; por isso a praia é mais alta (BEACH_TOP) que a da Lanterna. Se as cristas ainda
 * cobrirem a areia, suba BEACH_TOP/LAND_TOP (ou peça um `island3` para o Ocean.js).
 *
 * Uso:
 *   const finalIsland = new FinalIsland({ position: [x, z] });
 *   finalIsland.addTo(scene);
 *   finalIsland.setActive(true);          // quando a história liberar a ilha
 *   finalIsland.update(elapsed);          // no loop (a lamparina respira)
 *   collider.addObstacles(finalIsland.getObstacles());
 *   finalIsland.dispose();
 */

/** Semieixos da terra (sem a praia), em unidades do mundo. */
export const FINAL_SIZE = { rx: 16, rz: 10 };
const SAND_K = 1.15; // a praia é a elipse da ilha x 1,15
const PLATEAU_K = 0.9; // o platô (arbustos, pedras)
const BEACH_TOP = 1.3; // praia (mais alta que a da Lanterna: aqui as ondas não são calmadas)
const LAND_TOP = 2.7; // topo do platô

// cais (coordenadas locais: o centro da ilha é a origem); aponta para +Z
const DOCK = { x: 2, z0: 11.2, z1: 18.5, w: 1.8, y: 1.6 };

function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null; // sem canvas (testes em Node): o brilho fica sem textura
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.35)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export class FinalIsland {
  constructor({ position = [0, 0] } = {}) {
    this.x = position[0];
    this.z = position[1];
    this.group = new THREE.Group();
    this.group.position.set(this.x, 0, this.z);
    this.group.visible = false;
    this.active = false;

    this._glowMap = glowTexture();
    this._glow = null;
    this._light = null;

    this._buildLand();
    this._buildScrub();
    this._buildRowboat();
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

  // ---------- construção ----------

  _buildLand() {
    const { rx, rz } = FINAL_SIZE;

    const beach = new THREE.Mesh(
      new THREE.CylinderGeometry(SAND_K, SAND_K + 0.1, 6, 64),
      this._std('#cdb78a', { roughness: 1 })
    );
    beach.scale.set(rx, 1, rz);
    beach.position.set(0, BEACH_TOP - 3, 0);
    beach.receiveShadow = true;
    this.group.add(beach);

    const land = new THREE.Mesh(
      new THREE.CylinderGeometry(PLATEAU_K, PLATEAU_K + 0.1, 8, 64),
      this._std('#4a5a40', { roughness: 1 })
    );
    land.scale.set(rx, 1, rz);
    land.position.set(0, LAND_TOP - 4, 0);
    land.receiveShadow = true;
    this.group.add(land);

    // duas dunas baixas ao fundo (lado norte, longe do cais)
    const duneMat = this._std('#566a4a', { roughness: 1 });
    for (const [dx, dz, r] of [[-6, -4, 4.5], [5, -5.5, 3.4]]) {
      const dune = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), duneMat);
      dune.scale.y = 0.4;
      dune.position.set(dx, LAND_TOP - 0.4, dz);
      this.group.add(dune);
    }
  }

  /** Arbustos baixos e pedras espalhados pelo platô. */
  _buildScrub() {
    const shrubMat = this._std('#3b5a3f', { roughness: 1 });
    for (const [sx, sz, r] of [[-9, 1, 1.5], [-4, -1.5, 1.1], [3, -2.5, 1.3], [8, 1.5, 1.6], [6, 4.5, 0.9], [-7, 4, 1.0]]) {
      const shrub = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), shrubMat);
      shrub.scale.y = 0.7;
      shrub.position.set(sx, LAND_TOP + r * 0.3, sz);
      shrub.castShadow = true;
      this.group.add(shrub);
    }
    const rockMat = this._std('#6a6a70', { roughness: 1 });
    for (const [rx, rz, r] of [[-12, 4.5, 0.9], [11, -2, 1.1], [1, 6.5, 0.6]]) {
      const rock = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), rockMat);
      rock.scale.set(1.2, 0.7, 1);
      rock.position.set(rx, BEACH_TOP + r * 0.2, rz);
      rock.castShadow = true;
      this.group.add(rock);
    }
  }

  /** Um barco de remo virado na praia (o do avô). */
  _buildRowboat() {
    const hull = new THREE.Mesh(
      new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      this._std('#7a5232')
    );
    hull.scale.set(2.2, 0.8, 0.95);
    hull.position.set(-5.5, BEACH_TOP + 0.05, 8);
    hull.rotation.y = 0.35;
    hull.castShadow = true;
    this.group.add(hull);
  }

  _buildDock() {
    const wood = this._std('#b99a6c');
    const len = DOCK.z1 - DOCK.z0;
    const cz = (DOCK.z0 + DOCK.z1) / 2;
    this._box(DOCK.w, 0.18, len, wood, DOCK.x, DOCK.y, cz);
    for (const dx of [-1, 1]) this._box(0.14, 0.2, len, this._std('#8a6f4a'), DOCK.x + dx * (DOCK.w / 2 - 0.1), DOCK.y - 0.2, cz);
    // pilares do cais
    for (const z of [DOCK.z0 + 0.3, cz, DOCK.z1 - 0.3]) {
      for (const dx of [-1, 1]) {
        const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 2.8, 8), this._std('#5a4630'));
        pile.position.set(DOCK.x + dx * (DOCK.w / 2 - 0.1), DOCK.y - 1.3, z);
        pile.castShadow = true;
        this.group.add(pile);
      }
    }

    // a lamparina na ponta do cais: uma haste, um vidro aceso e um brilho que respira
    const lampX = DOCK.x + DOCK.w / 2 - 0.2;
    const lampZ = DOCK.z1 - 0.4;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.6, 6), this._std('#4a3626'));
    pole.position.set(lampX, DOCK.y + 1.3, lampZ);
    this.group.add(pole);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe2a0' }));
    lamp.position.set(lampX, DOCK.y + 2.7, lampZ);
    this.group.add(lamp);

    if (this._glowMap) {
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this._glowMap, color: '#ffd990', transparent: true, opacity: 0.45,
          depthWrite: false, blending: THREE.AdditiveBlending,
        })
      );
      glow.scale.setScalar(4);
      glow.position.copy(lamp.position);
      this.group.add(glow);
      this._glow = glow;
    }

    const light = new THREE.PointLight('#ffd990', 0.8, 30, 1.6);
    light.position.copy(lamp.position);
    this.group.add(light);
    this._light = light;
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
      ellipses: [{ x: this.x, z: this.z, rx: FINAL_SIZE.rx * SAND_K, rz: FINAL_SIZE.rz * SAND_K, fall: 2.5 }],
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
  }

  dispose() {
    this.group.traverse((child) => {
      child.geometry?.dispose();
      const materials = Array.isArray(child.material) ? child.material : child.material ? [child.material] : [];
      for (const material of materials) material.dispose();
    });
    this._glowMap?.dispose();
    this.group.removeFromParent();
  }
}

export default FinalIsland;