// src/utils/PlayerFigure.js

/**
 * PlayerFigure
 * O protagonista das cenas em tela cheia (volta ao porto e reencontro com o avô), desenhado em SVG
 * como as outras figuras: formas chapadas e contorno simples. Antes era uma barra azul escura; agora
 * tem silhueta própria, SEM ROSTO (o rosto fica na sombra da touca):
 *   - touca escura com bainha clara, que desce sobre os olhos;
 *   - cachecol vermelho-bandeira (mesma cor da flâmula do mastro), com a ponta solta que balança;
 *   - casaco azul-marinho, metade esquerda mais escura (o sol está sempre à direita nas duas cenas);
 *   - cinto de couro com uma bússola de latão pendurada no quadril;
 *   - luz de contorno quente (#ffd49a) na borda do lado do sol, que separa o corpo do fundo.
 * A altura é a de antes (cabeça em y - 78, raio 11), então entra no lugar da barra sem mexer no resto.
 *
 * Uso:
 *   import { playerFigureSvg } from '../utils/PlayerFigure.js';
 *   const svg = playerFigureSvg(x, y);                       // pés em (x, y), ponta do cachecol para a esquerda
 *   const svg = playerFigureSvg(x, y, { tail: 'right' });    // ponta do cachecol para a direita (ex.: no abraço)
 *
 * A ponta do cachecol tem a classe `pl-scarf` (e `pl-scarf-r` quando vai para a direita): a cena que usa
 * a figura anima essa classe no próprio CSS (ver `mdh-fin-scarf` e `mdh-home-scarf`). Sem CSS, fica parada.
 * `PLAYER_COAT` é a cor do casaco, para quem desenha os braços do abraço na mesma cor.
 */

export const PLAYER_COAT = '#2f4d7a';

const COAT_SHADE = '#1c3156';
const COAT_LINE = '#131f38';
const SCARF = '#c2503a';
const SCARF_LINE = '#5a1d12';
const SKIN = '#a9754f';
const SKIN_LINE = '#3a2416';
const CAP = '#232a40';
const CAP_BAND = '#56648a';
const CAP_LINE = '#10162a';
const RIM = '#ffd49a';

/**
 * @param {number} x centro do corpo
 * @param {number} y linha dos pés
 * @param {{ tail?: 'left'|'right' }} [options] lado para onde vai a ponta solta do cachecol
 * @returns {string} trecho de SVG (sem a tag <svg>)
 */
export function playerFigureSvg(x, y, { tail = 'left' } = {}) {
  const d = tail === 'right' ? 1 : -1;
  const tailClass = tail === 'right' ? 'pl-scarf pl-scarf-r' : 'pl-scarf';
  return `<g class="pl-fig">
    <path class="${tailClass}" d="M${x + d * 5} ${y - 62} Q${x + d * 21} ${y - 61} ${x + d * 28} ${y - 46} Q${x + d * 19} ${y - 53} ${x + d * 8} ${y - 54} Z" fill="${SCARF}" stroke="${SCARF_LINE}" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="${x - 8}" y="${y - 24}" width="7" height="24" rx="2" fill="#262b3b" stroke="#12141f" stroke-width="1.5"/>
    <rect x="${x + 1}" y="${y - 24}" width="7" height="24" rx="2" fill="#262b3b" stroke="#12141f" stroke-width="1.5"/>
    <rect x="${x - 9.5}" y="${y - 7}" width="9" height="7" rx="2" fill="#3b2a1e" stroke="#1d1209" stroke-width="1.5"/>
    <rect x="${x + 0.5}" y="${y - 7}" width="9" height="7" rx="2" fill="#3b2a1e" stroke="#1d1209" stroke-width="1.5"/>
    <path d="M${x - 14} ${y - 20} L${x - 12} ${y - 57} Q${x} ${y - 65} ${x + 12} ${y - 57} L${x + 14} ${y - 20} Z" fill="${PLAYER_COAT}" stroke="${COAT_LINE}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${x - 13.2} ${y - 21} L${x - 11.4} ${y - 56} Q${x - 6} ${y - 62} ${x} ${y - 63} L${x} ${y - 21} Z" fill="${COAT_SHADE}" fill-opacity=".5"/>
    <path d="M${x} ${y - 60} L${x} ${y - 22}" stroke="${COAT_LINE}" stroke-opacity=".8" stroke-width="1.5" fill="none"/>
    <path d="M${x - 13} ${y - 58} L${x - 18} ${y - 29} L${x - 12.5} ${y - 28} L${x - 9} ${y - 52} Z" fill="#25416b" stroke="${COAT_LINE}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M${x + 13} ${y - 58} L${x + 18} ${y - 29} L${x + 12.5} ${y - 28} L${x + 9} ${y - 52} Z" fill="${PLAYER_COAT}" stroke="${COAT_LINE}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="${x - 15.5}" cy="${y - 26}" r="3" fill="${SKIN}" stroke="${SKIN_LINE}" stroke-width="1.2"/>
    <circle cx="${x + 15.5}" cy="${y - 26}" r="3" fill="${SKIN}" stroke="${SKIN_LINE}" stroke-width="1.2"/>
    <rect x="${x - 13.5}" y="${y - 38}" width="27" height="4" fill="#5a3a22" stroke="#2a1a0e" stroke-width="1.2"/>
    <path d="M${x + 8} ${y - 34} L${x + 8} ${y - 31}" stroke="#2a1a0e" stroke-width="1.2"/>
    <circle cx="${x + 8}" cy="${y - 28.5}" r="3.4" fill="#d9b25a" stroke="#6a4a1a" stroke-width="1.2"/>
    <circle cx="${x + 8}" cy="${y - 28.5}" r="1.1" fill="#fff2c0"/>
    <path d="M${x - 10} ${y - 60} Q${x} ${y - 54} ${x + 10} ${y - 60} L${x + 9.5} ${y - 67} Q${x} ${y - 62} ${x - 9.5} ${y - 67} Z" fill="${SCARF}" stroke="${SCARF_LINE}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="${x}" cy="${y - 78}" r="11" fill="${SKIN}" stroke="${SKIN_LINE}" stroke-width="2"/>
    <path d="M${x - 10.5} ${y - 77} Q${x} ${y - 70} ${x + 10.5} ${y - 77} L${x + 10.5} ${y - 80} L${x - 10.5} ${y - 80} Z" fill="#1a1020" fill-opacity=".6"/>
    <path d="M${x - 11.5} ${y - 80} Q${x - 12} ${y - 96} ${x} ${y - 96} Q${x + 12} ${y - 96} ${x + 11.5} ${y - 80} Z" fill="${CAP}" stroke="${CAP_LINE}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="${x - 12.5}" y="${y - 83}" width="25" height="6" rx="3" fill="${CAP_BAND}" stroke="${CAP_LINE}" stroke-width="1.8"/>
    <path d="M${x + 13.2} ${y - 53} L${x + 16.8} ${y - 31}" stroke="${RIM}" stroke-opacity=".85" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M${x + 8.6} ${y - 84} Q${x + 11.2} ${y - 78} ${x + 8.8} ${y - 71}" stroke="${RIM}" stroke-opacity=".85" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M${x + 7.5} ${y - 93} Q${x + 10.4} ${y - 90} ${x + 10.2} ${y - 86}" stroke="${RIM}" stroke-opacity=".8" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  </g>`;
}