// src/data/items.js

/**
 * Itens que o mar "devolve": garrafas com mensagem (marcador "?") e relíquias
 * boiando (marcador "!"). Todos os textos ficam aqui. As garrafas contam o PACTO
 * do avô em pedaços; as relíquias são colecionáveis com uma ou duas linhas de história.
 *
 * Campos:
 *   id        identificador (salvo no GameState.collected)
 *   kind      'bottle' | 'relic'
 *   name      nome no diário
 *   position  [x, z] no mar
 *   after     (opcional) flag da história que libera o item ('note-found')
 *   lean      (opcional, uso futuro) 'tell' | 'silence': peso na escolha do final
 *   art       desenho do item (ui/ItemIcon.js): { shape: 'bottle'|'buoy'|'mug'|'watch'|'hook'|'patch', ...cores }
 *   garrafa:  author, intro, message[] (falas do autor), outro
 *   relíquia: intro (opcional), text (descrição)
 */

import { YOU } from './dialogues.js';
import { POINTS, SEA_BOUNDS } from './story.js';

const BASE_ITEMS = [
  // ------------------------------------------------ antes do bilhete do avô
  {
    id: 'garrafa-raimundo', kind: 'bottle', name: 'Carta de Raimundo', position: [40, 62], lean: 'tell',
    art: { shape: 'bottle', glass: '#6b9a74', seal: 'wax', sealColor: '#a23a2a' },
    author: 'Raimundo',
    intro: 'Uma garrafa lacrada com cera. Dentro, uma folha de caderno dobrada em quatro.',
    message: [
      '"Iracema, se isto chegar até você: a luz existe. Eu não menti. Só não podia contar. Fiz uma promessa."',
      '"Não apague o lampião. Eu enxergo ele daqui. — Raimundo"',
    ],
    outro: 'Dona Iracema vai querer saber disso. Se eu tiver coragem de contar.',
  },
  {
    id: 'garrafa-davi', kind: 'bottle', name: 'Carta de Davi', position: [150, 170], lean: 'tell',
    art: { shape: 'bottle', glass: '#7fa6b8', seal: 'cork', paper: '#f6f0dc', scribble: true },
    author: 'Davi',
    intro: 'A letra é de criança, cheia de rasuras. A data foi riscada.',
    message: [
      '"Pai, achei seu caderno. Vou até a luz buscar o senhor. A mãe não precisa saber."',
      '"Se eu demorar, não fique bravo. — Davi"',
    ],
    outro: 'O menino de Dona Iracema. Ele chegou até aqui.',
  },
  {
    id: 'reliquia-boia', kind: 'relic', name: 'Boia de cortiça', position: [-30, 70],
    art: { shape: 'buoy' },
    text: 'Cortiça gasta pelo sal, com duas letras queimadas a ferro: T.B. Ainda flutua, teimosa.',
  },
  {
    id: 'reliquia-caneca', kind: 'relic', name: 'Caneca esmaltada', position: [60, -60],
    art: { shape: 'mug' },
    text: 'Esmalte lascado e um resto de café seco no fundo. Alguém bebeu ali há pouco, ou há muito tempo. O mar não conta.',
  },

  // ------------------------------------------------- depois do bilhete (rota)
  {
    id: 'garrafa-tobias', kind: 'bottle', name: 'O pacto', position: [166, 40], after: 'note-found', lean: 'silence',
    art: { shape: 'bottle', glass: '#4f7a5a', seal: 'wax', sealColor: '#7a2d1c', mark: true, paper: '#eadcb6' },
    author: 'Tobias',
    intro: 'O lacre tem a mesma marca do bilhete do vovô.',
    message: [
      '"Quinta-feira. Cinco barcos, cinco juramentos: pescar só o que a casa come. E ninguém conta onde fica a ilha. Nem pra mulher, nem pra filho."',
      '"Se um dia eu falhar com isso, que o mar me cobre. — T. Barbosa"',
    ],
    outro: 'Cinco barcos. O vovô, e quem mais?',
  },
  {
    id: 'reliquia-relogio', kind: 'relic', name: 'Relógio de bolso', position: [190, 8], after: 'note-found',
    art: { shape: 'watch' },
    text: 'Parado às 4h12. Na tampa, um nome riscado que não dá mais pra ler.',
  },
  {
    id: 'garrafa-dutra', kind: 'bottle', name: 'Carta de Dutra', position: [212, -22], after: 'note-found', lean: 'tell',
    art: { shape: 'bottle', glass: '#8fb0a0', seal: 'cork', paper: '#e6d6aa', torn: true },
    author: 'Dutra',
    intro: 'Papel de carta de navegação, rasgado nas bordas. A tinta ainda não desbotou.',
    message: [
      '"A quem encontrar: o Esperança II está à deriva, a leste do cabo. Dois de nós sobraram."',
      '"Quebramos o pacto por fome e o mar cobrou. Perdoem. — Dutra"',
    ],
    outro: 'À deriva, a leste. Tem gente viva lá.',
  },
  {
    id: 'reliquia-anzol', kind: 'relic', name: 'Anzol de ouro', position: [236, -40], after: 'note-found',
    art: { shape: 'hook' },
    text: 'Ouro de verdade, gasto de tanto uso. Quem pesca com ouro não pesca por fome.',
  },
  {
    id: 'reliquia-retalho', kind: 'relic', name: 'Retalho de vela', position: [200, -60], after: 'note-found',
    art: { shape: 'patch' },
    intro: 'Esse remendo cruzado... eu conheço esse ponto.',
    text: 'É igual ao remendo da vela do seu barco. Mesmo ponto. Mesma mão.',
  },
  {
    id: 'garrafa-norte', kind: 'bottle', name: 'Carta do Porto do Norte', position: [250, -70], after: 'note-found', lean: 'tell',
    art: { shape: 'bottle', glass: '#a8b8a0', seal: 'tar', paper: '#d8cfb4', ink: '#222222' },
    author: 'Uma mãe do Norte',
    intro: 'Escrita com carvão, num pedaço de saco de farinha.',
    message: [
      '"Aqui no Porto do Norte o mar também fechou. Dizem que vocês guardaram alguma coisa."',
      '"Se for verdade, dividam. Pelo amor de Deus."',
    ],
    outro: 'Não era só o nosso porto. Quantos mais?',
  },
];

// ---------------------------------------------------------------- espalhamento aleatório
/**
 * Onde cada item boia é SORTEADO ao abrir o jogo, bem espalhado pelo mar. Regras:
 *   - os itens de antes do bilhete caem na zona EARLY, os de depois (`after`) na zona LATE;
 *     o Dutra tem zona própria (a carta diz "a leste do cabo", onde fica o naufrágio);
 *   - nunca a menos de `minGap` um do outro (cada item escolhe, entre `candidates` pontos
 *     válidos, o mais afastado dos que já foram postos);
 *   - nunca dentro de um aro/ilha de POINTS (raio + `clearance`), da ilha do porto (`harbor`)
 *     nem da parede invisível (SEA_BOUNDS menos `edge`).
 * A semente fica em localStorage: o mapa é o mesmo ao recarregar o save (produção). Em `npm run dev`
 * (sem ?manter) e com ?novo ele sorteia de novo a cada carga. Se nenhum arranjo couber, usa as
 * posições fixas de BASE_ITEMS. Para desligar: SCATTER.enabled = false.
 */
export const SCATTER = {
  enabled: true,
  minGap: 85, // distância mínima entre dois itens (u)
  edge: 22, // folga da parede invisível (u)
  clearance: 30, // folga além do raio de cada aro/ilha (u)
  candidates: 12, // pontos válidos testados por item (fica o mais afastado dos outros)
  harbor: { x: -51, z: -9, r: 80 }, // ilha do porto e o cais (círculo de exclusão)
  early: { x: [10, 205], z: [-120, 190] },
  late: { x: [60, 325], z: [-160, 190] },
  zones: { 'garrafa-dutra': { x: [175, 325], z: [-160, 120] } },
};

const SEED_KEY = 'mardeherancas:itemseed';

function isDev() {
  try {
    return !!import.meta.env.DEV;
  } catch {
    return false;
  }
}

function newSeed() {
  return ((Math.random() * 4294967296) >>> 0) || 1;
}

/** Semente guardada (mapa estável entre recargas) ou nova (dev, ?novo, primeira vez). */
function loadSeed() {
  try {
    const params = new URLSearchParams(globalThis.location?.search ?? '');
    const fresh = params.has('novo') || (isDev() && !params.has('manter'));
    let seed = fresh ? 0 : Number(globalThis.localStorage?.getItem(SEED_KEY));
    if (!seed) {
      seed = newSeed();
      globalThis.localStorage?.setItem(SEED_KEY, String(seed));
    }
    return seed;
  } catch {
    return newSeed();
  }
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function zoneOf(item, cfg) {
  const z = cfg.zones[item.id] ?? (item.after ? cfg.late : cfg.early);
  const lo = (a, b) => Math.max(a, b);
  const hi = (a, b) => Math.min(a, b);
  return {
    x: [lo(z.x[0], SEA_BOUNDS.minX + cfg.edge), hi(z.x[1], SEA_BOUNDS.maxX - cfg.edge)],
    z: [lo(z.z[0], SEA_BOUNDS.minZ + cfg.edge), hi(z.z[1], SEA_BOUNDS.maxZ - cfg.edge)],
  };
}

function exclusions(cfg) {
  const list = POINTS.map((p) => ({ x: p.position[0], z: p.position[2], r: (p.radius ?? 15) + cfg.clearance }));
  list.push(cfg.harbor);
  return list;
}

/**
 * Sorteia uma posição [x, z] para cada item. Devolve { id: [x, z] } ou null se não coube
 * (exportada para teste).
 */
export function scatterItems(items, rand, cfg = SCATTER, gapScale = 1) {
  const gap = cfg.minGap * gapScale;
  const blocked = exclusions(cfg);
  const placed = [];
  const result = {};
  const zones = new Map(items.map((i) => [i.id, zoneOf(i, cfg)]));
  const area = (id) => (zones.get(id).x[1] - zones.get(id).x[0]) * (zones.get(id).z[1] - zones.get(id).z[0]);
  const order = [...items].sort((a, b) => area(a.id) - area(b.id)); // os mais apertados primeiro

  for (const item of order) {
    const zone = zones.get(item.id);
    const valid = [];
    for (let tries = 0; tries < 400 && valid.length < cfg.candidates; tries++) {
      const x = zone.x[0] + rand() * (zone.x[1] - zone.x[0]);
      const z = zone.z[0] + rand() * (zone.z[1] - zone.z[0]);
      if (blocked.some((b) => Math.hypot(x - b.x, z - b.z) < b.r)) continue;
      const nearest = placed.reduce((m, p) => Math.min(m, Math.hypot(x - p[0], z - p[1])), Infinity);
      if (nearest < gap) continue;
      valid.push({ x, z, nearest });
    }
    if (!valid.length) return null;
    const best = valid.reduce((a, b) => (b.nearest > a.nearest ? b : a));
    const pick = placed.length ? best : valid[0]; // o primeiro item é puro sorteio
    const pos = [Math.round(pick.x), Math.round(pick.z)];
    placed.push(pos);
    result[item.id] = pos;
  }
  return result;
}

/** Aplica o sorteio (com tentativas e, no fim, a folga reduzida); sem solução, devolve os itens como estão. */
export function applyScatter(items, seed, cfg = SCATTER) {
  if (!cfg.enabled) return items;
  const rand = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const scale = attempt < 40 ? 1 : attempt < 70 ? 0.8 : 0.6;
    const spots = scatterItems(items, rand, cfg, scale);
    if (spots) return items.map((i) => ({ ...i, position: spots[i.id] }));
  }
  console.warn('[items] não coube um arranjo aleatório; usando as posições fixas de data/items.js');
  return items;
}

export const SEA_ITEMS = applyScatter(BASE_ITEMS, loadSeed());

export const ITEMS_BY_ID = Object.fromEntries(SEA_ITEMS.map((i) => [i.id, i]));

/** Cena de diálogo (caixa embaixo) de um item. Hoje sem uso no main.js: garrafas usam BottleScene e relíquias ItemCard. */
export function itemScene(item) {
  if (item.kind === 'bottle') {
    return {
      name: 'Garrafa',
      lines: [
        { speaker: YOU, text: item.intro },
        ...item.message.map((text) => ({ speaker: item.author, text })),
        { speaker: YOU, text: item.outro },
      ],
    };
  }
  return {
    name: 'Relíquia',
    lines: [
      { speaker: YOU, text: item.intro ?? 'Algo boia por aqui. Eu puxo para dentro do barco.' },
      { speaker: item.name, text: item.text },
    ],
  };
}

/** Texto para o diário. */
export function itemJournalText(item) {
  return item.kind === 'bottle' ? item.message.join('\n\n') : item.text;
}

export default SEA_ITEMS;