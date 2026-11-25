// src/config/constants.js

/**
 * constants
 * Valores que mais de um arquivo precisa conhecer, num lugar só. Só entram aqui números que NÃO são
 * ajuste fino de um único arquivo (os ajustes finos de cada ilha, do áudio, da espuma etc. continuam
 * no topo dos próprios arquivos, onde o Matheus os ajusta a olho). Dados da história ficam em data/story.js.
 *
 * Convenções do mundo: a água fica em y = 0; o barco tem a proa em -Z, a popa em +Z e boreste (direita) em +X.
 *
 * Uso:
 *   import { WATER_LEVEL, BOAT, SKY, OCEAN_COLORS, SUN_DIRECTION } from '../config/constants.js';
 *   new THREE.Color(SKY.horizon);
 *   const sun = new THREE.Vector3(...SUN_DIRECTION);
 */

/** Altura da superfície do mar (as ondas oscilam em torno dela). */
export const WATER_LEVEL = 0;

/** Barco do jogador (padrões do construtor do Player; o main.js pode sobrescrever). */
export const BOAT = {
  speed: 12, // unidades por segundo (só anda para frente: sem ré)
  turnSpeed: 1.6, // radianos por segundo
};

/** Céu: cores de topo e de horizonte (o Ocean reflete as duas; o Skybox deve usar as mesmas). */
export const SKY = {
  horizon: 0x87ceeb,
  top: 0x3a86c8,
};

/** Cores da água: funda e rasa, e as versões "petróleo" da zona de pesca (Ocean.setPetrol). */
export const OCEAN_COLORS = {
  deep: 0x052b47,
  shallow: 0x1f9bb0,
  petrolDeep: 0x03181f,
  petrolShallow: 0x174852,
};

/**
 * Direção do sol (vetor, não precisa ser unitário) usada pelo Ocean.
 * ATENÇÃO (do handoff, ainda não conferido no Skybox/SceneManager): lá o sol aponta para (50, 80, 30),
 * ou seja, as sombras/brilho e o disco do céu podem discordar do reflexo da água. Quando o Skybox e o
 * SceneManager forem enviados, importe esta constante neles (ou troque o valor aqui) para unificar.
 */
export const SUN_DIRECTION = [30, 50, -80];

export default { WATER_LEVEL, BOAT, SKY, OCEAN_COLORS, SUN_DIRECTION };