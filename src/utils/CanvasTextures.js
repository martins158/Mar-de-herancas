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

export default { makeCanvasTexture, glowTexture, foamTexture, netTexture };