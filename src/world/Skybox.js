// src/world/Skybox.js
import * as THREE from 'three';

/**
 * Skybox
 * Cúpula de céu com gradiente (horizonte → topo) e um disco de sol.
 * A cor do horizonte é a mesma do fog da cena (0x87ceeb), então o mar
 * "emenda" no céu sem linha visível. A cúpula acompanha a câmera, o que
 * dá sensação de céu infinito.
 *
 * Uso:
 *   const skybox = new Skybox();
 *   skybox.addTo(scene);
 *
 *   // no loop de render, depois de mover a câmera:
 *   skybox.update(camera.position);
 *
 *   // névoa (world/SeaFog.js): o horizonte vira a cor da névoa e o céu baixo é lavado por ela
 *   skybox.setFog(new THREE.Color(0xaebcc6), 0.6);   // 0 = céu de sempre, 1 = névoa cheia
 */
export class Skybox {
  constructor({
    topColor = 0x3a86c8,
    horizonColor = 0x87ceeb,
    // mesma direção do sunLight do SceneManager (position 50, 80, 30)
    sunDirection = new THREE.Vector3(50, 80, 30),
    radius = 900, // precisa ser menor que o "far" da câmera (2000)
  } = {}) {
    this._horizonBase = new THREE.Color(horizonColor); // o horizonte de sempre; a névoa se mistura a ele
    this.material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(topColor) },
        uHorizonColor: { value: new THREE.Color(horizonColor) },
        uSunDirection: { value: sunDirection.clone().normalize() },
        uFogColor: { value: new THREE.Color(horizonColor) },
        uFogAmount: { value: 0 }, // 0 = sem névoa (o céu fica idêntico ao de antes)
      },
      vertexShader: /* glsl */ `
        varying vec3 vDirection;
        void main() {
          vDirection = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDirection;
        uniform vec3 uFogColor;
        uniform float uFogAmount;
        varying vec3 vDirection;

        void main() {
          vec3 dir = normalize(vDirection);
          float height = clamp(dir.y, 0.0, 1.0);

          vec3 color = mix(uHorizonColor, uTopColor, pow(height, 0.6));

          // névoa: lava a faixa baixa do céu (e um pouco do céu todo) com a cor dela; sem névoa nada muda
          float wash = uFogAmount * (1.0 - smoothstep(0.0, 0.2 + 0.5 * uFogAmount, height));
          color = mix(color, uFogColor, clamp(wash + 0.22 * uFogAmount, 0.0, 1.0));

          float sun = pow(max(dot(dir, uSunDirection), 0.0), 256.0) * (1.0 - 0.85 * uFogAmount);
          color += vec3(1.0, 0.95, 0.8) * sun;

          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });

    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 16), this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1;
  }

  /** Mantém a cúpula centrada na câmera. */
  update(cameraPosition) {
    this.mesh.position.copy(cameraPosition);
  }

  /**
   * Névoa: `color` é a cor da névoa cheia e `amount` (0..1) quanto dela há. O horizonte vai da cor de sempre até a da
   * névoa (para emendar com o mar, que some na cor do fog da cena), a faixa baixa do céu é lavada por ela e o sol
   * esmaece. amount = 0 devolve exatamente o céu original.
   */
  setFog(color, amount) {
    const a = THREE.MathUtils.clamp(amount, 0, 1);
    const u = this.material.uniforms;
    u.uFogColor.value.copy(color);
    u.uFogAmount.value = a;
    u.uHorizonColor.value.copy(this._horizonBase).lerp(color, a);
  }

  addTo(scene) {
    scene.add(this.mesh);
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}

export default Skybox;