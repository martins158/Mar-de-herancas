// src/ui/HomecomingScene.js

/**
 * HomecomingScene
 * A volta ao porto, em tela cheia, desenhada em SVG e animada com CSS (nada de imagem externa),
 * no mesmo estilo da CabinScene: formas chapadas, paleta quente, contorno simples, luz forte.
 * É MANHÃ (o sol nasce devagar atrás do mar, à direita, e o céu clareia do rosa ao azul).
 * Um barquinho chega devagar da direita (o Capitão Dutra sentado de capa amarela, o jogador de pé
 * na proa) até a ponta do cais, onde Dona Iracema espera de pé com o lampião ainda aceso, pálido
 * na luz do dia: ela passou a noite ali. A fumaça sobe de uma chaminé, as nuvens passam, a névoa
 * da manhã respira sobre a água, as ondas balançam e, no horizonte, à direita, a Ilha da Lanterna
 * ainda pulsa de leve: ficou para trás, mas não apagou.
 *
 * A cena fica ABAIXO da caixa de diálogo (z-index 18 contra 20): as falas aparecem por cima,
 * embaixo da tela, por isso o que importa (cais, barco e Iracema) fica na metade de cima.
 * Só desenha; quem decide quando abre é o main.js. Respeita `prefers-reduced-motion`
 * (sem animação: o barco já aparece parado ao lado do cais e o sol já está no alto).
 *
 * CLIQUE: a cena é clicável. Com `onClick`, cada clique chama a função (o main.js liga isso a
 * `dialogue.advance()`, o mesmo que a tecla de interagir). Sem `onClick`, o clique não faz nada.
 *
 * Uso:
 *   const home = new HomecomingScene({ onClick: () => dialogue.advance() });
 *   home.open();      // entra com fade; chame junto de abrir o diálogo `homecoming`
 *   home.close();     // sai com fade
 *   home.isOpen;
 *   home.dispose();
 *
 * O desenho vem de homecomingSvg() (exportada para teste): viewBox 1600×900, cobre a tela
 * inteira (preserveAspectRatio "slice"). Ajustes a olho: constantes HORIZON/DECK/WATER, SUN, a lista
 * HOUSES, ARRIVE_S (tempo da chegada do barco), SUNRISE_S (tempo do sol subindo) e as animações
 * `mdh-home-*` no STYLE. Os textos ficam em data/story.js (cena `homecoming`).
 */

import { playerFigureSvg } from '../utils/PlayerFigure.js';

const FADE_MS = 650;
const ARRIVE_S = 11; // o barco leva isto para chegar ao cais (depois só balança)
const SUNRISE_S = 16; // o sol leva isto para subir até a posição final

const HORIZON = 400; // linha do mar
const DECK = 500; // piso do cais (a base das casas)
const WATER = 630; // linha d'água do barco
const BOAT_X = 930; // onde o barco para (centro)
const SUN = { x: 1250, y: 300, r: 52 }; // posição final do sol (baixo no céu, manhã)

/** Casas sobre o cais: x, largura, altura, cor da parede, fumaça (uma só). */
const HOUSES = [
  { x: 40, w: 110, h: 96, wall: '#8a6a5a', smoke: false },
  { x: 190, w: 100, h: 120, wall: '#6f6a88', smoke: true },
  { x: 330, w: 120, h: 98, wall: '#8e6e56', smoke: false },
  { x: 490, w: 100, h: 112, wall: '#6a6a88', smoke: false },
  { x: 630, w: 110, h: 90, wall: '#8a6a5a', smoke: false },
];
/** Postes nos vãos entre as casas (de dia, apagados). */
const LAMPS = [170, 310, 470, 610];

const f1 = (n) => Math.round(n * 10) / 10;

/** Gerador pseudoaleatório fixo: as nuvens saem iguais em toda abertura. */
function makeRand(seed) {
  let s = seed;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Nuvens chapadas e baixas que passam devagar, só no céu. */
function clouds(rand) {
  let out = '';
  for (let i = 0; i < 6; i++) {
    const x = 80 + i * 270 + rand() * 90;
    const y = 70 + rand() * 170;
    const s = 0.7 + rand() * 0.9;
    const tone = i % 2 ? '#fff1dc' : '#ffe2c4';
    out += `<g class="cloud" style="--t:${f1(70 + rand() * 50)}s;--d:${f1(-rand() * 60)}s;--dx:${f1(120 + rand() * 120)}px"><g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><ellipse cx="0" cy="0" rx="86" ry="17" fill="${tone}" fill-opacity=".82"/><ellipse cx="-26" cy="-13" rx="40" ry="17" fill="${tone}" fill-opacity=".82"/><ellipse cx="22" cy="-9" rx="32" ry="14" fill="${tone}" fill-opacity=".82"/></g></g>`;
  }
  return out;
}

/** Faixa de onda: uma linha ondulada que se estende além da tela (para poder deslizar de lado). */
function waveBand(y, amp, fill, opacity, dur, delay, shift) {
  let d = `M-200 ${y}`;
  for (let x = -200; x < 1800; x += 100) d += ` q 25 ${-amp} 50 0 t 50 0`;
  d += ` L1800 900 L-200 900 Z`;
  return `<path class="wave" d="${d}" fill="${fill}" fill-opacity="${opacity}" style="--dur:${dur}s;--delay:${delay}s;--shift:${shift}px"/>`;
}

/** Uma casa sobre o cais, com janelas, porta e telhado. */
function house(h, i) {
  const top = DECK - h.h;
  const roof = `<polygon points="${h.x - 8},${top} ${h.x + h.w / 2},${top - 34} ${h.x + h.w + 8},${top}" fill="#4a3a4c" stroke="#2a1d2c" stroke-width="3"/>`;
  const body = `<rect x="${h.x}" y="${top}" width="${h.w}" height="${h.h}" fill="${h.wall}" stroke="#2a1d2c" stroke-width="3"/>`;
  const doorX = h.x + h.w / 2 - 11;
  const door = `<rect x="${f1(doorX)}" y="${DECK - 42}" width="22" height="42" rx="3" fill="#3a2518" stroke="#2a1d2c" stroke-width="2"/>`;
  const wy = top + 20;
  const win = (x) => `<g class="win" style="--d:${f1(-i * 0.9 - x * 0.01)}s"><rect x="${f1(x)}" y="${wy}" width="22" height="24" rx="2" fill="#e9d3a0" stroke="#4a3220" stroke-width="2.5"/><line x1="${f1(x + 11)}" y1="${wy}" x2="${f1(x + 11)}" y2="${wy + 24}" stroke="#4a3220" stroke-width="2"/></g>`;
  const wins = win(h.x + 14) + win(h.x + h.w - 36);
  let smoke = '';
  if (h.smoke) {
    const cx = h.x + h.w * 0.72;
    smoke += `<rect x="${f1(cx - 8)}" y="${top - 46}" width="16" height="34" fill="#5a4a50" stroke="#2a1d2c" stroke-width="2.5"/>`;
    for (let k = 0; k < 4; k++) {
      smoke += `<circle class="smoke" cx="${f1(cx)}" cy="${top - 50}" r="${9 + k * 2}" fill="#ece6e2" style="--t:${6 + k * 0.7}s;--d:${f1(-k * 1.6)}s"/>`;
    }
  }
  return `${body}${roof}${door}${wins}${smoke}`;
}

/** O cais: piso de tábuas, casas, postes (apagados) e as estacas dentro da água. */
function pier() {
  let planks = '';
  for (let x = 0; x <= 840; x += 56) planks += `<line x1="${x}" y1="${DECK}" x2="${x}" y2="${DECK + 22}" stroke="#3a2412" stroke-opacity=".5" stroke-width="2"/>`;
  let posts = '';
  for (let x = 30; x <= 820; x += 110) {
    posts += `<rect x="${x}" y="${DECK + 34}" width="16" height="${WATER + 20 - DECK - 34}" fill="#4a3220" stroke="#2a1a0e" stroke-width="2"/>`;
  }
  let lamps = '';
  for (const x of LAMPS) {
    lamps += `<rect x="${x - 3}" y="${DECK - 78}" width="6" height="78" fill="#3a2a1c"/>`;
    lamps += `<rect x="${x - 7}" y="${DECK - 92}" width="14" height="14" rx="3" fill="#c9b68a" stroke="#3a2a1c" stroke-width="2"/>`;
  }
  const houses = HOUSES.map(house).join('');
  return `
    ${posts}
    ${houses}
    <rect x="0" y="${DECK}" width="840" height="22" fill="url(#hmDeck)" stroke="#2a1a0e" stroke-width="3"/>
    ${planks}
    <rect x="0" y="${DECK + 22}" width="840" height="12" fill="#4a3220"/>
    ${lamps}`;
}

/** Dona Iracema na ponta do cais: xale, saia escura, o lampião (ainda aceso, pálido) na mão que balança de leve. */
function iracema() {
  const x = 800;
  const lx = x + 34; // posição do lampião
  const ly = DECK - 44;
  return `
    <path d="M${x - 20} ${DECK} L${x - 11} ${DECK - 76} L${x + 11} ${DECK - 76} L${x + 20} ${DECK} Z" fill="#3a2a42" stroke="#1d1424" stroke-width="2.5"/>
    <path d="M${x - 13} ${DECK - 74} Q${x} ${DECK - 52} ${x + 13} ${DECK - 74} L${x + 10} ${DECK - 52} Q${x} ${DECK - 40} ${x - 10} ${DECK - 52} Z" fill="#8a4a4a" stroke="#1d1424" stroke-width="2"/>
    <circle cx="${x}" cy="${DECK - 90}" r="11" fill="#c89a78" stroke="#1d1424" stroke-width="2"/>
    <path d="M${x - 12} ${DECK - 92} Q${x - 10} ${DECK - 106} ${x + 2} ${DECK - 104} Q${x + 12} ${DECK - 102} ${x + 12} ${DECK - 90} Q${x + 6} ${DECK - 96} ${x - 12} ${DECK - 92} Z" fill="#4a4250"/>
    <g class="lantsway" style="--ox:${x + 10}px;--oy:${DECK - 68}px">
      <line x1="${x + 10}" y1="${DECK - 68}" x2="${lx}" y2="${ly}" stroke="#3a2a42" stroke-width="6" stroke-linecap="round"/>
      <ellipse class="flick" cx="${lx}" cy="${ly + 6}" rx="62" ry="62" fill="url(#hmGlow)"/>
      <path d="M${lx - 5} ${ly - 6} Q${lx} ${ly - 16} ${lx + 5} ${ly - 6}" stroke="#3a2412" stroke-width="2.5" fill="none"/>
      <rect x="${lx - 9}" y="${ly - 6}" width="18" height="24" rx="3" fill="#f3dc9a" stroke="#3a2412" stroke-width="2.5"/>
      <rect x="${lx - 4}" y="${ly}" width="8" height="12" rx="3" fill="#fff6d8"/>
    </g>`;
}

/** O barquinho de lado, a proa para a esquerda (para o cais): Dutra de capa amarela sentado e o jogador de pé. */
function boat() {
  return `
    <g transform="translate(${BOAT_X} ${WATER})">
      <g class="travel"><g class="bob">
        <ellipse cx="0" cy="34" rx="170" ry="10" fill="#0e2a3a" fill-opacity=".35"/>
        <rect x="-24" y="-196" width="6" height="164" fill="#5a3a22" stroke="#2a1a0e" stroke-width="2"/>
        <path d="M-18 -190 L40 -176 L-18 -162 Z" fill="#c2503a" stroke="#2a1a0e" stroke-width="2"/>
        <rect x="-27" y="-212" width="12" height="14" rx="3" fill="#c9b68a" stroke="#3a2a1c" stroke-width="2"/>
        <path d="M-150 -48 L132 -34 L114 22 Q60 34 -70 32 Q-122 26 -150 -48 Z" fill="#7a5232" stroke="#2e1c0e" stroke-width="3"/>
        <path d="M-150 -48 L132 -34" stroke="#a87440" stroke-width="6" stroke-linecap="round"/>
        <path d="M-120 -4 L100 6" stroke="#2e1c0e" stroke-opacity=".4" stroke-width="3"/>
        <rect x="46" y="-84" width="70" height="50" rx="4" fill="#6a4a2e" stroke="#2e1c0e" stroke-width="3"/>
        <rect x="62" y="-72" width="20" height="18" rx="2" fill="#e9d3a0" stroke="#2e1c0e" stroke-width="2"/>
        <path d="M-88 -34 Q-84 -80 -62 -82 Q-40 -80 -36 -34 Z" fill="#f0bc34" stroke="#4a3408" stroke-width="2.5"/>
        <circle cx="-62" cy="-94" r="12" fill="#d8b08c" stroke="#4a3408" stroke-width="2"/>
        <path d="M-72 -90 Q-62 -66 -52 -90 Q-62 -80 -72 -90 Z" fill="#f2efe6"/>
        <path d="M-75 -98 Q-62 -112 -49 -98 L-52 -102 Q-62 -108 -72 -102 Z" fill="#3a3440" stroke="#1d1424" stroke-width="1.5"/>
        ${playerFigureSvg(-122, -42)}
      </g></g>
    </g>`;
}

/** Uma ilha pequena no horizonte, à direita, na bruma, com a luz que ainda pulsa de leve: a Ilha da Lanterna ficou para trás. */
function farIsland() {
  return `
    <path d="M1370 ${HORIZON + 4} Q1430 ${HORIZON - 30} 1468 ${HORIZON - 20} Q1510 ${HORIZON - 34} 1566 ${HORIZON + 4} Z" fill="#5c7488"/>
    <rect x="1476" y="${HORIZON - 44}" width="7" height="26" fill="#6a7e92"/>
    <ellipse class="pulse" cx="1479" cy="${HORIZON - 48}" rx="26" ry="26" fill="url(#hmGlow)"/>
    <circle class="pulse" cx="1479" cy="${HORIZON - 48}" r="3.6" fill="#fff0c0"/>`;
}

/** O desenho completo, em texto (para testar sem DOM). */
export function homecomingSvg() {
  const rand = makeRand(2718);
  const cloudArt = clouds(rand);

  // reflexos do sol e do lampião na água (listras que tremem)
  let glints = '';
  for (let k = 0; k < 7; k++) {
    glints += `<ellipse class="glint" cx="${834 + (k % 2 ? 6 : -6)}" cy="${WATER + 18 + k * 20}" rx="${f1(22 - k * 1.6)}" ry="3" fill="#fff0c0" fill-opacity=".7" style="--d:${f1(-k * 0.4)}s"/>`;
  }
  let sunGlints = '';
  for (let k = 0; k < 6; k++) {
    sunGlints += `<ellipse class="glint" cx="${SUN.x}" cy="${HORIZON + 22 + k * 26}" rx="${f1(44 - k * 4)}" ry="2.8" fill="#fff4cc" fill-opacity=".8" style="--d:${f1(-k * 0.5)}s"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="O cais do porto de manhã: um barco chega à ponta do cais, onde uma mulher espera com um lampião.">
  <defs>
    <linearGradient id="hmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78b0d6"/><stop offset=".55" stop-color="#b9d9ea"/><stop offset=".85" stop-color="#f6dcae"/><stop offset="1" stop-color="#f4aa6c"/></linearGradient>
    <linearGradient id="hmSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0bf8a"/><stop offset=".2" stop-color="#6fb0c0"/><stop offset=".6" stop-color="#2f7e94"/><stop offset="1" stop-color="#1a566c"/></linearGradient>
    <linearGradient id="hmDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87a4a"/><stop offset="1" stop-color="#7a5434"/></linearGradient>
    <linearGradient id="hmMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e0" stop-opacity="0"/><stop offset=".5" stop-color="#fff4e0" stop-opacity=".5"/><stop offset="1" stop-color="#fff4e0" stop-opacity="0"/></linearGradient>
    <radialGradient id="hmGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".7"/><stop offset=".35" stop-color="#ffc468" stop-opacity=".2"/><stop offset="1" stop-color="#ffa840" stop-opacity="0"/></radialGradient>
    <radialGradient id="hmSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd890" stop-opacity=".4"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient>
    <radialGradient id="hmVignette" cx=".5" cy=".5" r=".78"><stop offset=".6" stop-color="#1a1020" stop-opacity="0"/><stop offset="1" stop-color="#1a1020" stop-opacity=".34"/></radialGradient>
  </defs>

  <rect width="1600" height="${HORIZON}" fill="url(#hmSky)"/>
  ${cloudArt}
  <g class="sun"><circle cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r * 3.4}" fill="url(#hmSun)"/><circle cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r}" fill="#fff3c4"/></g>
  <rect y="${HORIZON}" width="1600" height="${900 - HORIZON}" fill="url(#hmSea)"/>
  ${farIsland()}
  ${sunGlints}
  <rect class="mist" x="-60" y="${HORIZON - 30}" width="1720" height="120" fill="url(#hmMist)"/>
  ${waveBand(HORIZON + 40, 5, '#5fa6b8', 0.5, 9, -2, 36)}
  ${waveBand(HORIZON + 90, 6, '#3f8ea4', 0.55, 7.5, -4, -30)}

  ${pier()}
  ${iracema()}

  ${waveBand(WATER - 4, 5, '#2f7e94', 0.6, 6.4, -1, 28)}
  ${boat()}
  ${waveBand(WATER + 6, 6, '#21657c', 0.9, 5.2, -3, -34)}
  ${glints}
  ${waveBand(WATER + 70, 7, '#1a566c', 0.9, 7, -5, 40)}

  <rect width="1600" height="900" fill="url(#hmVignette)"/>
</svg>`;
}

const STYLE = `
.mdh-home { position: fixed; inset: 0; z-index: 18; background: #b9d9ea; opacity: 0; pointer-events: none; transition: opacity ${FADE_MS}ms ease; overflow: hidden; font-family: Georgia, 'Times New Roman', serif; }
.mdh-home[hidden] { display: none; }
.mdh-home.on { opacity: 1; pointer-events: auto; cursor: pointer; }
.mdh-home svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.mdh-home .title { position: absolute; top: 26px; left: 0; right: 0; text-align: center; font-style: italic; letter-spacing: .08em; font-size: clamp(16px, 2.2vw, 26px); color: #fff4d8; text-shadow: 0 2px 10px rgba(30,16,8,.85); opacity: 0; pointer-events: none; }
.mdh-home.on .title { animation: mdh-home-title 4.6s ease .7s both; }
.mdh-home .travel { animation: mdh-home-arrive ${ARRIVE_S}s cubic-bezier(.15,.55,.25,1) .4s both; }
.mdh-home .bob { transform-origin: 0px 0px; animation: mdh-home-bob 4.4s ease-in-out infinite alternate; }
.mdh-home .pl-scarf { transform-box: fill-box; transform-origin: 100% 20%; animation: mdh-home-scarf 2.1s ease-in-out infinite alternate; }
.mdh-home .wave { animation: mdh-home-wave var(--dur) ease-in-out var(--delay) infinite alternate; }
.mdh-home .sun { animation: mdh-home-sun ${SUNRISE_S}s cubic-bezier(.2,.6,.3,1) .2s both; }
.mdh-home .cloud { animation: mdh-home-cloud var(--t) ease-in-out var(--d) infinite alternate; }
.mdh-home .mist { animation: mdh-home-mist 7s ease-in-out infinite alternate; }
.mdh-home .win { animation: mdh-home-win 5s ease-in-out var(--d) infinite; }
.mdh-home .flick { animation: mdh-home-flick 1.9s ease-in-out infinite; }
.mdh-home .glint { transform-box: fill-box; transform-origin: center; animation: mdh-home-glint 2.6s ease-in-out var(--d) infinite; }
.mdh-home .lantsway { transform-origin: var(--ox) var(--oy); animation: mdh-home-lant 4.8s ease-in-out infinite alternate; }
.mdh-home .smoke { opacity: 0; animation: mdh-home-smoke var(--t) linear var(--d) infinite; }
.mdh-home .pulse { animation: mdh-home-pulse 2.9s ease-in-out infinite; }
@keyframes mdh-home-arrive { from { transform: translateX(860px); } to { transform: translateX(0); } }
@keyframes mdh-home-scarf { from { transform: rotate(-7deg); } to { transform: rotate(8deg); } }
@keyframes mdh-home-bob { from { transform: translateY(-3px) rotate(-1.3deg); } to { transform: translateY(4px) rotate(1.3deg); } }
@keyframes mdh-home-wave { from { transform: translateX(calc(var(--shift) * -1)); } to { transform: translateX(var(--shift)); } }
@keyframes mdh-home-sun { from { transform: translateY(150px); } to { transform: translateY(0); } }
@keyframes mdh-home-cloud { from { transform: translateX(calc(var(--dx) * -1)); } to { transform: translateX(var(--dx)); } }
@keyframes mdh-home-mist { from { opacity: .55; transform: translateX(-24px); } to { opacity: 1; transform: translateX(24px); } }
@keyframes mdh-home-win { 0%, 100% { opacity: 1; } 40% { opacity: .85; } 70% { opacity: .95; } }
@keyframes mdh-home-flick { 0%, 100% { opacity: 1; } 18% { opacity: .82; } 37% { opacity: .96; } 58% { opacity: .78; } 81% { opacity: .93; } }
@keyframes mdh-home-glint { 0%, 100% { opacity: .85; transform: scaleX(1); } 50% { opacity: .35; transform: scaleX(.7); } }
@keyframes mdh-home-lant { from { transform: rotate(-2.6deg); } to { transform: rotate(2.6deg); } }
@keyframes mdh-home-smoke { 0% { opacity: 0; transform: translate(0, 0) scale(.6); } 20% { opacity: .5; } 100% { opacity: 0; transform: translate(26px, -110px) scale(1.8); } }
@keyframes mdh-home-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
@keyframes mdh-home-title { 0% { opacity: 0; transform: translateY(-6px); } 18% { opacity: 1; transform: none; } 78% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .mdh-home *, .mdh-home.on .title { animation: none !important; } .mdh-home.on .title { opacity: 1; } }
`;

export class HomecomingScene {
  /**
   * @param {{ title?: string, onClick?: () => void }} [options] `onClick`: chamado a cada clique na
   *   cena enquanto ela está aberta (o main.js usa para avançar o diálogo).
   */
  constructor({ title = 'Volta ao porto', onClick = null } = {}) {
    this.style = document.createElement('style');
    this.style.textContent = STYLE;
    document.head.appendChild(this.style);

    this.root = document.createElement('div');
    this.root.className = 'mdh-home';
    this.root.hidden = true;
    this.root.innerHTML = `${homecomingSvg()}<div class="title"></div>`;
    this.root.querySelector('.title').textContent = title;
    document.body.appendChild(this.root);

    this._open = false;
    this._timer = null;
    this.onClick = onClick;
    this._handleClick = () => {
      if (this._open && typeof this.onClick === 'function') this.onClick();
    };
    this.root.addEventListener('click', this._handleClick);
  }

  get isOpen() {
    return this._open;
  }

  /** Mostra a cena (fade-in); a chegada do barco e o nascer do sol começam junto. */
  open() {
    clearTimeout(this._timer);
    this._open = true;
    this.root.hidden = false;
    void this.root.offsetWidth; // para a transição de opacidade rodar
    this.root.classList.add('on');
  }

  /** Esconde a cena (fade-out). */
  close() {
    if (!this._open) return;
    this._open = false;
    this.root.classList.remove('on');
    clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this.root.hidden = true;
    }, FADE_MS + 50);
  }

  dispose() {
    clearTimeout(this._timer);
    this.root.removeEventListener('click', this._handleClick);
    this.root.remove();
    this.style.remove();
  }
}

export default HomecomingScene;