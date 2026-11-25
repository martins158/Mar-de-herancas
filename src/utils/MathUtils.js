// src/utils/MathUtils.js

/** Limita value ao intervalo [min, max]. */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Interpolação linear entre a e b (t de 0 a 1). */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Converte value do intervalo [inMin, inMax] para [outMin, outMax]. */
export function remap(value, inMin, inMax, outMin, outMax) {
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/** Número aleatório entre min e max. */
export function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Fator de suavização independente de frame rate, pra usar como "t" num lerp.
 * Um lerp(a, b, 0.08) por frame anda mais rápido em 144 Hz do que em 60 Hz;
 * com dampFactor(lambda, delta) a velocidade é a mesma em qualquer monitor.
 * Maior lambda = mais "colado" no alvo.
 */
export function dampFactor(lambda, delta) {
  return 1 - Math.exp(-lambda * delta);
}

/** Versão escalar: aproxima current de target de forma suave. */
export function damp(current, target, lambda, delta) {
  return lerp(current, target, dampFactor(lambda, delta));
}

/**
 * smoothstep generalizado: vale 0 em `a` e 1 em `b`, com curva suave entre os dois.
 * Diferente do smoothstep do GLSL, `a` pode ser MAIOR que `b` (a curva então "desce"):
 * smoothRange(0.9, 0.5, u) é 0 perto da borda (u >= 0.9) e 1 no centro (u <= 0.5).
 */
export function smoothRange(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

/** Distância no plano XZ (o mar) entre dois pontos { x, z }. */
export function distanceXZ(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

// ---------- aleatório determinístico e ruído (o cenário é sempre igual a cada execução) ----------

/** Gerador pseudoaleatório com semente (mulberry32): `const rnd = seededRandom(7); rnd()` -> [0, 1). */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Hash de uma célula inteira (ix, iz) -> [0, 1). */
export function hash2(ix, iz) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iz, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Ruído de valor 2D suave (0..1). */
export function valueNoise(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const sx = fx * fx * (3 - 2 * fx);
  const sz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz;
}

/** Ruído fractal (3 oitavas de valueNoise), 0..1. Usado nos terrenos das ilhas. */
export function fbm2(x, z) {
  return valueNoise(x, z) * 0.55 + valueNoise(x * 2.1 + 5.2, z * 2.1 + 1.3) * 0.3 + valueNoise(x * 4.3 + 9.1, z * 4.3 + 7.7) * 0.15;
}

export default {
  clamp, lerp, remap, randomRange, dampFactor, damp,
  smoothRange, distanceXZ, seededRandom, hash2, valueNoise, fbm2,
};