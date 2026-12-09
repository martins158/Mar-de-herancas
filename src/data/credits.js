// src/data/credits.js

/**
 * Textos da tela de final (ui/EndScreen.js). RASCUNHO para o Matheus aprovar:
 * cada item de PAGES é uma "telinha"; a última ganha o botão de jogo livre.
 * Campos de cada página: `title`, `lines` (parágrafos) e, opcional, `links`
 * ([{ label, url }]) e `small` (linha pequena embaixo). Edite à vontade: o
 * EndScreen só lê este arquivo.
 *
 * Uso:
 *   import { END_PAGES, FREE_PLAY_LABEL } from '../data/credits.js';
 */

export const FREE_PLAY_LABEL = 'Jogo livre';

export const END_PAGES = [
  {
    title: 'Obrigado por navegar até aqui',
    lines: [
      'Você seguiu a bússola, ouviu o porto, abriu as garrafas e levou o Dutra de volta para casa. No fim, encontrou o avô.',
      'Obrigado por jogar.',
    ],
  },
  {
    title: 'Sobre o projeto',
    lines: [
      'Mar de Heranças é um projeto independente: feito sem investimento e sem visão de lucro.',
      'Nasceu no curso de computação gráfica, da vontade de contar uma história sobre o que passa de pai para filho, inclusive o silêncio.',
    ],
  },
  {
    title: 'Quem fez',
    lines: [
      'Meu nome é Matheus Martins. Pensei na história e a interface, e construí o jogo aos poucos, uma etapa de cada vez.',
      'Portfólio do Projeto:', 
      'https://github.com/martins158/Mar-de-herancas',
      'https://matheusm.itch.io/mar-de-heranas'
    ],
    // links: [{ label: 'Meu portfólio', url: 'https://...' }, { label: 'Contato', url: 'mailto:...' }],
  },
  {
    title: 'Feito com',
    lines: [
      'JavaScript, three.js e Vite. Os desenhos, os sons e a música são gerados por código.',
    ],
  },
  {
    title: 'O mar continua aí',
    lines: [
      'A história termina, mas o mar não precisa terminar. Navegue, pesque e explore as ilhas sem pressa: não há mais nada a cumprir.',
    ],
  },
];