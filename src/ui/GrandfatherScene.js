// src/ui/GrandfatherScene.js

/**
 * GrandfatherScene
 * O reencontro com o avô, em tela cheia, desenhado em SVG e animado com CSS (nada de imagem externa),
 * no mesmo estilo da CabinScene e da HomecomingScene: formas chapadas, paleta quente, contorno simples.
 * É FIM DE TARDE (sol grande e baixo à direita, céu dourado). À esquerda, a Ilha Final: dunas baixas,
 * arbustos, um barco de remo virado na areia e um cais curto com uma lamparina. O barquinho do jogador
 * está amarrado na ponta do cais, com a proa para a direita (para o sol) e a vela ainda arriada.
 *
 * A cena tem 3 ETAPAS (atributo `data-stage` da raiz), comandadas pelo main.js:
 *   'appear' (open)  : a névoa da praia se abre e o avô (chapéu, barba branca, bengala) surge e anda
 *                      até a ponta do cais (APPEAR_S). As falas `grandfather` tocam por cima.
 *   'hug'    (hug)   : o jogador e o avô se abraçam; um brilho quente cresce atrás deles.
 *                      As falas `grandfatherHug` tocam por cima.
 *   'depart' (depart): os dois ficam lado a lado no barco, a vela sobe e o barco se afasta devagar
 *                      rumo ao sol (DEPART_S). Depois o main.js fecha a cena.
 *
 * A cena fica ABAIXO da caixa de diálogo (z-index 18 contra 20): as falas aparecem por cima, embaixo da
 * tela, por isso o que importa (cais, barco e as duas figuras) fica na metade de cima.
 * Só desenha; quem decide quando passa de etapa é o main.js. Respeita `prefers-reduced-motion`
 * (sem animação: o avô já aparece no cais, as trocas de etapa são instantâneas e as esperas são curtas).
 *
 * CLIQUE: a cena é clicável. Com `onClick`, cada clique chama a função (o main.js liga isso a
 * `dialogue.advance()`, o mesmo que a tecla de interagir).
 *
 * Uso:
 *   const scene = new GrandfatherScene({ onClick: () => dialogue.advance() });
 *   scene.open();                    // etapa 'appear' (junto de abrir o diálogo `grandfather`)
 *   scene.hug(() => { ... });        // espera o avô chegar, abraça e chama a função (abra as falas do abraço)
 *   scene.depart(() => { ... });     // o barco parte; chama a função quando termina (feche a cena)
 *   scene.close();                   // sai com fade
 *   scene.pause(); scene.resume();   // pausa do jogo (Esc): congela também os tempos de hug() e depart()
 *   scene.isOpen;
 *   scene.dispose();
 *
 * O desenho vem de grandfatherSvg() (exportada para teste): viewBox 1600×900, cobre a tela inteira
 * (preserveAspectRatio "slice"). Ajustes a olho: constantes HORIZON/WATER/FEET, BOAT_X, SUN, WALK_FROM/
 * WALK_TO, APPEAR_S, HUG_MS, DEPART_S e as animações `mdh-fin-*` no STYLE. Os textos ficam em
 * data/story.js (cenas `grandfather` e `grandfatherHug`).
 */

import { playerFigureSvg, PLAYER_COAT } from '../utils/PlayerFigure.js';

const FADE_MS = 650;
const APPEAR_S = 9; // o avô leva isto para sair da névoa e chegar ao cais
const HUG_MS = 1800; // silêncio do abraço antes das falas
const DEPART_S = 14; // o barco leva isto para partir (os 2 primeiros segundos são a vela subindo)

const HORIZON = 400; // linha do mar
const WATER = 626; // linha d'água do barco
const FEET = 592; // onde os pés das figuras pisam (cais, areia e convés de popa)
const BOAT_X = 1000; // centro do barco (a popa fica junto da ponta do cais)
const SUN = { x: 1210, y: 350, r: 60 };
const WALK_FROM = 330; // onde o avô aparece (na areia)
const WALK_TO = BOAT_X - 136; // onde ele para (ponta do cais, ao lado da popa)
const WALK_DX = WALK_TO - WALK_FROM;
const JETTY = { x0: 480, x1: 890, top: 588 }; // cais curto
const LEAVE = { dx: 210, dy: -176, scale: 0.24 }; // para onde o barco vai (perto do sol, pequeno)

const f1 = (n) => Math.round(n * 10) / 10;

/** Gerador pseudoaleatório fixo: as nuvens saem iguais em toda abertura. */
function makeRand(seed) {
  let s = seed;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Nuvens chapadas e baixas que passam devagar, só no céu (tons de fim de tarde). */
function clouds(rand) {
  let out = '';
  for (let i = 0; i < 6; i++) {
    const x = 80 + i * 270 + rand() * 90;
    const y = 60 + rand() * 170;
    const s = 0.7 + rand() * 0.9;
    const tone = i % 2 ? '#fbd9b4' : '#f4b890';
    out += `<g class="cloud" style="--t:${f1(70 + rand() * 50)}s;--d:${f1(-rand() * 60)}s;--dx:${f1(120 + rand() * 120)}px"><g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><ellipse cx="0" cy="0" rx="86" ry="17" fill="${tone}" fill-opacity=".85"/><ellipse cx="-26" cy="-13" rx="40" ry="17" fill="${tone}" fill-opacity=".85"/><ellipse cx="22" cy="-9" rx="32" ry="14" fill="${tone}" fill-opacity=".85"/></g></g>`;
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

/** O jogador: figura compartilhada com a volta ao porto (utils/PlayerFigure.js), de pé, pés em y. */
function playerFig(x, y, opts) {
  return playerFigureSvg(x, y, opts);
}

/**
 * O avô: casaco cinza-pardo, chapéu de aba, barba branca. `legs` dá classes às pernas (para andar);
 * `cane` desenha a bengala (na mão da frente).
 */
function elderFig(x, y, { legs = false, cane = false } = {}) {
  const legA = legs ? ' class="gf-leg-a"' : '';
  const legB = legs ? ' class="gf-leg-b"' : '';
  return `${cane ? `<line x1="${x + 11}" y1="${y - 36}" x2="${x + 15}" y2="${y}" stroke="#5a3a22" stroke-width="3" stroke-linecap="round"/>` : ''}
    <rect${legA} x="${x - 8}" y="${y - 26}" width="7" height="26" rx="2" fill="#3a3038" stroke="#1d1424" stroke-width="1.5"/>
    <rect${legB} x="${x + 1}" y="${y - 26}" width="7" height="26" rx="2" fill="#3a3038" stroke="#1d1424" stroke-width="1.5"/>
    <path d="M${x - 13} ${y - 24} L${x - 10} ${y - 58} Q${x} ${y - 64} ${x + 10} ${y - 58} L${x + 13} ${y - 24} Z" fill="#6b5f4e" stroke="#2a2018" stroke-width="2"/>
    <circle cx="${x}" cy="${y - 72}" r="10.5" fill="#d4ae8a" stroke="#2a2018" stroke-width="2"/>
    <path d="M${x - 8} ${y - 70} Q${x} ${y - 50} ${x + 8} ${y - 70} Q${x} ${y - 64} ${x - 8} ${y - 70} Z" fill="#efece4" stroke="#8a857a" stroke-width="1"/>
    <path d="M${x - 9.5} ${y - 79} Q${x} ${y - 97} ${x + 9.5} ${y - 79} Z" fill="#2e2a34" stroke="#1d1424" stroke-width="1.5"/>
    <ellipse cx="${x}" cy="${y - 79}" rx="16" ry="3.5" fill="#2e2a34" stroke="#1d1424" stroke-width="1.5"/>`;
}

/**
 * O abraço: o avô (à esquerda) e o jogador (à direita) inclinados um para o outro, com os braços cruzados nas costas.
 * O jogador sai SEM os braços caídos (`arms: false`): os dois braços do abraço são os desenhados aqui.
 */
function hugPair(gx, px, y) {
  return `<g class="hug-breath">
    <g transform="rotate(7 ${gx} ${y})">${elderFig(gx, y)}</g>
    <g transform="rotate(-7 ${px} ${y})">${playerFig(px, y, { arms: false })}</g>
    <path d="M${gx + 6} ${y - 52} Q${(gx + px) / 2 + 4} ${y - 44} ${px + 10} ${y - 50}" stroke="#6b5f4e" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M${px - 6} ${y - 48} Q${(gx + px) / 2 - 4} ${y - 40} ${gx - 12} ${y - 46}" stroke="${PLAYER_COAT}" stroke-width="7" stroke-linecap="round" fill="none"/>
  </g>`;
}

/** A Ilha Final à esquerda: dunas baixas, arbustos, pedras, o barco de remo virado e a areia onde o avô anda. */
function island() {
  return `
    <path d="M-80 600 L-80 430 Q40 360 170 384 Q270 336 390 376 Q480 392 540 450 Q580 500 556 592 L-80 600 Z" fill="#4f6252" stroke="#2a3228" stroke-width="3"/>
    <path d="M-80 470 Q60 430 190 448 Q300 410 420 440 Q500 456 540 500" stroke="#3b4a3e" stroke-opacity=".55" stroke-width="4" fill="none"/>
    <ellipse cx="120" cy="446" rx="38" ry="18" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <ellipse cx="232" cy="420" rx="30" ry="14" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <ellipse cx="344" cy="414" rx="42" ry="19" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <ellipse cx="470" cy="470" rx="28" ry="13" fill="#3b5a3f" stroke="#243024" stroke-width="2.5"/>
    <path d="M-80 560 Q120 545 300 568 Q440 584 560 592 L560 614 Q300 624 -80 614 Z" fill="#d8bf8e" stroke="#7a6240" stroke-width="3"/>
    <ellipse cx="150" cy="578" rx="26" ry="9" fill="#6a6a70" stroke="#34343a" stroke-width="2.5"/>
    <ellipse cx="420" cy="590" rx="18" ry="7" fill="#6a6a70" stroke="#34343a" stroke-width="2.5"/>
    <path d="M214 598 Q252 560 292 598 Z" fill="#7a5232" stroke="#2e1c0e" stroke-width="2.5"/>
    <path d="M222 596 Q252 566 284 596" stroke="#a87440" stroke-width="3" fill="none"/>`;
}

/** O cais curto de tábuas claras: estacas, piso e a lamparina (acesa, pálida na luz do fim de tarde). */
function jetty() {
  let posts = '';
  for (let x = JETTY.x0 + 20; x <= JETTY.x1 - 10; x += 80) {
    posts += `<rect x="${x}" y="${JETTY.top + 12}" width="12" height="${WATER + 40 - JETTY.top - 12}" fill="#6a5238" stroke="#2a1a0e" stroke-width="2"/>`;
  }
  let planks = '';
  for (let x = JETTY.x0; x <= JETTY.x1; x += 48) planks += `<line x1="${x}" y1="${JETTY.top}" x2="${x}" y2="${JETTY.top + 12}" stroke="#5a4630" stroke-opacity=".55" stroke-width="2"/>`;
  const lx = 700;
  return `
    ${posts}
    <rect x="${JETTY.x0}" y="${JETTY.top}" width="${JETTY.x1 - JETTY.x0}" height="12" fill="url(#fnDeck)" stroke="#3a2a18" stroke-width="3"/>
    ${planks}
    <rect x="${lx - 3}" y="${JETTY.top - 82}" width="6" height="82" fill="#4a3626"/>
    <ellipse class="flick" cx="${lx}" cy="${JETTY.top - 92}" rx="64" ry="64" fill="url(#fnGlow)"/>
    <rect x="${lx - 8}" y="${JETTY.top - 106}" width="16" height="22" rx="3" fill="#f3dc9a" stroke="#3a2412" stroke-width="2.5"/>
    <rect x="${lx - 4}" y="${JETTY.top - 100}" width="8" height="10" rx="3" fill="#fff6d8"/>`;
}

/** O barquinho de lado, a proa para a DIREITA (para o sol): mastro, vela (arriada até a partida) e as figuras. */
function boat() {
  return `
    <g transform="translate(${BOAT_X} ${WATER})">
      <g class="leave"><g class="bob">
        <ellipse cx="0" cy="34" rx="170" ry="10" fill="#3a2a30" fill-opacity=".35"/>
        <ellipse class="hug-glow" cx="-118" cy="-78" rx="130" ry="130" fill="url(#fnGlow)"/><ellipse class="hug-glow" cx="-118" cy="-78" rx="70" ry="70" fill="url(#fnGlow)"/>
        <rect x="14" y="-208" width="8" height="176" fill="#5a3a22" stroke="#2a1a0e" stroke-width="2"/>
        <path d="M22 -206 L64 -198 L22 -190 Z" fill="#c2503a" stroke="#2a1a0e" stroke-width="2"/>
        <g class="sail">
          <path d="M22 -204 L150 -66 L22 -66 Z" fill="#f2e6cc" stroke="#5a4a38" stroke-width="3" stroke-linejoin="round"/>
          <path d="M22 -135 L98 -66" stroke="#5a4a38" stroke-opacity=".3" stroke-width="2"/>
          <rect x="60" y="-110" width="26" height="22" fill="#d6b98a" stroke="#5a4a38" stroke-width="2" stroke-dasharray="4 3"/>
        </g>
        <rect x="22" y="-69" width="130" height="5" fill="#6a4a2e" stroke="#2e1c0e" stroke-width="2"/>
        <path d="M150 -48 L-132 -34 L-114 22 Q-60 34 70 32 Q122 26 150 -48 Z" fill="#7a5232" stroke="#2e1c0e" stroke-width="3"/>
        <path d="M150 -48 L-132 -34" stroke="#a87440" stroke-width="6" stroke-linecap="round"/>
        <path d="M120 -4 L-100 6" stroke="#2e1c0e" stroke-opacity=".4" stroke-width="3"/>
        <g class="pl-stand">${playerFig(-102, -34)}</g>
        <g class="pair-hug">${hugPair(-136, -102, -34)}</g>
        <g class="pair-side">${playerFig(-102, -34)}${elderFig(-62, -34, { cane: true })}</g>
      </g></g>
    </g>`;
}

/** O avô andando pela areia até o cais (só a etapa 'appear'): sai da névoa, anda e para ao lado da popa. */
function walker() {
  return `<g class="gf-walk"><g class="gf-fade"><g class="gf-move"><g class="gf-body">${elderFig(WALK_FROM, FEET, { legs: true, cane: true })}</g></g></g></g>`;
}

/** O desenho completo, em texto (para testar sem DOM). */
export function grandfatherSvg() {
  const rand = makeRand(3141);
  const cloudArt = clouds(rand);

  // reflexos do sol e da lamparina na água (listras que tremem)
  let sunGlints = '';
  for (let k = 0; k < 7; k++) {
    sunGlints += `<ellipse class="glint" cx="${SUN.x}" cy="${HORIZON + 20 + k * 26}" rx="${f1(50 - k * 4.5)}" ry="2.8" fill="#fff4cc" fill-opacity=".8" style="--d:${f1(-k * 0.5)}s"/>`;
  }
  let lampGlints = '';
  for (let k = 0; k < 5; k++) {
    lampGlints += `<ellipse class="glint" cx="${700 + (k % 2 ? 5 : -5)}" cy="${WATER + 26 + k * 18}" rx="${f1(20 - k * 2.4)}" ry="3" fill="#ffe6a0" fill-opacity=".65" style="--d:${f1(-k * 0.4)}s"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Fim de tarde numa ilha baixa: um homem velho de chapéu desce pela areia até o cais, onde um barco espera. Os dois se abraçam e o barco parte para o sol.">
  <defs>
    <linearGradient id="fnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b88bd"/><stop offset=".45" stop-color="#c9a7b4"/><stop offset=".78" stop-color="#f3bf86"/><stop offset="1" stop-color="#f59a58"/></linearGradient>
    <linearGradient id="fnSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a468"/><stop offset=".18" stop-color="#9c7f8c"/><stop offset=".55" stop-color="#2f5f7e"/><stop offset="1" stop-color="#173f58"/></linearGradient>
    <linearGradient id="fnDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4b684"/><stop offset="1" stop-color="#a98a5a"/></linearGradient>
    <radialGradient id="fnMist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f8dcc4" stop-opacity=".95"/><stop offset=".6" stop-color="#f8dcc4" stop-opacity=".8"/><stop offset="1" stop-color="#f8dcc4" stop-opacity="0"/></radialGradient>
    <radialGradient id="fnGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".75"/><stop offset=".35" stop-color="#ffc468" stop-opacity=".25"/><stop offset="1" stop-color="#ffa840" stop-opacity="0"/></radialGradient>
    <radialGradient id="fnSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd890" stop-opacity=".45"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
    <radialGradient id="fnVignette" cx=".5" cy=".5" r=".78"><stop offset=".6" stop-color="#1a1020" stop-opacity="0"/><stop offset="1" stop-color="#1a1020" stop-opacity=".34"/></radialGradient>
  </defs>

  <rect width="1600" height="${HORIZON}" fill="url(#fnSky)"/>
  ${cloudArt}
  <g class="pulse"><circle cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r * 3.4}" fill="url(#fnSun)"/><circle cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r}" fill="#fff3c4"/></g>
  <rect y="${HORIZON}" width="1600" height="${900 - HORIZON}" fill="url(#fnSea)"/>
  ${sunGlints}
  ${waveBand(HORIZON + 40, 5, '#c98f86', 0.45, 9, -2, 36)}
  ${waveBand(HORIZON + 90, 6, '#6f7f96', 0.5, 7.5, -4, -30)}

  ${island()}
  <ellipse class="mist-fin" cx="270" cy="490" rx="470" ry="190" fill="url(#fnMist)"/>
  ${jetty()}
  ${walker()}

  ${waveBand(WATER - 4, 5, '#3f6f8e', 0.55, 6.4, -1, 28)}
  ${boat()}
  ${waveBand(WATER + 6, 6, '#27597a', 0.9, 5.2, -3, -34)}
  ${lampGlints}
  ${waveBand(WATER + 70, 7, '#173f58', 0.9, 7, -5, 40)}

  <rect width="1600" height="900" fill="url(#fnVignette)"/>
</svg>`;
}

const STYLE = `
.mdh-fin { position: fixed; inset: 0; z-index: 18; background: #e8b48a; opacity: 0; pointer-events: none; transition: opacity ${FADE_MS}ms ease; overflow: hidden; font-family: Georgia, 'Times New Roman', serif; }
.mdh-fin[hidden] { display: none; }
.mdh-fin.on { opacity: 1; pointer-events: auto; cursor: pointer; }
.mdh-fin svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.mdh-fin .title { position: absolute; top: 26px; left: 0; right: 0; text-align: center; font-style: italic; letter-spacing: .08em; font-size: clamp(16px, 2.2vw, 26px); color: #fff4d8; text-shadow: 0 2px 10px rgba(30,16,8,.85); opacity: 0; pointer-events: none; }
.mdh-fin.on .title { animation: mdh-fin-title 4.6s ease .7s both; }

/* sempre animado */
.mdh-fin .bob { transform-origin: 0px 0px; animation: mdh-fin-bob 4.4s ease-in-out infinite alternate; }
.mdh-fin .wave { animation: mdh-fin-wave var(--dur) ease-in-out var(--delay) infinite alternate; }
.mdh-fin .cloud { animation: mdh-fin-cloud var(--t) ease-in-out var(--d) infinite alternate; }
.mdh-fin .flick { animation: mdh-fin-flick 1.9s ease-in-out infinite; }
.mdh-fin .glint { transform-box: fill-box; transform-origin: center; animation: mdh-fin-glint 2.6s ease-in-out var(--d) infinite; }
.mdh-fin .pulse { animation: mdh-fin-pulse 5.2s ease-in-out infinite; }
.mdh-fin .pl-scarf { transform-box: fill-box; transform-origin: 100% 20%; animation: mdh-fin-scarf 2.1s ease-in-out infinite alternate; }
.mdh-fin .pl-scarf-r { transform-origin: 0% 20%; animation-direction: alternate-reverse; }

/* etapa 'appear': a névoa se abre e o avô sai dela e anda até o cais */
.mdh-fin .mist-fin { animation: mdh-fin-mist ${APPEAR_S}s ease-out .2s both; }
.mdh-fin .gf-fade { opacity: 0; animation: mdh-fin-gf-in 2.6s ease .8s both; }
.mdh-fin .gf-move { animation: mdh-fin-walk ${APPEAR_S - 1}s cubic-bezier(.35,.1,.45,1) .8s both; }
.mdh-fin .gf-body { animation: mdh-fin-step .8s ease-in-out .8s ${Math.round((APPEAR_S - 1) / 0.8)} alternate; }
.mdh-fin .gf-leg-a { transform-box: fill-box; transform-origin: 50% 0; animation: mdh-fin-leg .8s ease-in-out .8s ${Math.round((APPEAR_S - 1) / 0.8)} alternate; }
.mdh-fin .gf-leg-b { transform-box: fill-box; transform-origin: 50% 0; animation: mdh-fin-leg .8s ease-in-out .8s ${Math.round((APPEAR_S - 1) / 0.8)} alternate-reverse; }

/* trocas de figura entre as etapas */
.mdh-fin .gf-walk, .mdh-fin .pl-stand { transition: opacity .6s ease; }
.mdh-fin .pair-hug, .mdh-fin .pair-side, .mdh-fin .hug-glow { opacity: 0; transition: opacity .8s ease; }
.mdh-fin[data-stage="hug"] .gf-walk, .mdh-fin[data-stage="depart"] .gf-walk,
.mdh-fin[data-stage="hug"] .pl-stand, .mdh-fin[data-stage="depart"] .pl-stand { opacity: 0; }
.mdh-fin[data-stage="hug"] .pair-hug { opacity: 1; }
.mdh-fin[data-stage="hug"] .hug-glow { opacity: 1; transition-duration: 1.4s; }
.mdh-fin[data-stage="depart"] .pair-side { opacity: 1; transition-delay: .3s; }
.mdh-fin .hug-breath { transform-box: fill-box; transform-origin: 50% 100%; }
.mdh-fin[data-stage="hug"] .hug-breath { animation: mdh-fin-breath 3.2s ease-in-out infinite alternate; }
.mdh-fin[data-stage="hug"] .hug-glow { animation: mdh-fin-glow 3.2s ease-in-out infinite alternate; }

/* etapa 'depart': a vela sobe e o barco se afasta rumo ao sol */
.mdh-fin .sail { transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(.04); }
.mdh-fin[data-stage="depart"] .sail { animation: mdh-fin-hoist 2.6s cubic-bezier(.3,.7,.3,1) .6s both; }
.mdh-fin .leave { transform-origin: 0px 0px; }
.mdh-fin[data-stage="depart"] .leave { animation: mdh-fin-leave ${DEPART_S - 2}s cubic-bezier(.45,.05,.35,1) 2s both; }

@keyframes mdh-fin-bob { from { transform: translateY(-3px) rotate(-1.3deg); } to { transform: translateY(4px) rotate(1.3deg); } }
@keyframes mdh-fin-wave { from { transform: translateX(calc(var(--shift) * -1)); } to { transform: translateX(var(--shift)); } }
@keyframes mdh-fin-cloud { from { transform: translateX(calc(var(--dx) * -1)); } to { transform: translateX(var(--dx)); } }
@keyframes mdh-fin-flick { 0%, 100% { opacity: 1; } 18% { opacity: .82; } 37% { opacity: .96; } 58% { opacity: .78; } 81% { opacity: .93; } }
@keyframes mdh-fin-glint { 0%, 100% { opacity: .85; transform: scaleX(1); } 50% { opacity: .35; transform: scaleX(.7); } }
@keyframes mdh-fin-scarf { from { transform: rotate(-7deg); } to { transform: rotate(8deg); } }
@keyframes mdh-fin-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .86; } }
@keyframes mdh-fin-mist { from { opacity: 1; } to { opacity: .08; } }
@keyframes mdh-fin-gf-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes mdh-fin-walk { from { transform: translateX(0); } to { transform: translateX(${WALK_DX}px); } }
@keyframes mdh-fin-step { from { transform: translateY(0); } to { transform: translateY(-2.5px); } }
@keyframes mdh-fin-leg { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }
@keyframes mdh-fin-breath { from { transform: scaleY(1); } to { transform: scaleY(1.012); } }
@keyframes mdh-fin-glow { from { transform: scale(.9); } to { transform: scale(1.12); } }
@keyframes mdh-fin-hoist { from { transform: scaleY(.04); } to { transform: scaleY(1); } }
@keyframes mdh-fin-leave { from { transform: translate(0, 0) scale(1); } to { transform: translate(${LEAVE.dx}px, ${LEAVE.dy}px) scale(${LEAVE.scale}); } }
@keyframes mdh-fin-title { 0% { opacity: 0; transform: translateY(-6px); } 18% { opacity: 1; transform: none; } 78% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .mdh-fin *, .mdh-fin.on .title { animation: none !important; transition: none !important; }
  .mdh-fin .gf-fade { opacity: 1; }
  .mdh-fin .gf-move { transform: translateX(${WALK_DX}px); }
  .mdh-fin .mist-fin { opacity: .08; }
  .mdh-fin[data-stage="depart"] .leave { transform: translate(${LEAVE.dx}px, ${LEAVE.dy}px) scale(${LEAVE.scale}); }
  .mdh-fin[data-stage="depart"] .sail { transform: scaleY(1); }
  .mdh-fin.on .title { opacity: 1; }
}
`;

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export class GrandfatherScene {
  /**
   * @param {{ title?: string, onClick?: () => void }} [options] `onClick`: chamado a cada clique na
   *   cena enquanto ela está aberta (o main.js usa para avançar o diálogo).
   */
  constructor({ title = 'O reencontro', onClick = null } = {}) {
    this.style = document.createElement('style');
    this.style.textContent = STYLE;
    document.head.appendChild(this.style);

    this.root = document.createElement('div');
    this.root.className = 'mdh-fin';
    this.root.dataset.stage = 'appear';
    this.root.hidden = true;
    this.root.innerHTML = `${grandfatherSvg()}<div class="title"></div>`;
    this.root.querySelector('.title').textContent = title;
    document.body.appendChild(this.root);

    this._open = false;
    this._openedAt = 0;
    this._timers = [];
    this._paused = false;
    this._pausedAt = 0;
    this._hideTimer = null;
    this.onClick = onClick;
    this._handleClick = () => {
      if (this._open && typeof this.onClick === 'function') this.onClick();
    };
    this.root.addEventListener('click', this._handleClick);
  }

  get isOpen() {
    return this._open;
  }

  /** Agenda `fn` (os tempos pausam junto do jogo: cada timer guarda quanto falta). */
  _later(fn, ms) {
    const timer = { fn, remaining: ms, startedAt: 0, id: null };
    this._timers.push(timer);
    if (!this._paused) this._arm(timer);
  }

  _arm(timer) {
    timer.startedAt = performance.now();
    timer.id = setTimeout(() => {
      this._timers = this._timers.filter((t) => t !== timer);
      timer.fn();
    }, timer.remaining);
  }

  _clearTimers() {
    for (const t of this._timers) clearTimeout(t.id);
    this._timers = [];
  }

  /** Pausa do jogo: congela os tempos (as animações CSS congelam pela classe `mdh-paused` do body). */
  pause() {
    if (this._paused || !this._open) return;
    this._paused = true;
    this._pausedAt = performance.now();
    for (const t of this._timers) {
      clearTimeout(t.id);
      t.remaining = Math.max(0, t.remaining - (this._pausedAt - t.startedAt));
    }
  }

  /** Retoma depois da pausa: os tempos que faltavam recomeçam de onde pararam. */
  resume() {
    if (!this._paused) return;
    this._paused = false;
    this._openedAt += performance.now() - this._pausedAt; // o tempo parado não conta para a chegada do avô
    for (const t of this._timers) this._arm(t);
  }

  /** Mostra a cena (fade-in) na etapa 'appear': a névoa se abre e o avô começa a andar. */
  open() {
    clearTimeout(this._hideTimer);
    this._clearTimers();
    this._paused = false;
    this._open = true;
    this.root.dataset.stage = 'appear';
    this.root.hidden = false;
    void this.root.offsetWidth; // para a transição de opacidade rodar
    this._openedAt = performance.now();
    this.root.classList.add('on');
  }

  /**
   * Etapa 'hug': espera o avô chegar ao cais (se ainda não chegou), abraça e, HUG_MS depois, chama `onDone`
   * (abra aí as falas do abraço).
   */
  hug(onDone) {
    if (!this._open) {
      onDone?.();
      return;
    }
    const appearMs = reducedMotion() ? 0 : APPEAR_S * 1000;
    const wait = Math.max(0, appearMs - (performance.now() - this._openedAt));
    this._later(() => {
      this.root.dataset.stage = 'hug';
      this._later(() => onDone?.(), reducedMotion() ? 600 : HUG_MS);
    }, wait);
  }

  /** Etapa 'depart': os dois no barco, a vela sobe e o barco parte; chama `onDone` quando termina (feche a cena). */
  depart(onDone) {
    if (!this._open) {
      onDone?.();
      return;
    }
    this.root.dataset.stage = 'depart';
    this._later(() => onDone?.(), reducedMotion() ? 2500 : DEPART_S * 1000);
  }

  /** Esconde a cena (fade-out) e volta à etapa inicial para uma próxima abertura. */
  close() {
    if (!this._open) return;
    this._open = false;
    this._paused = false;
    this._clearTimers();
    this.root.classList.remove('on');
    clearTimeout(this._hideTimer);
    this._hideTimer = setTimeout(() => {
      this.root.hidden = true;
      this.root.dataset.stage = 'appear';
    }, FADE_MS + 50);
  }

  dispose() {
    this._clearTimers();
    clearTimeout(this._hideTimer);
    this.root.removeEventListener('click', this._handleClick);
    this.root.remove();
    this.style.remove();
  }
}

export default GrandfatherScene;