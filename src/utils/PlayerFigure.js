// src/utils/PlayerFigure.js

/**
 * PlayerFigure
 * O protagonista das cenas em tela cheia (volta ao porto e reencontro com o avô), desenhado em SVG
 * como as outras figuras: formas chapadas e contorno simples. SEM ROSTO (o rosto fica na sombra
 * da aba do chapéu):
 *   - chapéu TRIANGULAR (cone com aba larga), o mesmo do protagonista no 3D e no 2D do começo do jogo;
 *     a aba cai sobre os olhos;
 *   - casaco azul-marinho, metade esquerda mais escura (o sol está sempre à direita nas duas cenas);
 *   - cinto de couro com uma bússola de latão pendurada no quadril;
 *   - luz de contorno quente (#ffd49a) na borda do lado do sol, que separa o corpo do fundo.
 * (O cachecol foi removido.) A altura total mudou só no topo: a cabeça continua em y - 78, raio 11,
 * e a ponta do chapéu chega a y - 113.
 *
 * Uso:
 *   import { playerFigureSvg } from '../utils/PlayerFigure.js';
 *   const svg = playerFigureSvg(x, y);   // pés em (x, y)
 *
 * `{ arms: false }` tira os braços caídos ao lado do corpo (usado no abraço, que desenha os dois braços
 * abraçando; sem isso apareciam quatro). A opção `tail` da versão do cachecol não existe mais (é ignorada).
 * `PLAYER_COAT` é a cor do casaco, para quem desenha os braços do abraço na mesma cor.
 * Para ajustar a cor do chapéu, mexa em HAT, HAT_SHADE, HAT_BAND e HAT_LINE.
 */

export const PLAYER_COAT = '#2f4d7a';

const COAT_SHADE = '#1c3156';
const COAT_LINE = '#131f38';
const SKIN = '#a9754f';
const SKIN_LINE = '#3a2416';
const HAT = '#6a4a2e';
const HAT_SHADE = '#4a321e';
const HAT_BAND = '#c2503a';
const HAT_LINE = '#2a1a0e';
const RIM = '#ffd49a';

/**
 * @param {number} x centro do corpo
 * @param {number} y linha dos pés
 * @param {{ arms?: boolean }} [options] `arms: false` não desenha os braços caídos (o abraço desenha os seus)
 * @returns {string} trecho de SVG (sem a tag <svg>)
 */
export function playerFigureSvg(x, y, { arms = true } = {}) {
  const armsSvg = `
    <path d="M${x - 13} ${y - 58} L${x - 18} ${y - 29} L${x - 12.5} ${y - 28} L${x - 9} ${y - 52} Z" fill="#25416b" stroke="${COAT_LINE}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M${x + 13} ${y - 58} L${x + 18} ${y - 29} L${x + 12.5} ${y - 28} L${x + 9} ${y - 52} Z" fill="${PLAYER_COAT}" stroke="${COAT_LINE}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="${x - 15.5}" cy="${y - 26}" r="3" fill="${SKIN}" stroke="${SKIN_LINE}" stroke-width="1.2"/>
    <circle cx="${x + 15.5}" cy="${y - 26}" r="3" fill="${SKIN}" stroke="${SKIN_LINE}" stroke-width="1.2"/>`;
  const armRim = `
    <path d="M${x + 13.2} ${y - 53} L${x + 16.8} ${y - 31}" stroke="${RIM}" stroke-opacity=".85" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  return `<g class="pl-fig">
    <rect x="${x - 8}" y="${y - 24}" width="7" height="24" rx="2" fill="#262b3b" stroke="#12141f" stroke-width="1.5"/>
    <rect x="${x + 1}" y="${y - 24}" width="7" height="24" rx="2" fill="#262b3b" stroke="#12141f" stroke-width="1.5"/>
    <rect x="${x - 9.5}" y="${y - 7}" width="9" height="7" rx="2" fill="#3b2a1e" stroke="#1d1209" stroke-width="1.5"/>
    <rect x="${x + 0.5}" y="${y - 7}" width="9" height="7" rx="2" fill="#3b2a1e" stroke="#1d1209" stroke-width="1.5"/>
    <path d="M${x - 14} ${y - 20} L${x - 12} ${y - 57} Q${x} ${y - 65} ${x + 12} ${y - 57} L${x + 14} ${y - 20} Z" fill="${PLAYER_COAT}" stroke="${COAT_LINE}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${x - 13.2} ${y - 21} L${x - 11.4} ${y - 56} Q${x - 6} ${y - 62} ${x} ${y - 63} L${x} ${y - 21} Z" fill="${COAT_SHADE}" fill-opacity=".5"/>
    <path d="M${x} ${y - 60} L${x} ${y - 22}" stroke="${COAT_LINE}" stroke-opacity=".8" stroke-width="1.5" fill="none"/>
    ${arms ? armsSvg : ''}
    <rect x="${x - 13.5}" y="${y - 38}" width="27" height="4" fill="#5a3a22" stroke="#2a1a0e" stroke-width="1.2"/>
    <path d="M${x + 8} ${y - 34} L${x + 8} ${y - 31}" stroke="#2a1a0e" stroke-width="1.2"/>
    <circle cx="${x + 8}" cy="${y - 28.5}" r="3.4" fill="#d9b25a" stroke="#6a4a1a" stroke-width="1.2"/>
    <circle cx="${x + 8}" cy="${y - 28.5}" r="1.1" fill="#fff2c0"/>
    <circle cx="${x}" cy="${y - 78}" r="11" fill="${SKIN}" stroke="${SKIN_LINE}" stroke-width="2"/>
    <path d="M${x - 10.5} ${y - 77} Q${x} ${y - 70} ${x + 10.5} ${y - 77} L${x + 10.5} ${y - 82} L${x - 10.5} ${y - 82} Z" fill="#1a1020" fill-opacity=".6"/>
    <path d="M${x - 14} ${y - 84} Q${x - 6} ${y - 97} ${x + 1} ${y - 113} Q${x + 8} ${y - 97} ${x + 14} ${y - 84} Z" fill="${HAT}" stroke="${HAT_LINE}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${x - 14} ${y - 84} Q${x - 6} ${y - 97} ${x + 1} ${y - 113} Q${x - 1} ${y - 97} ${x - 2} ${y - 84} Z" fill="${HAT_SHADE}" fill-opacity=".55"/>
    <path d="M${x - 10.6} ${y - 89} Q${x + 0.5} ${y - 86} ${x + 11.6} ${y - 89} L${x + 13.2} ${y - 85} Q${x} ${y - 82} ${x - 13.2} ${y - 85} Z" fill="${HAT_BAND}" stroke="${HAT_LINE}" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="${x}" cy="${y - 84}" rx="20" ry="4.6" fill="${HAT}" stroke="${HAT_LINE}" stroke-width="2"/>
    <path d="M${x - 19} ${y - 84} Q${x - 10} ${y - 81} ${x} ${y - 80.6} Q${x - 6} ${y - 83} ${x - 8} ${y - 87} Z" fill="${HAT_SHADE}" fill-opacity=".5"/>
    ${arms ? armRim : ''}
    <path d="M${x + 8.6} ${y - 77} Q${x + 11.2} ${y - 74} ${x + 8.8} ${y - 69}" stroke="${RIM}" stroke-opacity=".85" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M${x + 5} ${y - 102} Q${x + 9} ${y - 94} ${x + 11.4} ${y - 89}" stroke="${RIM}" stroke-opacity=".85" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M${x + 15} ${y - 82.5} Q${x + 18} ${y - 83} ${x + 19} ${y - 84.8}" stroke="${RIM}" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  </g>`;
}