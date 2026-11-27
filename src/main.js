// src/main.js
import * as THREE from 'three';
import { SceneManager } from './core/SceneManager.js';
import { Engine } from './core/Engine.js';
import { FollowCamera } from './core/Camera.js';
import { InputSystem } from './systems/InputSystem.js';
import { GameState } from './state/GameState.js';
import { Settings, formatKey } from './state/Settings.js';
import { HUD } from './ui/HUD.js';
import { DialogueBox } from './ui/DialogueBox.js';
import { getDialogue } from './data/dialogues.js';
import { MainMenu } from './ui/MainMenu.js';
import { ScreenFade } from './ui/ScreenFade.js';
import { Ocean } from './world/Ocean.js';
import { Skybox } from './world/Skybox.js';
import { SeaFog, fogLevelFor } from './world/SeaFog.js';
import { Harbor } from './world/Harbor.js';
import { HarborPier3D } from './world/HarborPier3D.js';
import { PointsOfInterest } from './world/PointsOfInterest.js';
import { Player } from './entities/Player.js';
import { Compass } from './entities/Compass.js';
import { Sailor } from './entities/Sailor.js';
import { Captain } from './entities/Captain.js';
import { FishingRig } from './entities/FishingRig.js';
import { FishingSystem } from './systems/FishingSystem.js';
import { BoatCollider } from './systems/BoatCollider.js';
import { FishingUI } from './ui/FishingUI.js';
import { dampFactor } from './utils/MathUtils.js';
import { FISH_GOAL, FINAL_FISH_GOAL, CABIN_FISH_GOAL, HOME_ARRIVAL_RADIUS, POINTS, RESCUE, SEA_BOUNDS, SEA_MESSAGES, SCENES, OBJECTIVES } from './data/story.js';
import { FISH } from './data/fish.js';
import { SEA_ITEMS, ITEMS_BY_ID } from './data/items.js';
import { SeaItems } from './world/SeaItems.js';
import { Shipwreck } from './world/Shipwreck.js';
import { LanternIsland, lanternIslandConfig } from './world/LanternIsland.js';
import { FinalIsland } from './world/FinalIsland.js';
import { RescueSystem } from './systems/RescueSystem.js';
import { SeaBounds } from './systems/SeaBounds.js';
import { AudioSystem } from './systems/AudioSystem.js';
import { RescueBar } from './ui/RescueBar.js';
import { Journal } from './ui/Journal.js';
import { BottleScene } from './ui/BottleScene.js';
import { ItemCard } from './ui/ItemCard.js';
import { CabinScene } from './ui/CabinScene.js';
import { HomecomingScene } from './ui/HomecomingScene.js';
import { GrandfatherScene } from './ui/GrandfatherScene.js';
import { EndScreen } from './ui/EndScreen.js';

/*
 * PAUSA: Esc (InputSystem.consumePause) abre o menu de pausa (MainMenu em modo 'pause': Continuar · Configurações)
 * em qualquer fase menos no menu inicial e durante um fade; Esc de novo volta das Configurações ao menu e do menu ao jogo.
 * Pausado, o loop não atualiza nada, o som é suspenso (audio.setPaused) e o relógio do jogo não conta o tempo parado.
 *
 * PESCARIA (dificuldade crescente): difficultyLevel/fishPlan (acima do FishingSystem) usam o diário (espécies conhecidas) e a etapa:
 * Primeira Boia (comum → incomum), naufrágio (pescar ali faz surgir o pedido de socorro: 'wreck-cry'), água da Ilha da
 * Lanterna (3 peixes 'cabin-fish-N' destrancam a cabana; depois da cabana só lendários), Ilha Final (3º peixe lendário)
 * e jogo livre ('free-play': spot 'livre', oceano todo, todas as espécies). A volta ao porto só abre perto do cais.
 *
 * Fluxo do jogo (GameState.phase):
 *   'menu'    → oceano desfocado por trás do menu inicial
 *   'harbor'  → porto 2D (A/D): conversar (tecla de interagir) com a mãe, os
 *               vizinhos e, no fim do cais, o pai; o botão "Zarpar" da última
 *               conversa leva ao mar
 *   'sailing' → mar 3D: barco + bússola até a zona de pesca; parado nela, a
 *               tecla de pescar (G/F) entra no modo de pescaria (FishingSystem).
 *               Pescados FISH_GOAL peixes, aparece o bilhete do avô e a bússola
 *               passa a apontar para a Ilha da Lanterna (data/story.js).
 *               No caminho o mar devolve garrafas (?) e relíquias (!): chegar
 *               perto recolhe: garrafa abre a cena do papel (BottleScene), relíquia
 *               abre o cartão (ItemCard); o diário (J) guarda tudo
 *               Depois do bilhete a bússola aponta para o naufrágio do Esperança II:
 *               parado dentro do aro por alguns segundos, o barco resgata o
 *               Capitão Dutra (RescueSystem); só então a bússola volta para a ilha
 *               Na Ilha da Lanterna: cena de chegada, cabana do avô (interior animado + diário) e a água da ilha,
 *               onde se pesca os peixes lendários (spotId 'ilha-lanterna')
 *               Lida a cabana, o Dutra pede para voltar para casa (cena `dutraHome`, flag 'dutra-home'):
 *               a bússola aponta para o porto ('porto-casa') e, ao chegar, a cena `homecoming`
 *               (HomecomingScene, o cais à noite) marca 'home-returned'. O Dutra fica no porto.
 *               Sprint 10 (RASCUNHO): depois da volta aparece a Ilha Final ('ilha-final', FinalIsland): chegar lá abre a
 *               cena `finalArrival` ('final-reached'); pescando FINAL_FISH_GOAL peixes na água dela ('final-fish-N') o avô
 *               aparece (GrandfatherScene: ele anda até o cais, o abraço e a partida dos dois, flag 'grandfather-met').
 *               Os 3 finais ainda não existem
 *   'won'     → não dispara mais: a zona de pesca não é um objetivo de vitória
 */

const settings = new Settings();
const sceneManager = new SceneManager();
const engine = new Engine({ sceneManager });
const input = new InputSystem({ settings });
const audio = new AudioSystem({ settings }); // sons e música por código; liga no 1º clique/tecla
// ?novo na URL apaga o progresso salvo (peixes, bilhete, tutorial) e recomeça.
// Em desenvolvimento (npm run dev) o save é apagado SEMPRE; ?manter na URL mantém o save.
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has('novo') || (import.meta.env.DEV && !urlParams.has('manter'))) GameState.clearSave();
const gameState = new GameState(); // começa em 'menu'

engine.setRenderScale(settings.renderScale);
settings.onChange((s) => engine.setRenderScale(s.renderScale));

// ---------- mundo 3D ----------

const skybox = new Skybox();
skybox.addTo(sceneManager.scene);

// o porto de casa em 3D (cais de madeira, vila e farol): o barco nasce ao lado dele
const pier = new HarborPier3D();
pier.addTo(sceneManager.scene);

// a Ilha da Lanterna (Sprint 6) fica no centro do aro 'ilha-lanterna'; o mar também fica calmo em volta dela
const lanternPos = POINTS.find((p) => p.id === 'ilha-lanterna').position;
const ocean = new Ocean({
  island: HarborPier3D.ISLAND_CONFIG,
  island2: lanternIslandConfig(lanternPos[0], lanternPos[2]),
});
ocean.addTo(sceneManager.scene);

// a névoa do mar: começa cheia e vai sumindo devagar a cada ponto liberado (applyStage; ajustes em world/SeaFog.js)
const seaFog = new SeaFog({ scene: sceneManager.scene, skybox, ocean });
seaFog.addTo(sceneManager.scene);

// o barco não atravessa o cais, os pilares, os cascos velhos nem a terra
const collider = new BoatCollider();
collider.addObstacles(pier.getObstacles());

// a Ilha da Lanterna: aparece depois do bilhete do avô; o barco também não a atravessa
const lantern = new LanternIsland({ position: [lanternPos[0], lanternPos[2]] });
lantern.addTo(sceneManager.scene);
collider.addObstacles(lantern.getObstacles());

// a Ilha Final (Sprint 10): aparece depois da volta ao porto; é onde o avô espera
const finalPos = POINTS.find((p) => p.id === 'ilha-final').position;
const finalIsland = new FinalIsland({ position: [finalPos[0], finalPos[2]] });
finalIsland.addTo(sceneManager.scene);
collider.addObstacles(finalIsland.getObstacles());

// parede invisível do mar (data/story.js): não dá para ir para trás da ilha do porto nem para o nada;
// o retângulo cresce sozinho se algum ponto ou item do mar ficar fora dele
const bounds = new SeaBounds(SEA_BOUNDS);
for (const p of POINTS) bounds.include(p.position[0], p.position[2], (p.radius ?? 15) + 20);
for (const it of SEA_ITEMS) {
  const q = it.position;
  const x = Array.isArray(q) ? q[0] : q?.x;
  const z = Array.isArray(q) ? q[q.length - 1] : q?.z;
  if (x < SEA_BOUNDS.minX || x > SEA_BOUNDS.maxX || z < SEA_BOUNDS.minZ || z > SEA_BOUNDS.maxZ) {
    console.warn(`[SeaBounds] item "${it.id}" fora de SEA_BOUNDS (data/story.js): a parede foi ampliada para ele. Mova o item ou os limites.`);
  }
  bounds.include(x, z, 30);
}

// garrafas e relíquias boiando no mar (data/items.js)
const seaItems = new SeaItems({ items: SEA_ITEMS, ocean });
seaItems.addTo(sceneManager.scene);

// pontos de interesse (aros sem colisão): a Primeira Boia (zona de pesca) e, depois do
// bilhete do avô, a Ilha da Lanterna (data/story.js)
const pois = new PointsOfInterest({
  points: POINTS.map((p) => ({ ...p, position: new THREE.Vector3(...p.position) })),
});
pois.addTo(sceneManager.scene);
gameState.setTotalIslands(0); // 0 = sem objetivo de vitória
const spot = pois.getById('primeira-boia');
const island = pois.getById('ilha-lanterna');
const wreckPoint = pois.getById('esperanca-ii');
const homePoint = pois.getById('porto-casa'); // a volta para casa (depois do pedido do Dutra)
const finalPoint = pois.getById('ilha-final'); // a ilha final (depois da volta ao porto)
/** Quantos peixes já foram pescados na água da ilha final (flags 'final-fish-1'...: sobrevivem ao recarregar com ?manter). */
const finalFishCount = () => {
  let n = 0;
  for (let i = 1; i <= FINAL_FISH_GOAL; i++) if (gameState.hasFlag(`final-fish-${i}`)) n++;
  return n;
};
/** Quantos peixes ("o que a casa come") já foram pescados na água da Ilha da Lanterna (flags 'cabin-fish-N', salvas): destrancam a cabana. */
const cabinFishCount = () => {
  let n = 0;
  for (let i = 1; i <= CABIN_FISH_GOAL; i++) if (gameState.hasFlag(`cabin-fish-${i}`)) n++;
  return n;
};
/** Espécies de verdade que o jogador já conhece (as mesmas do diário). */
const knownSpeciesIds = () => FISH.filter((f) => !f.junk && (gameState.fishLog[f.id] ?? 0) > 0).map((f) => f.id);
/**
 * Nível-base de dificuldade (0..1): sobe com as espécies conhecidas. O tutorial ignora (valores fixos no FishingSystem);
 * a raridade do peixe e o `boost` do plano somam por cima. Ajuste a olho: 0,12 = piso, +0,6 até CAMPAIGN_SPECIES conhecidas.
 */
const CAMPAIGN_SPECIES = 9;
const difficultyLevel = () => 0.12 + 0.6 * Math.min(knownSpeciesIds().length / CAMPAIGN_SPECIES, 1);
/**
 * A regra da PRÓXIMA vaga de pesca (o "aleatório, só que não"): faixas permitidas e, quando dá, só espécies novas.
 *  - Primeira Boia (antes do bilhete): a 2ª é comum; a 3ª, comum ou incomum (a 1ª é a tainha do treino).
 *  - Ilha Final: 1º incomum/raro, 2º raro, 3º SEMPRE lendário, com luta um pouco mais dura (boost).
 *  - o resto (cabana, jogo livre...): sem regra; o pool do ponto (data/fish.js) decide.
 */
const fishPlan = () => {
  const exclude = knownSpeciesIds();
  if (fishing.spotId === 'ilha-final') {
    const c = finalFishCount();
    if (c >= FINAL_FISH_GOAL - 1) return { tiers: ['lendario'], exclude, boost: 0.1 };
    return { tiers: c === 0 ? ['incomum', 'raro'] : ['raro'], exclude };
  }
  if (fishing.spotId === 'primeira-boia' && !gameState.hasFlag('note-found')) {
    return { tiers: gameState.fishCaught <= 1 ? ['comum'] : ['comum', 'incomum'], exclude };
  }
  return null;
};
const SPOT_RADIUS = spot.radius; // o mesmo raio do aro (PointsOfInterest)

// naufrágio do Esperança II (aparece depois do bilhete) e o resgate do Capitão Dutra
const wreck = new Shipwreck({ position: [wreckPoint.position.x, wreckPoint.position.z], ocean });
wreck.addTo(sceneManager.scene);
const rescue = new RescueSystem({ position: wreckPoint.position, radius: wreckPoint.radius, ...RESCUE });
let captain = null; // criado junto do barco, mais abaixo

/** Libera/esconde os pontos conforme a história (flags salvas no GameState). */
function applyStage() {
  const noteFound = gameState.hasFlag('note-found');
  const rescued = gameState.hasFlag('dutra-rescued');
  // só o ponto ATUAL tem aro e luz (a bússola já mostra o caminho): boia → naufrágio → ilha
  pois.setActive('primeira-boia', !noteFound);
  pois.setActive('esperanca-ii', noteFound && !rescued);
  const wantsHome = gameState.hasFlag('dutra-home'); // o Dutra pediu para voltar
  const home = gameState.hasFlag('home-returned');
  pois.setActive('ilha-lanterna', rescued && !wantsHome); // a ilha continua lá (LanternIsland), só o aro e o facho saem
  pois.setActive('porto-casa', wantsHome && !home);
  const met = gameState.hasFlag('grandfather-met');
  pois.setActive('ilha-final', home && !met); // depois da volta ao porto o aro e a luz pálida da ilha final aparecem
  finalIsland.setActive(home); // a ilha continua lá depois do reencontro
  wreck.setActive(noteFound);
  wreck.setRescued(rescued);
  lantern.setActive(rescued); // a ilha e a luz dela só aparecem quando ela vira o destino
  captain?.setVisible(rescued && !home); // o Dutra desce no porto
  seaItems.refresh((id) => gameState.hasCollected(id), (flag) => gameState.hasFlag(flag));
  seaFog.setLevel(fogLevelFor((flag) => gameState.hasFlag(flag))); // a névoa baixa devagar (a 1ª vez, ao carregar, vai direto)
}
applyStage();

/** Destino da bússola agora: boia → naufrágio (até resgatar o Dutra) → ilha → porto (depois do pedido do Dutra) → ilha final (depois da volta). */
const currentTarget = () => {
  if (!gameState.hasFlag('note-found')) return spot;
  if (!gameState.hasFlag('dutra-rescued')) return wreckPoint;
  if (gameState.hasFlag('home-returned')) return finalPoint;
  return gameState.hasFlag('dutra-home') ? homePoint : island;
};
const distTo = (p, pos) => Math.hypot(p.position.x - pos.x, p.position.z - pos.z);

// teclas (remapeáveis no menu) para os textos da tela
const keyName = (action) => formatKey(settings.keymap[action].find(Boolean));

// cartão de objetivo do HUD: textos em data/story.js (a assinatura inclui o nº de peixes)
let currentObjective = null;
function setObjective(key) {
  const signature = key ? `${key}:${gameState.fishCaught}:${finalFishCount()}:${cabinFishCount()}` : null;
  if (signature === currentObjective) return;
  currentObjective = signature;
  const data = key ? OBJECTIVES[key]({ n: gameState.fishCaught, goal: FISH_GOAL, finalN: finalFishCount(), finalGoal: FINAL_FISH_GOAL, cabinN: cabinFishCount(), cabinGoal: CABIN_FISH_GOAL, fishKey: keyName('fish'), interactKey: keyName('interact') }) : null;
  hud.setObjective(data?.title ?? null, data?.text ?? null);
}

// cenas de história pendentes (tocam quando a pesca terminar)
let pendingScene = null;
function playScene(id, onClose, custom = null) {
  const scene = custom ?? SCENES[id];
  input.reset();
  hud.setPrompt(null);
  dialogue.open({ name: scene.name, lines: scene.lines, onClose });
}

/**
 * O reencontro com o avô (Sprint 10): a cena animada abre junto das falas `grandfather` (ele sai da névoa e chega ao cais);
 * ao fechá-las, o abraço e as falas `grandfatherHug`; ao fechá-las, o barco parte com os dois e a cena fecha.
 * As trocas passam por timers da própria cena (não abrem um diálogo de dentro do onClose do outro).
 */
function startGrandfatherScene() {
  grandScene.open();
  playScene('grandfather', () => {
    grandScene.hug(() => {
      playScene('grandfatherHug', () => {
        grandScene.depart(() => {
          grandScene.close();
          gameState.setFlag('grandfather-met');
          applyStage(); // o aro e a luz da ilha final saem
          endScreen.open({ onFree: () => gameState.setFlag('free-play') }); // tela de final; no fim, o jogo livre
        });
      });
    });
  });
}

const isVisited = (id) => gameState.hasVisited(id);
gameState.onChange(() => {
  pois.refresh(isVisited);
  seaItems.refresh((id) => gameState.hasCollected(id), (flag) => gameState.hasFlag(flag));
});
pois.refresh(isVisited);

const player = new Player({
  position: new THREE.Vector3(0, 0.6, 0),
  input,
  ocean, // o barco flutua nas ondas (PhysicsSystem)
});
player.addTo(sceneManager.scene);

const compass = new Compass();
compass.addTo(sceneManager.scene);

// marinheiro dentro do barco + pescaria
const sailor = new Sailor();
player.boat.add(sailor.group);
captain = new Captain(); // o Dutra só aparece depois do resgate
player.boat.add(captain.group);
captain.setVisible(gameState.hasFlag('dutra-rescued'));

const fishUI = new FishingUI();
const rig = new FishingRig({ ocean });
rig.addTo(sceneManager.scene);
let fishingAtWreck = false; // a pescaria em andamento é no naufrágio (o pedido de socorro a interrompe)
let fishingAtFinal = false; // a pescaria em andamento é na água da ilha final (os peixes de lá contam para o avô aparecer)
const fishing = new FishingSystem({
  input, sailor, rig, ui: fishUI, ocean, boat: player.mesh, audio,
  keys: { fish: () => keyName('fish'), stow: () => keyName('stow') },
  spotId: 'primeira-boia',
  difficulty: difficultyLevel, // sobe com as espécies conhecidas
  plan: fishPlan, // faixas de raridade de cada vaga
  onWait: (seconds) => wreckWait(seconds), // o pedido de socorro no naufrágio
  // cada peixe de verdade conta para a meta; no último, o bilhete do avô
  onCatch: ({ fish }) => {
    const n = gameState.recordCatch(fish); // o diário guarda tudo; só peixe de verdade conta para a meta
    if (fishingAtWreck && !gameState.hasFlag('wreck-cry')) {
      // rede de segurança: se o peixe fisgou antes do grito (ou o FishingSystem não tem onWait), o pedido de socorro vem agora
      gameState.setFlag('wreck-cry');
      fishingAtWreck = false;
      fishing.endSessionAfterResult(); // sai da pesca depois do cartão
      pendingScene = 'wreckCry';
      return fish.junk ? null : 'Alguém pede socorro...';
    }
    if (fish.junk) return null;
    if (fishing.spotId === 'livre') return null; // jogo livre: sem metas nem flags da história
    if (fishing.spotId === 'ilha-lanterna-lenda') {
      gameState.setFlag('island-fished'); // pescou o que o mar guarda (quebrou o pacto): vai pesar no final
      return 'Ilha da Lanterna';
    }
    if (fishing.spotId === 'ilha-lanterna') {
      // "o que a casa come": os peixes que destrancam a cabana
      const c = cabinFishCount();
      if (c < CABIN_FISH_GOAL) gameState.setFlag(`cabin-fish-${c + 1}`); // salvo: vale ao recarregar com ?manter
      const total = Math.min(c + 1, CABIN_FISH_GOAL);
      if (total >= CABIN_FISH_GOAL) fishing.endSessionAfterResult(); // a casa está alimentada: sai da pesca
      return `A casa ${total}/${CABIN_FISH_GOAL}`;
    }
    if (fishingAtFinal && gameState.hasFlag('final-reached') && !gameState.hasFlag('grandfather-met')) {
      const c = finalFishCount();
      if (c < FINAL_FISH_GOAL) gameState.setFlag(`final-fish-${c + 1}`); // salvo: vale ao recarregar com ?manter
      const total = Math.min(c + 1, FINAL_FISH_GOAL);
      if (total >= FINAL_FISH_GOAL) fishing.endSessionAfterResult(); // o avô aparece (cena pendente, mais abaixo)
      return `Peixes ${total}/${FINAL_FISH_GOAL}`;
    }
    if (n >= FISH_GOAL && !gameState.hasFlag('note-found')) {
      fishing.endSessionAfterResult(); // sai da pesca depois do cartão
      pendingScene = 'note';
    }
    return `Peixes ${Math.min(n, FISH_GOAL)}/${FISH_GOAL}`;
  },
  // a primeira pescaria do jogo é um treino; se o jogador não pescar o 1º peixe, repete
  tutorial: {
    pending: () => !gameState.hasTutorial('fishing'),
    done: () => gameState.completeTutorial('fishing'), // pescou o 1º peixe
    failed: () => gameState.failTutorial('fishing'), // perdeu: o treino se repete com uma dica de mestre
    attempts: () => gameState.tutorialAttempts('fishing'),
  },
});

/**
 * Pescando no naufrágio: a estrutura estranha pede socorro no meio da espera. Chamada todo quadro pelo FishingSystem;
 * devolve true para interromper a pesca (a cena `wreckCry` toca quando a vara estiver guardada e a barra de resgate começa).
 */
function wreckWait(seconds) {
  if (!fishingAtWreck || seconds < 2.6 || gameState.hasFlag('wreck-cry')) return false;
  gameState.setFlag('wreck-cry'); // salvo: o resgate passa a valer
  fishingAtWreck = false;
  fishing.abort();
  pendingScene = 'wreckCry';
  return true;
}

// câmera da pescaria: atrás do barco, olhando para o lado do lançamento (boreste)
const FISH_CAM_OFFSET = new THREE.Vector3(-1.5, 5.5, 11); // local ao barco
const _camWant = new THREE.Vector3();
const _camLook = new THREE.Vector3();
const _fishLook = new THREE.Vector3();
let fishLookDistance = 6;
let fishCamWasActive = false;
let petrol = 0; // 0 = água normal, 1 = azul petróleo

const followCamera = new FollowCamera({
  camera: sceneManager.camera,
  target: player.mesh,
  offset: new THREE.Vector3(0, 8, 14),
});

// ---------- porto 2D, interface e transições ----------

const harbor = new Harbor();
engine.addResizeListener(() => harbor.onResize());

const hud = new HUD({ gameState });
hud.setVisible(false);
hud.setToolHint(`${keyName('journal')} · Diário`);

const journal = new Journal({ gameState, keyLabel: () => keyName('journal') });
const bottleScene = new BottleScene({ settings }); // garrafa recolhida: o papel sai e abre
const rescueBar = new RescueBar(); // progresso do resgate (topo da tela)
const itemCard = new ItemCard({ settings }); // relíquia recolhida: cartão com o desenho
const cabinScene = new CabinScene(); // interior da cabana do avô: tela cheia, animado (fica sob a caixa de diálogo)
const homeScene = new HomecomingScene({ onClick: () => { if (dialogue.isOpen) dialogue.advance(); } }); // o cais de manhã na volta para casa: tela cheia, animado, clicável (também sob a caixa de diálogo)

const grandScene = new GrandfatherScene({ onClick: () => { if (dialogue.isOpen) dialogue.advance(); } }); // o reencontro com o avô: tela cheia, animado, clicável (também sob a caixa de diálogo)

const endScreen = new EndScreen({ settings }); // tela de final (textos em data/credits.js); o botão "Jogo livre" liga a flag 'free-play'
const dialogue = new DialogueBox({ settings, audio });
cabinScene.root.addEventListener('click', () => { if (cabinScene.isOpen && dialogue.isOpen) dialogue.advance(); }); // clicar na cabana também avança o diário

const fade = new ScreenFade();
let transitioning = false;
let boatSpeed = 0; // u/s, suavizada: o resgate exige o barco quase parado
const lastBoat = new THREE.Vector3();
let hasLastBoat = false;

const menu = new MainMenu({ settings, onPlay: startGame });
menu.show();

// ---------- pausa (Esc) ----------
// O menu de pausa é o mesmo MainMenu em modo 'pause' (Continuar · Configurações). Pausado, o loop abaixo
// só redesenha o último quadro: nada é atualizado, o som é suspenso e as animações de tela congelam.
const pauseMenu = new MainMenu({ settings, mode: 'pause', onPlay: resumeGame });
let paused = false;
let lastElapsed = 0; // relógio do jogo no último quadro jogado
let frozenElapsed = 0; // relógio do jogo no instante da pausa
let pausedTime = 0; // tempo total parado: o relógio do jogo não o conta (as ondas não "pulam" ao voltar)

function pauseGame() {
  if (paused || transitioning || gameState.phase === 'menu') return; // não pausa no menu inicial nem durante um fade
  paused = true;
  frozenElapsed = lastElapsed;
  input.reset(); // solta as teclas seguradas (andar, carregar a pesca...)
  audio.setPaused(true);
  grandScene.pause();
  document.body.classList.add('mdh-paused'); // congela as animações CSS das cenas
  pauseMenu.show();
}

function resumeGame() {
  if (!paused) return;
  paused = false;
  pauseMenu.hide();
  document.body.classList.remove('mdh-paused');
  grandScene.resume();
  audio.setPaused(false);
  input.reset(); // descarta o que foi apertado enquanto pausado
}

/** Leva o barco de volta ao ponto de partida e posiciona a câmera atrás dele. */
function resetBoat() {
  input.reset();
  hasLastBoat = false;
  boatSpeed = 0;
  player.mesh.position.set(0, 0.6, 0);
  player.mesh.rotation.set(0, 0, 0);
  sceneManager.camera.position.set(0, 8, 14);
  sceneManager.camera.lookAt(player.mesh.position);
}

async function startGame() {
  if (transitioning) return;
  audio.play('ui');
  transitioning = true;

  await fade.to(1, 0.4);
  menu.hide();
  harbor.reset();
  engine.setView(harbor);
  gameState.setPhase('harbor');
  input.reset();
  await fade.to(0, 0.6);

  transitioning = false;
}

/** Abre a conversa com uma pessoa do porto. O pai termina com o botão "Zarpar". */
function startConversation(npc) {
  const data = getDialogue(npc.id, gameState.talkedTo);
  if (!data) return;

  hud.setPrompt(null);
  harbor.faceNPC(npc);
  input.reset();

  dialogue.open({
    name: data.name,
    lines: data.lines,
    action: data.action,
    onClose: () => {
      gameState.markTalked(npc.id);
      harbor.markTalked(npc.id);
    },
    onAction: () => boardShip(),
  });
}

async function boardShip() {
  if (transitioning) return;
  transitioning = true;
  hud.setPrompt(null);

  await fade.to(1, 0.6);
  resetBoat();
  engine.setView(sceneManager);
  gameState.setPhase('sailing');
  hud.setVisible(true);
  input.reset();
  await fade.to(0, 0.8);

  transitioning = false;
}

// ---------- loop ----------

engine.start((delta, rawElapsed) => {
  // Esc: pausa o jogo; já pausado, volta das Configurações para o menu e, do menu, para o jogo
  if (input.consumePause()) {
    if (paused) {
      if (!pauseMenu.back()) resumeGame();
    } else {
      pauseGame();
    }
  }
  if (paused) {
    pausedTime = rawElapsed - frozenElapsed; // o relógio do jogo fica parado
    return;
  }
  const elapsed = rawElapsed - pausedTime;
  lastElapsed = elapsed;

  ocean.update(elapsed);
  pier.update(elapsed);
  pois.update(elapsed, ocean);
  wreck.update(elapsed);
  lantern.update(elapsed);
  finalIsland.update(elapsed);
  seaFog.update(delta, elapsed, sceneManager.camera.position);

  const { phase } = gameState;

  // áudio: ambiente, música e clima conforme a história (systems/AudioSystem.js)
  audio.update(delta, {
    phase,
    speed: boatSpeed,
    fishing: fishing.active,
    scene: cabinScene.isOpen ? 'cabin' : homeScene.isOpen || grandScene.isOpen ? 'home' : null,
    mood: homeScene.isOpen || gameState.hasFlag('home-returned') ? 'home' : gameState.hasFlag('island-reached') ? 'island' : phase === 'sailing' ? 'sea' : 'harbor',
  });

  if (phase === 'menu') {
    // câmera orbita devagar em volta do barco, por trás do menu desfocado
    const angle = elapsed * 0.07;
    sceneManager.camera.position.set(
      Math.sin(angle) * 24,
      6.5 + Math.sin(elapsed * 0.2) * 0.8,
      Math.cos(angle) * 24
    );
    sceneManager.camera.lookAt(0, 2, 0);
    player.float(delta); // o barco boia atrás do menu
    compass.update(delta, player.mesh.position, null);
    skybox.update(sceneManager.camera.position);
    return;
  }

  if (phase === 'harbor') {
    // em conversa: o personagem fica parado e a tecla de interagir avança as falas
    if (dialogue.isOpen) {
      if (input.consumeInteract()) dialogue.advance();
      dialogue.update(delta);
      harbor.update(delta, elapsed, input, { frozen: true });
      return;
    }

    harbor.update(delta, elapsed, input);

    const wantsTalk = input.consumeInteract();
    if (transitioning) return; // durante o fade o prompt não deve voltar

    const npc = harbor.getNearbyNPC();
    if (npc) {
      hud.setPrompt(`Pressione ${formatKey(settings.keymap.interact[0])} para conversar com ${npc.name}`);
      if (wantsTalk) startConversation(npc);
    } else {
      const left = formatKey(settings.keymap.left[0]);
      const right = formatKey(settings.keymap.right[0]);
      hud.setPrompt(`${left} / ${right} para andar pelo cais`);
    }
    return;
  }

  // 'sailing' ou 'won'
  const boatPos = player.mesh.position;
  const inSpot = distTo(spot, boatPos) <= SPOT_RADIUS;

  seaItems.update(elapsed, boatPos);
  captain.update(delta, elapsed);

  // velocidade do barco (suavizada) para o resgate
  if (hasLastBoat && delta > 0) {
    const raw = Math.hypot(boatPos.x - lastBoat.x, boatPos.z - lastBoat.z) / delta;
    boatSpeed += (raw - boatSpeed) * dampFactor(6, delta);
  }
  lastBoat.copy(boatPos);
  hasLastBoat = true;

  // diário aberto: o jogo espera, o barco só boia
  if (journal.isOpen) {
    rescueBar.hide();
    if (input.consumeJournal()) {
      journal.close();
      audio.play('page');
    }
    player.float(delta);
    hud.setPrompt(null);
    compass.update(delta, boatPos, null);
    followCamera.update(delta);
    skybox.update(sceneManager.camera.position);
    return;
  }

  // garrafa ou relíquia recém-recolhida na tela: o barco fica parado, boiando
  const itemScreen = bottleScene.isOpen ? bottleScene : itemCard.isOpen ? itemCard : null;
  if (itemScreen) {
    rescueBar.hide();
    if (input.consumeInteract()) itemScreen.advance();
    input.consumeJournal(); // J durante a cena não abre o diário depois
    player.float(delta);
    hud.setPrompt(null);
    setObjective(null);
    compass.update(delta, boatPos, null);
    followCamera.update(delta);
    skybox.update(sceneManager.camera.position);
    return;
  }

  // cena de história aberta (bilhete, chegada): o barco fica parado, boiando
  if (dialogue.isOpen) {
    rescueBar.hide();
    if (input.consumeInteract()) dialogue.advance();
    dialogue.update(delta);
    player.float(delta);
    hud.setPrompt(null);
    setObjective(null);
    compass.update(delta, boatPos, null);
    followCamera.update(delta);
    skybox.update(sceneManager.camera.position);
    return;
  }

  // tela de final aberta: o barco só boia e a tecla de interagir avança as páginas
  if (endScreen.isOpen) {
    rescueBar.hide();
    if (input.consumeInteract()) endScreen.advance();
    input.consumeJournal();
    player.float(delta);
    hud.setPrompt(null);
    setObjective(null);
    compass.update(delta, boatPos, null);
    followCamera.update(delta);
    skybox.update(sceneManager.camera.position);
    return;
  }

  // o reencontro está na tela e não há fala aberta (o abraço, a partida): o barco só boia
  if (grandScene.isOpen) {
    rescueBar.hide();
    input.consumeInteract();
    input.consumeJournal();
    player.float(delta);
    hud.setPrompt(null);
    setObjective(null);
    compass.update(delta, boatPos, null);
    followCamera.update(delta);
    skybox.update(sceneManager.camera.position);
    return;
  }

  // modo de pesca: o barco fica parado; senão, navega e esbarra nos sólidos
  // resgate em andamento (depois do pedido de socorro): dentro do aro o barco fica ancorado, só boiando. Assim a velocidade que
  // ele trazia da pesca não o leva para fora do aro nem impede a barra de encher (o resgate exige o barco quase parado)
  const rescuing =
    gameState.hasFlag('wreck-cry') && !gameState.hasFlag('dutra-rescued') && distTo(wreckPoint, boatPos) <= wreckPoint.radius;
  if (!fishing.active && !rescuing) {
    player.update(delta);
    collider.resolve(player.mesh.position, player.mesh.rotation.y);
    bounds.resolve(player.mesh.position); // parede invisível do mar
  } else {
    player.float(delta); // parado, mas ainda boiando nas ondas
  }

  // parado na zona (ou, depois da chegada, na água da ilha): a tecla de pescar entra no modo de pescaria
  const islandReached = gameState.hasFlag('island-reached');
  const inIslandWater = islandReached && distTo(island, boatPos) <= island.radius;
  const inFinalWater =
    gameState.hasFlag('final-reached') && !gameState.hasFlag('grandfather-met') && distTo(finalPoint, boatPos) <= finalPoint.radius;
  // o naufrágio também é ponto de pesca (até o pedido de socorro); no jogo livre o oceano inteiro é pescável
  const inWreckWater =
    gameState.hasFlag('note-found') && !gameState.hasFlag('wreck-cry') && !gameState.hasFlag('dutra-rescued') && distTo(wreckPoint, boatPos) <= wreckPoint.radius;
  const freePlay = gameState.hasFlag('free-play');
  const canFish = (freePlay || inSpot || inIslandWater || inFinalWater || inWreckWater) && !fishing.active && !transitioning;
  if (canFish) {
    if (input.consumeFishPress()) {
      // decide os peixes (data/fish.js): jogo livre = tudo; ilha = a casa (antes da cabana) ou os lendários (depois); naufrágio usa os da boia
      fishingAtWreck = !freePlay && inWreckWater;
      fishingAtFinal = !freePlay && inFinalWater && !inIslandWater;
      fishing.spotId = freePlay ? 'livre'
        : inIslandWater ? (gameState.hasFlag('cabin-read') ? 'ilha-lanterna-lenda' : 'ilha-lanterna')
        : fishingAtFinal ? 'ilha-final'
        : 'primeira-boia';
      fishing.start();
    }
  } else if (!fishing.active) {
    input.consumeFishPress();
    input.consumeFishRelease();
  }

  // cabana do avô: perto do cais da ilha, a tecla de interagir entra (o diário abre a cena `cabin`)
  const landing = lantern.getLanding();
  const nearCabin =
    islandReached && !fishing.active && !transitioning &&
    Math.hypot(boatPos.x - landing.x, boatPos.z - landing.z) <= landing.radius;
  const cabinLocked = !gameState.hasFlag('cabin-read') && cabinFishCount() < CABIN_FISH_GOAL;
  if (nearCabin) {
    if (input.consumeInteract()) {
      input.reset();
      hud.setPrompt(null);
      if (cabinLocked) {
        playScene('cabinLocked'); // a casa precisa ser alimentada primeiro
      } else {
        cabinScene.open(); // o interior da cabana aparece por baixo do diário
        audio.play('door');
        playScene('cabin', () => {
          cabinScene.close();
          gameState.setFlag('cabin-read');
        });
      }
    }
  } else if (!fishing.active) {
    input.consumeInteract(); // descarta toques soltos para não abrirem a cabana depois
  }
  const nearWall = !fishing.active && bounds.isNear(boatPos); // perto da parede invisível: rumo errado
  hud.setPrompt(
    nearWall && !dialogue.isOpen ? SEA_MESSAGES.wrongWay
      : nearCabin && !dialogue.isOpen ? `Pressione ${keyName('interact')} para ${cabinLocked ? 'examinar a cabana' : 'entrar na cabana'}`
      : canFish && !dialogue.isOpen ? `Pressione ${keyName('fish')} para pescar` : null
  );

  fishing.update(delta, elapsed);

  // diário: J abre (não durante a pesca nem durante uma cena)
  if (input.consumeJournal() && !fishing.active && !transitioning) {
    journal.open();
    audio.play('page');
  }

  // garrafa ou relíquia ao alcance: recolhe e abre a cena (garrafa) ou o cartão (relíquia)
  if (!fishing.active && !journal.isOpen && !transitioning) {
    const found = seaItems.getNearby(boatPos);
    if (found) {
      gameState.collectItem(found.id); // some do mar (onChange atualiza os itens)
      const item = ITEMS_BY_ID[found.id];
      input.reset();
      hud.setPrompt(null);
      (item.kind === 'bottle' ? bottleScene : itemCard).open(item);
      audio.play(item.kind === 'bottle' ? 'bottle' : 'relic');
    }
  }

  // lido o diário do avô, o Dutra pede para voltar para casa (também vale se recarregar com ?manter no meio)
  if (!pendingScene && gameState.hasFlag('cabin-read') && !gameState.hasFlag('dutra-home')) pendingScene = 'dutraHome';

  // pescados os peixes da ilha final, o avô aparece (também vale se recarregar com ?manter no meio)
  if (!pendingScene && finalFishCount() >= FINAL_FISH_GOAL && !gameState.hasFlag('grandfather-met')) pendingScene = 'grandfather';

  // a pesca terminou e há uma cena esperando (o bilhete do avô, o pedido do Dutra, o reencontro)
  if (pendingScene && !fishing.active && !transitioning && !dialogue.isOpen) {
    const id = pendingScene;
    pendingScene = null;
    if (id === 'note') {
      playScene('note', () => {
        gameState.setFlag('note-found');
        applyStage();
      });
    } else if (id === 'wreckCry') {
      playScene('wreckCry'); // depois dela a barra de resgate começa (flag 'wreck-cry' já ligada)
    } else if (id === 'dutraHome') {
      playScene('dutraHome', () => {
        gameState.setFlag('dutra-home'); // a bússola passa para o porto
        applyStage();
      });
    } else if (id === 'grandfather') {
      startGrandfatherScene();
    }
  }

  // resgate do Capitão Dutra: parado dentro do aro do naufrágio
  if (gameState.hasFlag('note-found') && gameState.hasFlag('wreck-cry') && !gameState.hasFlag('dutra-rescued') && !fishing.active && !transitioning) {
    const r = rescue.update(delta, boatPos, boatSpeed);
    if (r.inside) rescueBar.show(r);
    else rescueBar.hide();
    if (r.done) {
      rescueBar.hide();
      gameState.setFlag('dutra-rescued');
      audio.play('rescue');
      applyStage(); // a luz de socorro apaga, o aro some, o Dutra aparece no barco
      playScene('rescue');
    }
  } else {
    rescueBar.hide();
  }

  // chegou à Ilha da Lanterna: cena de chegada (depois dela, cabana e pesca lendária)
  const target = currentTarget();
  const inTarget = distTo(target, boatPos) <= target.radius;
  // a névoa se abre em volta do destino atual (a bússola mostra o caminho, a clareira mostra o fim dele)
  if (gameState.hasFlag('grandfather-met')) seaFog.clearFocus();
  else seaFog.setFocus(target.position.x, target.position.z, target.radius ?? 20);
  if (target === island && inTarget && !gameState.hasVisited(island.id) && !dialogue.isOpen) {
    gameState.visitIsland(island.id);
    playScene(gameState.hasFlag('dutra-rescued') ? 'islandDutra' : 'islandPlaceholder', () => gameState.setFlag('island-reached'));
  }

  // chegou ao aro da ilha final: as falas de chegada (depois dela, pescar até o avô aparecer)
  if (target === finalPoint && inTarget && !gameState.hasFlag('final-reached') && !fishing.active && !dialogue.isOpen && !transitioning) {
    gameState.setFlag('final-reached');
    gameState.visitIsland(finalPoint.id); // o aro fica verde e discreto
    playScene('finalArrival');
  }

  // chegou ao porto com o Dutra a bordo: a cena da volta (cais animado por baixo das falas)
  if (target === homePoint && distTo(homePoint, boatPos) <= HOME_ARRIVAL_RADIUS && !gameState.hasFlag('home-returned') && !fishing.active && !dialogue.isOpen && !transitioning) {
    homeScene.open();
    playScene('homecoming', () => {
      homeScene.close();
      gameState.setFlag('home-returned');
      applyStage(); // o aro do porto some
    });
  }

  // objetivo do HUD
  let objective = null;
  if (!fishing.active) {
    if (gameState.hasFlag('note-found')) {
      if (!gameState.hasFlag('dutra-rescued')) objective = inTarget ? (gameState.hasFlag('wreck-cry') ? 'wreckHere' : 'wreckFish') : 'goWreck';
      else if (!gameState.hasFlag('island-reached')) objective = inTarget ? 'islandHere' : 'goIslandDutra';
      else if (!gameState.hasFlag('cabin-read')) objective = cabinFishCount() < CABIN_FISH_GOAL ? 'cabinFish' : 'cabin';
      else if (!gameState.hasFlag('home-returned')) objective = 'goHome';
      else if (gameState.hasFlag('grandfather-met')) objective = gameState.hasFlag('free-play') ? null : 'finalDone'; // no jogo livre o cartão some
      else objective = gameState.hasFlag('final-reached') ? 'finalFish' : 'goFinal';
    }
    else if (inSpot) objective = 'fish';
    else objective = gameState.fishCaught === 0 ? 'goFishing' : 'backFishing';
  }
  setObjective(objective);

  // a água escurece para azul petróleo dentro da zona de pesca
  petrol += ((inSpot ? 1 : 0) - petrol) * dampFactor(1.6, delta);
  ocean.setPetrol(petrol);

  // bússola: aponta para o destino atual (some enquanto pesca e dentro do aro)
  const arrivedAtTarget = target === homePoint ? distTo(homePoint, boatPos) <= HOME_ARRIVAL_RADIUS : inTarget; // a do porto só some bem perto do cais
  const showCompass = !fishing.active && !arrivedAtTarget && !gameState.hasFlag('grandfather-met');
  compass.update(delta, boatPos, showCompass ? target.position : null);

  if (fishing.active) {
    updateFishingCamera(delta);
  } else {
    fishCamWasActive = false;
    followCamera.update(delta);
  }
  skybox.update(sceneManager.camera.position);
});

/** Câmera da pescaria: atrás do barco, enquadrando o marinheiro e a água do lançamento. */
function updateFishingCamera(delta) {
  const camera = sceneManager.camera;
  const boatPos = player.mesh.position;
  const yaw = player.mesh.rotation.y;
  const side = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)); // boreste no mundo

  fishLookDistance += (Math.max(fishing.focusDistance, 6) - fishLookDistance) * dampFactor(2.5, delta);
  _camWant.copy(FISH_CAM_OFFSET).applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw).add(boatPos);
  _camLook.copy(boatPos).addScaledVector(side, fishLookDistance * 0.5);
  _camLook.y = 0.6;

  if (!fishCamWasActive) {
    fishCamWasActive = true;
    _fishLook.copy(boatPos).setY(2); // começa olhando para o barco e desliza até o lançamento
  }
  camera.position.lerp(_camWant, dampFactor(2.5, delta));
  _fishLook.lerp(_camLook, dampFactor(3, delta));
  camera.lookAt(_fishLook);
}

// ---------- comandos de desenvolvedor (só em `npm run dev`; não existem no build) ----------
// Abra o console (F12) e use `dev.help()`. Nada disso aparece para o jogador.
if (import.meta.env.DEV) {
  /** Marcos da campanha, em ordem: `dev.stage(nome)` liga todos até ele. */
  const STAGES = ['note-found', 'dutra-rescued', 'island-reached', 'cabin-read', 'dutra-home', 'home-returned', 'final-reached', 'grandfather-met'];
  let autoTimer = null;

  const dev = {
    /** Pula o que estiver na tela (diálogo, garrafa, relíquia) pelo caminho normal: flags e objetivos avançam. Devolve true se pulou algo. */
    skip() {
      let did = false;
      if (bottleScene.isOpen) { bottleScene.close(); did = true; }
      if (itemCard.isOpen) { itemCard.close(); did = true; }
      if (dialogue.isOpen) { dialogue.skip(); did = true; }
      if (did) input.reset();
      return did;
    },
    /** Liga/desliga o pulo automático: enquanto ligado, pula todo diálogo e cena assim que abre (inclusive as em cadeia). */
    auto(on = true) {
      clearInterval(autoTimer);
      autoTimer = null;
      if (on) autoTimer = setInterval(() => dev.skip(), 150);
      return on ? 'auto-skip LIGADO (dev.auto(false) desliga)' : 'auto-skip desligado';
    },
    /** Salta para uma etapa da história ligando todas as flags até ela, ex.: dev.stage('dutra-rescued'). Sem argumento, lista as etapas. */
    stage(name) {
      const idx = STAGES.indexOf(name);
      if (idx === -1) return STAGES;
      gameState.completeTutorial('fishing'); // sem o painel de treino
      for (let i = 0; i <= idx; i++) gameState.setFlag(STAGES[i]);
      if (idx >= STAGES.indexOf('island-reached')) gameState.visitIsland(island.id); // senão a chegada à ilha tocaria de novo
      if (idx >= STAGES.indexOf('final-reached')) gameState.visitIsland(finalPoint.id);
      applyStage();
      return [...gameState.flags];
    },
    /** Liga uma ou mais flags soltas, ex.: dev.flag('cabin-read'). Não volta atrás: para zerar, recarregue (em dev o save já recomeça do zero). */
    flag(...names) {
      for (const name of names) gameState.setFlag(name);
      applyStage();
      return [...gameState.flags];
    },
    /** Abre a tela de final para ver os textos e o botão (não mexe nas flags; o jogo livre liga 'free-play'). */
    end() {
      endScreen.open({ onFree: () => gameState.setFlag('free-play') });
    },
    /** Flags ligadas agora. */
    flags: () => [...gameState.flags],
    help() {
      console.info(
        'dev.skip()            pula o diálogo/garrafa/relíquia aberto\n' +
        'dev.auto(true|false)  pula tudo sozinho enquanto ligado\n' +
        'dev.stage(nome)       salta para uma etapa (dev.stage() lista: ' + STAGES.join(', ') + ')\n' +
        'dev.flag(nome, ...)   liga flags soltas (ex.: final-fish-1)\n' +
        'dev.end()             abre a tela de final\n' +
        'dev.flag(\'cabin-fish-1\',\'cabin-fish-2\',\'cabin-fish-3\')  destranca a cabana sem pescar\n' +
        'dev.flags()           flags ligadas'
      );
    },
  };
  window.dev = dev;
  console.info('[dev] comandos de desenvolvedor prontos: dev.help()');
}