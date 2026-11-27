// src/data/story.js

/**
 * História e progressão do jogo (textos e metas num lugar só).
 *
 * Etapas da campanha (por enquanto):
 *   1. PRIMEIRA BOIA: pescar FISH_GOAL peixes (1 do tutorial/treino + 2 por conta própria).
 *      Achados (bota, remo...) não contam.
 *   2. No último peixe aparece o BILHETE DO AVÔ (cena abaixo); a bússola acorda
 *      e passa a apontar para o próximo ponto (o naufrágio, liberado pela flag 'note-found').
 *      Só o ponto ATUAL tem aro e luz: o das outras etapas fica apagado (ver applyStage no main.js).
 *   3. NAUFRÁGIO E RESGATE: depois do bilhete aparece o Esperança II à deriva (luz de
 *      socorro vermelha). A bússola aponta para ele; ficar quase parado dentro do aro
 *      por RESCUE.holdTime s resgata o Capitão Dutra (flag 'dutra-rescued'): cena longa
 *      (o avô, o pacto, a ilha), Dutra passa a viajar no barco e a bússola passa para a ilha
 *      (a ilha, o aro e a luz dela só aparecem agora).
 *   4. A ILHA DA LANTERNA (Sprint 6): chegar ao aro abre a cena de chegada (flag 'island-reached');
 *      a cabana do avô (flag 'cabin-read') tem o diário e o segredo; a água da ilha tem os
 *      peixes lendários (pescar aqui marca a flag 'island-fished'; ainda sem efeito: pesa no final).
 *   5. A VOLTA PARA CASA (Sprint 7, começo): lida a cabana ('cabin-read'), o Dutra pede para voltar ao porto
 *      (cena `dutraHome`, flag 'dutra-home'); a bússola passa para o ponto 'porto-casa'; chegar lá com ele
 *      a bordo abre a cena `homecoming` (animação do cais em ui/HomecomingScene.js) e marca 'home-returned'.
 *      O desfecho (os 3 finais) ainda não existe: o objetivo só diz que falta decidir o que contar.
 *   6. A ILHA FINAL E O REENCONTRO (Sprint 10, RASCUNHO): depois de 'home-returned' o Dutra fica no porto e a
 *      bússola passa para o ponto 'ilha-final' (aro e luz pálida). Chegar lá abre a cena `finalArrival`
 *      (flag 'final-reached'); pescando FINAL_FISH_GOAL peixes na água da ilha (flags 'final-fish-1'...) o avô
 *      aparece: cena animada ui/GrandfatherScene.js com as falas `grandfather` (ele chega) e `grandfatherHug`
 *      (o abraço); depois o barco parte com os dois (flag 'grandfather-met').
 *
 * REFORMULAÇÃO (pescaria com dificuldade crescente; ver FishingSystem, data/fish.js e o main.js):
 *   - NAUFRÁGIO: a estrutura estranha também é um ponto de pesca. Pescando ali, no meio da espera surge a cena
 *     `wreckCry` ("me ajude, por favor!"), a pesca é interrompida (flag 'wreck-cry') e só então começa a barra de
 *     ficar parado para resgatar o Dutra.
 *   - CABANA: trancada até o jogador "alimentar a casa" (CABIN_FISH_GOAL peixes comuns/incomuns na água da ilha,
 *     spot 'ilha-lanterna'); sem eles, interagir toca `cabinLocked`. Depois de ler a cabana a água passa a ter só
 *     os lendários ('ilha-lanterna-lenda'): a tentação do pacto, que marca 'island-fished'.
 *   - VOLTA AO PORTO: a cena `homecoming` só abre perto do cais (HOME_ARRIVAL_RADIUS), não na borda do aro.
 *   - ILHA FINAL (ilha do avô): 3 peixes de raridade crescente e o último é sempre lendário (o avô o dá: herança).
 *   - JOGO LIVRE ('free-play'): o oceano inteiro é pescável, com todas as espécies sorteadas por raridade.
 *
 * O mar não é aberto 100%: SEA_BOUNDS é uma parede invisível (systems/SeaBounds.js) e,
 * perto dela, o jogo mostra SEA_MESSAGES.wrongWay.
 *
 * Uso: import { FISH_GOAL, FINAL_FISH_GOAL, CABIN_FISH_GOAL, HOME_ARRIVAL_RADIUS, POINTS, RESCUE, SEA_BOUNDS, SEA_MESSAGES, SCENES, OBJECTIVES } from './data/story.js';
 */

/** Quantos peixes (de verdade) liberam o próximo ponto. */
export const FISH_GOAL = 3;

/** Quantos peixes (de verdade) o jogador pesca na água da ilha final antes de o avô aparecer. */
export const FINAL_FISH_GOAL = 3;

/** Quantos peixes (comuns/incomuns, "o que a casa come") pescados na água da Ilha da Lanterna destrancam a cabana. */
export const CABIN_FISH_GOAL = 3;

/** Distância (u) do centro do ponto 'porto-casa' (ao lado do cais) para a cena da volta abrir: bem mais perto que o aro. */
export const HOME_ARRIVAL_RADIUS = 6;

/**
 * Pontos de interesse do mar (aros). `position` = [x, y, z]; `beacon` = luz
 * distante (só a Ilha da Lanterna). `active: false` = só aparece depois de liberado.
 */
export const POINTS = [
  { id: 'primeira-boia', name: 'Primeira Boia', position: [100, 0, 110], active: true },
  { id: 'ilha-lanterna', name: 'Ilha da Lanterna', position: [280, 0, -100], radius: 34, beacon: true, active: false },
  // o naufrágio (world/Shipwreck.js desenha o casco no centro do aro)
  { id: 'esperanca-ii', name: 'Esperança II', position: [250, 0, 30], radius: 14, active: false },
  // a volta para casa: o aro fica ao lado do cais do porto (onde o barco nasce); só aparece depois do pedido do Dutra
  { id: 'porto-casa', name: 'Porto', position: [0, 0, 0], radius: 16, active: false },
  // a ilha final (world/FinalIsland.js desenha a ilha no centro do aro): só aparece depois da volta ao porto.
  // `color` = tom pálido do aro e da luz (as outras são douradas). x >= -1 para a parede do mar não passar de -51.
  { id: 'ilha-final', name: 'A Ilha Final', position: [30, 0, -150], radius: 30, beacon: true, color: 0xcfe6ff, active: false },
];

/** Regra do resgate (systems/RescueSystem.js): segundos parado dentro do aro e velocidade máxima (u/s) que ainda conta como parado. */
export const RESCUE = { holdTime: 3.5, maxSpeed: 1.3 };

/**
 * Limites do mar (parede invisível): retângulo no plano XZ. minX = -51 é o centro da ilha do porto,
 * então não dá para ir para trás dela. O main.js ainda aumenta isto, se preciso, para caberem
 * todos os pontos e itens. `warn` = a que distância (u) da parede o aviso aparece.
 */
export const SEA_BOUNDS = { minX: -51, maxX: 335, minZ: -170, maxZ: 200, warn: 14 }; // maxZ 200: a garrafa do Davi fica em z = 170

/** Avisos do mar. */
export const SEA_MESSAGES = {
  wrongWay: 'Rumo errado: não há nada por aqui. Volte e siga a bússola.',
};

const YOU = 'Você';

/** Cenas de diálogo (caixa embaixo). `speaker` padrão = `name`. */
export const SCENES = {
  // último peixe da meta: um anzol antigo com um bilhete amarrado
  note: {
    name: 'Bilhete',
    lines: [
      { speaker: YOU, text: 'Tem algo preso na boca dele... um anzol. Velho, enferrujado. E um pedaço de pano encerado amarrado na linha.' },
      { speaker: YOU, text: 'Essa letra. Eu conheço esse jeito de fazer o "g". É do vovô.' },
      { text: '"Se está lendo isto, aprendeu a esperar. Já é metade do caminho."' },
      { text: '"Pesque só o que a casa come. Nunca o que o mar guarda. Quem esquecer isso, não volta."' },
      { text: '"A luz que nunca apaga fica onde o mar escurece. Siga a bússola. E não conte pra ninguém. Ainda."' },
      { speaker: YOU, text: 'A agulha da bússola girou. Ela quer ir mais longe.' },
    ],
  },

  // o naufrágio: toca no meio da pesca ali (FishingSystem.onWait). Em seguida a pesca é interrompida
  // e começa a barra de ficar parado (RescueSystem). RASCUNHO em tom grave.
  wreckCry: {
    name: 'Naufrágio',
    lines: [
      { speaker: 'Voz rouca', text: 'Ajuda... por favor... AJUDA!' },
      { speaker: YOU, text: 'A vara quase escapa da minha mão. Aquela estrutura não é uma pedra, nem um tronco. É um casco partido, e há alguém no mastro.' },
      { speaker: YOU, text: 'Recolho a linha. Preciso chegar perto e ficar firme: se o barco balançar, ele escorrega.' },
    ],
  },

  // a cabana trancada: toca ao interagir antes de pescar CABIN_FISH_GOAL peixes na água da ilha
  cabinLocked: {
    name: 'Cabana',
    lines: [
      { speaker: YOU, text: 'A porta não cede. No batente há um anzol pendurado e um pano encerado, com a letra do vovô.' },
      { speaker: YOU, text: '"Pesque só o que a casa come." Peixe comum, de panela. Os da lenda ficam onde estão.' },
      { speaker: YOU, text: 'Alimentar a casa primeiro. Eu sei esperar.' },
    ],
  },

  // resgate do Capitão Dutra (RASCUNHO em tom grave: o Matheus aprova ou muda; ver o handoff).
  // Falas sem `speaker` são do Dutra; as do jogador usam YOU. Frases curtas, pouca metáfora, silêncio.
  rescue: {
    name: 'Capitão Dutra',
    lines: [
      { speaker: YOU, text: 'O vulto preso ao mastro quebrado, enrolado num cobertor, já gastou a voz que tinha. Eu o puxo para dentro do barco antes que a próxima onda venha.' },
      { text: 'Água.' },
      { speaker: YOU, text: 'Dou o cantil. Ele bebe sem pressa, como quem aprendeu quanto custa cada gole.' },
      { text: 'Esse remendo na sua vela. Conheço a mão que fez. Você é neto do Tobias.' },
      { speaker: YOU, text: 'Era meu avô. O senhor o conhecia?' },
      { text: 'Fui um dos cinco que ele juntou. Dutra, capitão do Esperança II. Saímos em dois. O Nilo não passou da terceira noite. Fiquei sozinho com ele, e depois sem ele.' },
      { text: 'Foi numa quinta-feira. Cinco barcos, cinco juramentos. Pescar só o que a casa come. Nunca contar onde fica a ilha. Nem pra mulher. Nem pra filho.' },
      { speaker: YOU, text: 'A garrafa do pacto. Então é verdade.' },
      { text: 'A ilha é o berçário. Todo peixe que chegou ao nosso porto nasceu lá. Seu avô descobriu e escondeu. Não por avareza. Porque sabia que, se soubessem, esvaziavam.' },
      { text: 'O pacto aguentou trinta anos. Depois o porto passou fome. Fui eu o primeiro a lançar rede lá dentro.' },
      { text: 'Disse a mim mesmo que era só uma vez. É o que todo mundo diz.' },
      { speaker: YOU, text: 'E o Raimundo? E o Davi?' },
      { text: 'Raimundo era um dos cinco. Calou até o fim. O fim veio do mesmo jeito.' },
      { text: 'O menino... uma noite vi um barquinho passando rumo à luz. Pequeno demais para aquele mar. Eu vi. E não gritei.' },
      { speaker: YOU, text: 'Fico sem palavra. Dona Iracema acende o lampião toda noite. Ela ainda espera.' },
      { text: 'Então ela acende uma luz para um mar que não devolve. E foi a gente que ensinou esse porto a esperar calado.' },
      { speaker: YOU, text: 'Eu só quero trazer alguma coisa de volta para o porto.' },
      { text: 'Foi o que eu quis também. Cuidado com o que o querer faz da gente. Me leve até lá. Devo isso ao seu avô. Calar ou contar é seu. Eu escolhi uma vez, e ainda estou pagando.' },
      { speaker: YOU, text: 'A agulha da bússola gira de novo. Dutra se encolhe no banco e não diz mais nada. O barco segue mais pesado do que veio.' },
    ],
  },

  // chegada à ilha com o Dutra a bordo (RASCUNHO em tom grave). O Dutra fica no barco: papel provisório.
  islandDutra: {
    name: 'Ilha da Lanterna',
    lines: [
      { speaker: YOU, text: 'A luz sobe de uma torre baixa, de pedra escura. Embaixo, uma praia estreita, um cais curto e uma cabana. Nenhum outro barco. Ninguém.' },
      { speaker: 'Capitão Dutra', text: 'Faz muito tempo que não vejo isso de perto.' },
      { speaker: YOU, text: 'Ele não olha para a ilha. Olha para as próprias mãos.' },
      { speaker: 'Capitão Dutra', text: 'Não é a ilha que pesa, rapaz. É o que eu tirei dela.' },
      { speaker: YOU, text: 'O mar em volta está parado. Parado demais, como se prendesse o fôlego.' },
      { speaker: 'Capitão Dutra', text: 'Aqui ele se acalma sozinho. Seu avô dizia que era respeito. Nunca soube de quem.' },
      { speaker: YOU, text: 'Eu vim pelo porto. Agora que estou aqui, não sei se quero saber o que ele deixou naquela cabana.' },
      { speaker: 'Capitão Dutra', text: 'Vá. Eu espero no barco. Já fiz minha parte aqui, e foi a pior.' },
    ],
  },

  // a cabana do avô: o diário e o segredo (RASCUNHO em tom grave; o Matheus aprova ou muda).
  // Fala sem `speaker` = o diário do avô (nome da cena); as do jogador usam YOU.
  cabin: {
    name: 'Diário do avô',
    lines: [
      { speaker: YOU, text: 'A tranca estala sozinha e a porta cede: a casa comeu, e agora me deixa entrar. Dentro, uma mesa, um catre, uma lamparina apagada. E um caderno de capa de lona, aberto, como se ele tivesse acabado de sair.' },
      { speaker: YOU, text: 'Reconheço o "g" antes de ler qualquer palavra.' },
      { text: '"Achei a ilha por erro, numa noite sem lua. A luz já estava acesa. Não havia ninguém. Não perguntei quem a acende. Tive medo da resposta."' },
      { text: '"Todo peixe do nosso porto nasce nesta água. Contei por três anos antes de acreditar. O que a rede leva daqui, o mar não repõe."' },
      { text: '"Por isso o pacto. Não é segredo por vergonha. É segredo porque quem sabe, quer. E quem quer, leva."' },
      { text: '"Escrevi a regra: só o que a casa come. Nenhum peixe a mais, nem para vender, nem para salvar um vizinho. Sei o que isso custa. Carrego sozinho."' },
      { text: '"Se você leu até aqui, o mar deixou você chegar. Não sei se é um convite ou um aviso."' },
      { text: '"Não vou dizer o que fazer. Só peço que decida sabendo o preço."' },
      { speaker: YOU, text: 'Fecho o caderno. Calar custa o porto. Contar custa a ilha. Eu só queria ajudar. Agora preciso saber o que ajudar quer dizer.' },
      { speaker: YOU, text: 'Lá fora a água está parada, cheia do que o porto nunca viu. Três peixes alimentaram a casa. O pacto diz que o resto o mar guarda. Ninguém vai me impedir de lançar a linha de novo.' },
    ],
  },

  // o Dutra pede para voltar (RASCUNHO em tom grave, para o Matheus aprovar). Toca logo depois do diário.
  // Fala sem `speaker` = a do Dutra (nome da cena); as do jogador usam YOU.
  // Fatos novos (não aprovados): o Dutra não pisa no porto há muito tempo, quer contar à Iracema o que viu e não sabe quanto tempo lhe resta.
  dutraHome: {
    name: 'Capitão Dutra',
    lines: [
      { speaker: YOU, text: 'Fecho a porta da cabana. O caderno fica onde estava. Ele escreveu para quem chegasse, não para quem levasse.' },
      { speaker: YOU, text: 'No barco, o Dutra não olha para a torre. Olha para a água, na direção do porto.' },
      { text: 'Leu tudo?' },
      { speaker: YOU, text: 'Li.' },
      { text: 'Ele não escreveu o meu nome. Nem o do Nilo. Quem carrega sozinho não aponta ninguém.' },
      { text: 'Rapaz. Me leve para casa.' },
      { speaker: YOU, text: 'Para o porto? Lá ninguém sabe que o senhor está vivo.' },
      { text: 'Tem uma mulher que acende um lampião todo fim de tarde. Eu vi o que ela perdeu passar por mim e fiquei calado. Quero dizer isso olhando para ela. O mar já ouviu demais de mim.' },
      { text: 'Não sei quanto tempo me sobra. Não quero gastar o resto aqui.' },
      { speaker: YOU, text: 'A ilha fica para trás, com a luz acesa. Ninguém a acendeu agora. Viro a proa para casa.' },
    ],
  },

  // a chegada ao cais, por cima da animação de ui/HomecomingScene.js (RASCUNHO em tom grave).
  // O jogador chega com o Dutra a bordo; a Iracema espera com o lampião. Sem `speaker` = o Dutra.
  homecoming: {
    name: 'Capitão Dutra',
    lines: [
      { speaker: YOU, text: 'O porto aparece menor do que eu lembrava. Menos fumaça nas chaminés do que eu lembrava. E na ponta do cais, um lampião ainda aceso em plena manhã.' },
      { speaker: YOU, text: 'Dona Iracema está de pé ao lado do lampião, como se tivesse passado a noite ali. E todas as outras.' },
      { text: 'Pare aqui. Deixe que ela veja o barco primeiro.' },
      { speaker: YOU, text: 'O Dutra se levanta devagar, apoiado no banco. Pela primeira vez desde o naufrágio, fica de pé.' },
      { text: 'Agora é comigo. Eu conto o que vi, olhando para ela. O resto é seu.' },
      { speaker: YOU, text: 'O resto. Atrás de mim, a ilha continua acesa, sem saber quem a olha. À minha frente, o porto espera por uma resposta.' },
      { speaker: YOU, text: 'Minha mãe pediu: o que você achar lá fora, conta pra mim. Eu achei. Falta decidir o quanto eu conto.' },
    ],
  },

  // a ilha final (Sprint 10, RASCUNHO em tom grave; o Matheus aprova ou muda). Toca ao chegar ao aro.
  finalArrival: {
    name: 'A Ilha Final',
    lines: [
      { speaker: YOU, text: 'Não há torre nesta ilha. Nem luz acesa. Só uma língua de areia, uns arbustos baixos e um cais pequeno, de tábuas claras, virado para mim.' },
      { speaker: YOU, text: 'O mar em volta está liso como pano esticado. Nada range, nada grita. Até o vento ficou para trás.' },
      { speaker: YOU, text: 'Eu não vim buscar nada. Vim porque a bússola não quis mais girar. E o avô escreveu: aprender a esperar já é metade do caminho.' },
      { speaker: YOU, text: 'Paro o barco. Lanço a linha. E espero.' },
    ],
  },

  // o avô aparece (RASCUNHO). Toca por cima da animação ui/GrandfatherScene.js, enquanto ele sai da névoa e anda até o cais.
  grandfather: {
    name: 'Vovô Tobias',
    lines: [
      { speaker: YOU, text: 'Os peixes vêm devagar, um depois do outro, como se alguém os mandasse. Quando levanto os olhos, a névoa da praia se abre.' },
      { speaker: YOU, text: 'Um homem desce pela areia. Anda devagar, de chapéu, pisando cada tábua do cais como quem sabe onde ela cede.' },
      { speaker: YOU, text: 'Ainda não vejo o rosto. Não preciso. Conheço esse jeito de andar. Meu pai anda assim, e eu nunca soube de onde vinha.' },
      { speaker: YOU, text: 'Largo a vara. Não consigo dizer a palavra. Se eu disser, talvez ele suma.' },
    ],
  },

  // o abraço (RASCUNHO). Toca quando a animação do abraço já começou; ao fechar, o barco parte com os dois.
  grandfatherHug: {
    name: 'Vovô Tobias',
    lines: [
      { text: 'Você esperou. Eu sabia que esperava.' },
      { text: 'E aquele peixe grande, o último? Esse o mar te deu. Não é roubo, é herança.' },
      { speaker: YOU, text: 'Vovô. Eu li o caderno. Li o bilhete. Eu pensei que o senhor...' },
      { text: 'Eu sei o que você pensou. Depois a gente conversa sobre tudo: o pacto, o porto, o que cada um de nós carregou calado.' },
      { text: 'Agora me deixa só olhar para você um pouco. Faz tempo que o silêncio é a minha única companhia.' },
      { speaker: YOU, text: 'Ele cheira a sal e a madeira velha. Eu não solto.' },
      { text: 'Tem lugar nesse barco para mais um velho?' },
      { speaker: YOU, text: 'Sempre teve.' },
    ],
  },

  // chegada à ilha sem o Dutra (não acontece mais pelo fluxo normal; mantida por compatibilidade)
  islandPlaceholder: {
    name: 'Ilha da Lanterna',
    lines: [
      { speaker: YOU, text: 'A luz está bem aqui. Mas a ilha ainda não aparece... o mar muda de cor neste ponto.' },
      { speaker: YOU, text: 'Preciso me preparar para o que vem. (Fim da demonstração por enquanto: a travessia continua nas próximas etapas.)' },
    ],
  },
};

/**
 * Textos do cartão de objetivo (HUD). Recebem { n, goal, fishKey }:
 * n = peixes pescados, fishKey = nome da tecla de pescar.
 */
export const OBJECTIVES = {
  goFishing: () => ({ title: 'Objetivo', text: 'Vá para a área de pesca inicial.' }),
  backFishing: ({ n, goal }) => ({ title: 'Peixes', text: `Volte à Primeira Boia e continue pescando (${n}/${goal}).` }),
  fish: ({ n, goal, fishKey }) => ({
    title: 'Primeira Boia',
    text: n === 0 ? `Pare o barco e pesque (${fishKey}).` : `Continue pescando (${fishKey}): peixes ${n}/${goal}.`,
  }),
  goWreck: () => ({ title: 'Silhueta no mar', text: 'Uma estrutura estranha flutua ao longe, além da boia. Siga a bússola.' }),
  wreckFish: ({ fishKey }) => ({ title: 'Esperança II', text: `Não é uma ilha, nem uma rocha. Pare o barco e pesque por aqui (${fishKey}): o mar costuma responder a quem espera.` }),
  wreckHere: () => ({ title: 'Esperança II', text: 'Reduza e fique parado perto dos destroços para puxar o náufrago.' }),
  goIsland: () => ({ title: 'Ilha da Lanterna', text: 'Siga a bússola até a luz que nunca apaga.' }),
  goIslandDutra: () => ({ title: 'Ilha da Lanterna', text: 'O Capitão Dutra está a bordo. Siga a bússola até a luz que nunca apaga.' }),
  islandHere: () => ({ title: 'Ilha da Lanterna', text: 'A luz está aqui.' }),
  // recebem também { cabinN, cabinGoal }: a casa precisa ser alimentada antes de abrir
  cabinFish: ({ cabinN, cabinGoal, fishKey }) => ({ title: 'Ilha da Lanterna', text: `A cabana está trancada: a casa só abre para quem a alimenta. Pesque aqui (${fishKey}): peixes ${cabinN}/${cabinGoal}.` }),
  cabin: ({ interactKey }) => ({ title: 'Ilha da Lanterna', text: `Há uma cabana na praia. Chegue perto do cais e pressione ${interactKey}.` }),
  goHome: () => ({ title: 'Voltar para casa', text: 'O Capitão Dutra pediu para voltar ao porto. Siga a bússola.' }),
  homeDone: () => ({ title: 'Porto', text: 'Você voltou. Falta decidir o que contar.' }),
  // a ilha final (Sprint 10); recebem também { finalN, finalGoal }
  goFinal: () => ({ title: 'Mar aberto', text: 'Falta decidir o que contar. Mas uma luz pálida surgiu além do porto. Siga a bússola.' }),
  finalFish: ({ finalN, finalGoal, fishKey }) => ({ title: 'A Ilha Final', text: `Pare o barco e pesque (${fishKey}): peixes ${finalN}/${finalGoal}.` }),
  finalDone: () => ({ title: 'Mar aberto', text: 'Vocês seguem juntos. O resto do caminho ainda será escrito.' }),
  // (sem uso desde a volta para casa: a pesca na ilha virou uma tentação opcional, sem objetivo no cartão)
  islandFish: ({ fishKey }) => ({ title: 'Ilha da Lanterna', text: `A água daqui tem peixes que o porto nunca viu. O pacto diz para não pescar aqui (${fishKey}).` }),
};

export default { FISH_GOAL, FINAL_FISH_GOAL, CABIN_FISH_GOAL, HOME_ARRIVAL_RADIUS, POINTS, RESCUE, SEA_BOUNDS, SEA_MESSAGES, SCENES, OBJECTIVES };