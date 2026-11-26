// src/utils/CanvasTextures.js
import * as THREE from 'three';
import { seededRandom } from './MathUtils.js';

/**
 * CanvasTextures
 * Texturas pequenas geradas por código num <canvas> (nenhum arquivo de imagem), usadas pelas ilhas
 * e por outros efeitos. Todas devolvem `null` quando não há canvas (testes em Node): quem usa deve
 * checar (`if (texture) ...`) e seguir sem o efeito.
 *
 * Uso:
 *   const glow = glowTexture();                       // brilho radial branco (use com cor no material)
 *   const foam = foamTexture();                       // fita de espuma: opaca de um lado, transparente do outro
 *   const net  = netTexture();                        // rede de pesca (grade) com fundo transparente
 *   const mist = mistTexture();                       // ruído de névoa (3 canais) que repete sem emenda; usado pelo world/SeaFog.js
 *   const custom = makeCanvasTexture(64, 64, (ctx, w, h) => { ... });
 *   glow?.dispose();                                  // quem cria descarta
 */

/** Cria uma CanvasTexture w x h e deixa `draw(ctx, w, h)` desenhar nela. null sem canvas. */
export function makeCanvasTexture(w, h, draw) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  draw(ctx, w, h);
  return new THREE.CanvasTexture(canvas);
}

/** Brilho radial (lamparinas, torres, janelas). */
export function glowTexture() {
  return makeCanvasTexture(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  });
}

/** Faixa de espuma: opaca do lado da areia (v = 0) a transparente no mar (v = 1), com renda irregular. */
export function foamTexture() {
  return makeCanvasTexture(256, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.0)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = seededRandom(5);
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 160; i++) {
      ctx.globalAlpha = 0.25 + rnd() * 0.5;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** Rede de pesca: grade de fios sobre fundo transparente (use com alphaTest). */
export function netTexture() {
  return makeCanvasTexture(128, 64, (ctx, w, h) => {
    ctx.strokeStyle = 'rgba(120,100,70,0.95)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= w; x += 12) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y <= h; y += 12) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  });
}

/** Tabela de gradientes unitários (um por ponto da grade `period` x `period`) para o ruído periódico. */
function gradientTable(period, rnd) {
  const gx = new Float32Array(period * period);
  const gy = new Float32Array(period * period);
  for (let i = 0; i < gx.length; i++) {
    const a = rnd() * Math.PI * 2;
    gx[i] = Math.cos(a);
    gy[i] = Math.sin(a);
  }
  return { gx, gy };
}

/** Ruído de Perlin PERIÓDICO (a grade dá a volta a cada `period` células): x e y em unidades de célula. */
function perlinPeriodic({ gx, gy }, period, x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const xa = ((x0 % period) + period) % period;
  const ya = ((y0 % period) + period) % period;
  const xb = (xa + 1) % period;
  const yb = (ya + 1) % period;
  const dot = (ix, iy, dx, dy) => gx[iy * period + ix] * dx + gy[iy * period + ix] * dy;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = dot(xa, ya, fx, fy);
  const b = dot(xb, ya, fx - 1, fy);
  const c = dot(xa, yb, fx, fy - 1);
  const d = dot(xb, yb, fx - 1, fy - 1);
  return (a + (b - a) * u) + ((c + (d - c) * u) - (a + (b - a) * u)) * v;
}

/**
 * Pixels (RGBA, Uint8ClampedArray size x size) do ruído da névoa: três canais de ruído fractal de Perlin
 * (5 oitavas, R, G e B com sementes diferentes) que REPETEM SEM EMENDA nas quatro bordas. Função pura (não precisa de
 * canvas), por isso dá para testar em Node. Quem desenha a textura é `mistTexture()`.
 */
export function mistNoiseData(size = 256, seed = 11) {
  const OCTAVES = 5;
  const BASE = 4; // células na 1ª oitava; dobra a cada oitava (4, 8, 16, 32, 64)
  let amps = 0;
  for (let o = 0; o < OCTAVES; o++) amps += Math.pow(0.5, o);
  const data = new Uint8ClampedArray(size * size * 4);
  for (let ch = 0; ch < 3; ch++) {
    const rnd = seededRandom(seed + ch * 101);
    const tables = [];
    for (let o = 0; o < OCTAVES; o++) tables.push(gradientTable(BASE << o, rnd));
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        let v = 0;
        for (let o = 0; o < OCTAVES; o++) {
          const period = BASE << o;
          v += Math.pow(0.5, o) * perlinPeriodic(tables[o], period, (px / size) * period, (py / size) * period);
        }
        const n = 0.5 + (v / amps) * 1.15; // Perlin 2D fica ~ em ±0,5: abre para usar a faixa 0..1
        data[(py * size + px) * 4 + ch] = Math.max(0, Math.min(255, Math.round(n * 255)));
      }
    }
  }
  for (let i = 3; i < data.length; i += 4) data[i] = 255;
  return data;
}

/**
 * Textura do ruído da névoa (256 x 256, repete sem emenda; R, G e B são ruídos diferentes, é dado, não cor).
 * Gerada uma vez por código. null sem canvas.
 */
export function mistTexture(size = 256) {
  const tex = makeCanvasTexture(size, size, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    img.data.set(mistNoiseData(w));
    ctx.putImageData(img, 0, 0);
  });
  if (!tex) return null;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace; // dado, não cor: sem conversão
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  return tex;
}

export default { makeCanvasTexture, glowTexture, foamTexture, netTexture, mistNoiseData, mistTexture };