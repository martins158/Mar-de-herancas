// src/ui/MenuScene.js

/**
 * MenuScene
 * Fundo animado do menu principal: um barquinho sai do porto, cruza o mar e
 * chega à Ilha da Lanterna enquanto o sol se põe e a lua sobe (ciclo de 80 s,
 * em laço). É um SVG 1600×900 desenhado por código, animado só com CSS
 * (sem imagem externa, sem JS rodando por quadro). Mesmo estilo da CabinScene.
 *
 * Camadas, de trás para frente: céu do entardecer → céu da noite (surge aos
 * poucos) → estrelas → sol → lua → ilha e facho → ondas → tom noturno do mar →
 * reflexos → porto (casas, píer, postes) → onda da frente → barco → onda mais
 * próxima → vinheta. Respeita `prefers-reduced-motion` (fica parado no
 * entardecer, com o barco no porto).
 *
 * Uso:
 *   const div = document.createElement('div');
 *   div.innerHTML = menuSceneSvg();
 *   document.body.appendChild(div);
 *
 * Ajustes a olho: `CYCLE_S` (duração do dia), os keyframes `mdhm-*` no CSS,
 * `HOUSES` (casas do porto) e as posições do sol/lua/ilha em `menuSceneSvg()`.
 */

const W = 1600;
const H = 900;
export const CYCLE_S = 64;

/** Azul naval do mar à noite (cobre o mar do entardecer conforme `mdhm-tint`). */
const NAVY = '#061a3a';

/** Casas do porto: x, largura, altura (todas cabem no píer, que vai de −60 a 960). */
const HOUSES = [
  [40, 150, 110],
  [230, 130, 140],
  [400, 160, 100],
  [590, 140, 130],
  [770, 150, 105],
];
/** Postes ficam nos vãos entre as casas e na ponta do píer. */
const LAMPS = [210, 380, 575, 750, 945];

function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function waves(y, color, amp, n, phase = 0) {
  const step = W / n;
  let d = `M-50 ${y}`;
  for (let i = 0; i < n + 2; i++) {
    d += ` q${step / 4} ${(i + phase) % 2 === 0 ? -amp : amp} ${step / 2} 0 t${step / 2} 0`;
  }
  return `<path d="${d} V${H} H-50Z" fill="${color}"/>`;
}

/** Onda do entardecer + a mesma onda em azul naval, que aparece à noite. */
function seaWave(y, color, amp, n, phase = 0) {
  return waves(y, color, amp, n, phase)
    + waves(y, NAVY, amp, n, phase).replace('<path', '<path class="mdhm-a mdhm-tint" opacity="0"');
}

function stars() {
  const r = rng(11);
  let out = '';
  for (let i = 0; i < 80; i++) {
    const size = [1, 1.5, 2][Math.floor(r() * 3)];
    out += `<circle cx="${Math.round(r() * W)}" cy="${Math.round(r() * 420)}" r="${size}" fill="#fff4d6" opacity="${(0.4 + r() * 0.55).toFixed(2)}"/>`;
  }
  return out;
}

function harbor() {
  let houses = '';
  let windows = '';
  for (const [x, w, h] of HOUSES) {
    houses += `<rect x="${x}" y="${560 - h}" width="${w}" height="${h}" fill="#26182c"/>`
      + `<polygon points="${x - 12},${560 - h} ${x + w / 2},${520 - h - 40} ${x + w + 12},${560 - h}" fill="#1a1020"/>`;
    windows += `<rect x="${x + w / 2 - 12}" y="${580 - h}" width="24" height="30" fill="#ffd27a"/>`;
  }
  let piles = '';
  for (let x = -20; x <= 940; x += 80) piles += `<rect x="${x}" y="588" width="8" height="46" fill="#1a1020"/>`;
  let lamps = '';
  for (const x of LAMPS) {
    lamps += `<rect x="${x}" y="500" width="6" height="64" fill="#1a1020"/><circle cx="${x + 3}" cy="498" r="26" fill="url(#mdhm-lamp)"/>`;
  }
  return `<g transform="translate(20 159) scale(.68)">${piles}<rect x="-60" y="560" width="1020" height="30" fill="#3a2230"/>${houses}`
    + `<g class="mdhm-a mdhm-lit">${windows}${lamps}</g></g>`;
}

function island() {
  // Torre desenhada ANTES da silhueta: a colina cobre a base (fincada atrás da pedra).
  // Escala 1,1 e descida de 26 em torno da base (8, −60).
  return `<g transform="translate(1190 540) scale(1.15)"><g transform="translate(0 26) translate(8 -60) scale(1.1) translate(-8 60)">`
    + `<path d="M-8 -60 L-2 -150 H18 L24 -58Z" fill="#1c3038"/><rect x="-6" y="-166" width="28" height="18" fill="#ffd98a"/>`
    + `<g class="mdhm-a mdhm-lit"><circle class="mdhm-pulse" cx="8" cy="-157" r="74" fill="url(#mdhm-glow)"/></g></g>`
    + `<path d="M-170 0 Q-120 -50 -60 -42 Q-20 -90 30 -50 Q100 -60 170 0Z" fill="#14232b"/></g>`;
}

function boat() {
  return `<g transform="translate(230 722) scale(1.1)"><g class="mdhm-a mdhm-travel"><g class="mdhm-bob">`
    + `<path d="M-90 0 Q-70 40 -30 44 H60 Q95 36 110 -4Z" fill="#6b3a1e"/><path d="M-90 0H110" stroke="#c98a4b" stroke-width="6"/>`
    + `<path d="M0 -6 V-170" stroke="#3a2010" stroke-width="6"/><path d="M6 -165 Q70 -80 70 -14 H6Z" fill="#f4e4c1"/><path d="M-6 -140 Q-50 -70 -52 -14 H-6Z" fill="#e2c996"/>`
    + `<g class="mdhm-a mdhm-lit"><circle cx="-70" cy="-22" r="50" fill="url(#mdhm-lamp)"/><rect x="-76" y="-34" width="12" height="18" rx="3" fill="#ffd27a"/></g>`
    + `</g></g></g>`;
}

const STYLE = `
.mdhm-a { animation-duration: ${CYCLE_S}s; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
.mdhm-night { animation-name: mdhm-night; }
.mdhm-tint { animation-name: mdhm-tint; }
.mdhm-lit { animation-name: mdhm-lit; }
.mdhm-sun { animation-name: mdhm-sun; }
.mdhm-moon { animation-name: mdhm-moon; }
.mdhm-rsun { animation-name: mdhm-rsun; }
.mdhm-rmoon { animation-name: mdhm-rmoon; }
.mdhm-travel { animation-name: mdhm-travel; animation-timing-function: linear; }
.mdhm-bob { animation: mdhm-bob 3.04s ease-in-out infinite alternate; }
.mdhm-pulse { animation: mdhm-pulse 2.88s ease-in-out infinite alternate; }
.mdhm-s1 { animation: mdhm-sway 5.6s ease-in-out infinite alternate; }
.mdhm-s2 { animation: mdhm-sway 7.2s ease-in-out infinite alternate-reverse; }
.mdhm-s3 { animation: mdhm-sway 8.8s ease-in-out infinite alternate; }
.mdhm-s4 { animation: mdhm-sway 4.8s ease-in-out infinite alternate-reverse; }
@keyframes mdhm-night { 0%, 10% { opacity: 0; } 50%, 86% { opacity: 1; } 100% { opacity: 0; } }
@keyframes mdhm-tint { 0%, 10% { opacity: 0; } 50%, 86% { opacity: .92; } 100% { opacity: 0; } }
@keyframes mdhm-lit { 0%, 10% { opacity: .45; } 50%, 86% { opacity: 1; } 100% { opacity: .45; } }
@keyframes mdhm-sun { 0% { transform: translateY(0); } 46%, 90% { transform: translateY(340px); } 100% { transform: translateY(0); } }
@keyframes mdhm-moon { 0%, 36% { transform: translateY(400px); } 58%, 80% { transform: translateY(0); } 94%, 100% { transform: translateY(400px); } }
@keyframes mdhm-rsun { 0% { opacity: .5; } 40%, 92% { opacity: 0; } 100% { opacity: .5; } }
@keyframes mdhm-rmoon { 0%, 50% { opacity: 0; } 62%, 80% { opacity: .5; } 92%, 100% { opacity: 0; } }
@keyframes mdhm-travel { 0% { transform: translateX(0); opacity: 0; } 4% { opacity: 1; } 96% { opacity: 1; } 100% { transform: translateX(1240px); opacity: 0; } }
@keyframes mdhm-bob { from { transform: translateY(-3px) rotate(-1.6deg); } to { transform: translateY(4px) rotate(1.6deg); } }
@keyframes mdhm-pulse { from { opacity: .75; } to { opacity: 1; } }
@keyframes mdhm-sway { from { transform: translateX(-26px); } to { transform: translateX(26px); } }
@media (prefers-reduced-motion: reduce) {
  .mdhm-a, .mdhm-bob, .mdhm-pulse, .mdhm-s1, .mdhm-s2, .mdhm-s3, .mdhm-s4 { animation: none !important; }
  .mdhm-night, .mdhm-tint, .mdhm-rmoon { opacity: 0; }
  .mdhm-lit { opacity: .45; }
  .mdhm-rsun { opacity: .5; }
  .mdhm-moon { transform: translateY(400px); }
}
`;

/** Devolve o SVG do fundo do menu (texto). */
export function menuSceneSvg() {
  const DEFS = `<defs>
<radialGradient id="mdhm-glow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="mdhm-lamp"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<radialGradient id="mdhm-moonglow"><stop offset="0" stop-color="#fff0c8" stop-opacity=".5"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient>
<radialGradient id="mdhm-vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<radialGradient id="mdhm-shade" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="mdhm-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a52"/><stop offset=".55" stop-color="#e8794a"/><stop offset="1" stop-color="#ffd48a"/></linearGradient>
<linearGradient id="mdhm-nightsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#091729"/><stop offset="1" stop-color="#245566"/></linearGradient>
</defs>`;

  const sky = `<rect width="${W}" height="${H}" fill="url(#mdhm-dusk)"/>`
    + `<rect class="mdhm-a mdhm-night" width="${W}" height="${H}" fill="url(#mdhm-nightsky)"/>`
    + `<g class="mdhm-a mdhm-night">${stars()}</g>`;

  const sun = `<g class="mdhm-a mdhm-sun"><circle cx="860" cy="505" r="195" fill="#ffe7b0" opacity=".18"/><circle cx="860" cy="505" r="135" fill="#ffe7b0"/></g>`;
  const moon = `<g class="mdhm-a mdhm-moon"><circle cx="640" cy="200" r="130" fill="url(#mdhm-moonglow)"/><circle cx="640" cy="200" r="60" fill="#fff0c8"/>`
    + `<circle cx="622" cy="184" r="11" fill="#e9d9ae"/><circle cx="658" cy="214" r="15" fill="#e9d9ae"/><circle cx="636" cy="226" r="7" fill="#e9d9ae"/></g>`;

  const beam = `<g class="mdhm-a mdhm-night"><polygon points="1199,372 560,300 560,460" fill="#ffe9a8" fill-opacity=".16"/></g>`;

  const sea = `<g class="mdhm-s1">${seaWave(520, '#c8644a', 6, 12)}</g><g class="mdhm-s2">${seaWave(580, '#9b4a4a', 9, 10, 1)}</g><g class="mdhm-s3">${seaWave(660, '#5e3a52', 12, 8)}</g>`;

  const reflections = `<g class="mdhm-a mdhm-rsun" fill="#ffe0a0"><ellipse cx="860" cy="545" rx="120" ry="7"/><ellipse cx="860" cy="580" rx="90" ry="6"/><ellipse cx="860" cy="620" rx="60" ry="5"/></g>`
    + `<g class="mdhm-a mdhm-rmoon" fill="#fff0c8"><ellipse cx="640" cy="545" rx="70" ry="5"/><ellipse cx="640" cy="585" rx="50" ry="4"/><ellipse cx="640" cy="630" rx="34" ry="4"/></g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`
    + `<style>${STYLE}</style>${DEFS}${sky}${sun}${moon}${island()}${beam}${sea}${reflections}${harbor()}`
    + `<g class="mdhm-s4">${seaWave(760, '#3a2342', 16, 6, 1)}</g>${boat()}<g class="mdhm-s1">${seaWave(840, '#241430', 20, 5)}</g>`
    + `<rect width="${W}" height="${H}" fill="url(#mdhm-shade)"/><rect width="${W}" height="${H}" fill="url(#mdhm-vig)"/></svg>`;
}

export default menuSceneSvg;