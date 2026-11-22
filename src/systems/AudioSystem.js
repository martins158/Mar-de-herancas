// src/systems/AudioSystem.js

/**
 * AudioSystem (v2, refeito do zero)
 * Áudio BÁSICO do jogo inteiro, gerado por código com a Web Audio API (nenhum arquivo de som).
 *
 * O QUE MUDOU EM RELAÇÃO À v1 (e por quê):
 *   A v1 tinha um "pad" de osciladores ligados o tempo todo + um zumbido grave de 55 Hz + um filtro de vento
 *   ressonante (Q alto): tudo isso soma num "tuuuuuu" contínuo. Agora NÃO EXISTE nenhum oscilador soando
 *   sem parar. Tudo o que é tom tem começo, meio e fim, e entre uma coisa e outra há SILÊNCIO (só o mar).
 *
 *   - MÚSICA: violão/harpa sintetizado (Karplus-Strong: uma corda dedilhada de verdade, não uma onda eletrônica).
 *     A cada "compasso" toca um arpejo lento sobre o acorde do momento; às vezes entra uma melodinha de
 *     2 a 4 notas só com notas do próprio acorde (por isso sempre combina); depois vem uma PAUSA e o mar
 *     fica sozinho. Tudo passa por uma sala com eco (reverb) e por um filtro que escurece o som por clima.
 *   - AMBIENTE (em laço): mar, ondas que quebram (cada onda é única), vento SUAVE (sem assobio), esteira do
 *     barco, lareira da cabana. Pontuais: gaivotas, sino de boia ao longe, rangidos de madeira.
 *   - GAIVOTAS: refeitas. 3 tipos reais de grito ("miado", "kiô-kiô" e o "grito longo" de cabeça para trás),
 *     voz rica em harmônicos, tremor irregular de tom, aspereza e formantes.
 *   - EFEITOS: máquina de escrever (notas da escala do clima), menu, diário, porta, pescaria, garrafa,
 *     relíquia e resgate. Os "apitos" agora são cordas dedilhadas e sinos, tudo na mesma tonalidade (lá menor).
 *
 * O navegador só libera o som depois de um clique ou tecla: o sistema espera o primeiro (pointerdown ou
 * keydown) e liga sozinho. Antes disso, play() e update() não fazem nada (e não dão erro).
 * O volume vem de `settings.volume` (0..1, começa em 0,7), com curva ao quadrado (`MIX.master × volume²`), e muda na hora.
 * A aba escondida suspende o som. Se ainda estiver alto demais, baixe `MIX.master`; se alguma camada se destacar, ajuste a dela em MIX.
 * PAUSA: `setPaused(true)` suspende o som (o jogo pausado fica em silêncio) e `setPaused(false)` retoma.
 *
 * Tudo que se ajusta a olho (ouvido) fica em MIX (volumes), MOODS (acordes, andamento e brilho) e nas
 * funções de `play()` (cada efeito é uma receita curta de tons e ruídos).
 *
 * A API pública NÃO mudou (FishingSystem, DialogueBox e main.js continuam iguais):
 *   const audio = new AudioSystem({ settings });
 *   audio.play('ui');                       // efeito pontual (nomes em SOUNDS)
 *   audio.update(delta, { phase, speed, fishing, scene, mood });   // todo quadro
 *       // phase: 'menu'|'harbor'|'sailing'...  speed: u/s do barco  fishing: está pescando?
 *       // scene: 'cabin' | 'home' | null (cena de tela cheia aberta)
 *       // mood: 'harbor' | 'sea' | 'island' | 'home' (música)
 *   // pescaria (o FishingSystem chama):
 *   audio.fishingPhase('charging'); audio.setCharge(0.7); audio.setReel(held, progress);
 *   audio.setPaused(true);                  // pausa do jogo (Esc): silêncio; setPaused(false) volta
 *   audio.dispose();
 */

/** Volumes de cada camada (0..1, antes do volume geral). Ajuste a olho. `master` é o volume geral máximo: o do menu (settings.volume) multiplica por ele. */
export const MIX = {
  master: 0.12, // volume geral MÁXIMO: ver _build() (depois do compressor) e _applyVolume() (curva ao quadrado)
  sfx: 0.8,
  ambience: 0.7,
  music: 0.6,
  sea: 0.5, // o mar de fundo (a "cama" de todo o áudio)
  wash: 0.3, // chiado suave da água
  wind: 0.16, // vento (agora largo e macio, sem assobio)
  wake: 0.08, // esteira do barco
  fire: 0.1, // lareira da cabana
  surf: 0.3, // a massa de água de cada onda (sobe devagar, recua devagar)
  fizz: 0.05, // a espuma que chia logo depois da crista
  gull: 0.3, // gaivotas ao fundo
  bell: 0.07, // sino de boia ao longe
  pluck: 0.2, // volume das cordas dedilhadas (a música)
  reverb: 0.35, // quanto da música vai para o eco (a sala)
};

/**
 * Clima da música. Cada clima tem:
 *   key    — nota-base (Hz) do acorde;
 *   bright — brilho da música: frequência (Hz) do filtro que escurece o som (menor = mais abafado, mais grave);
 *   scale  — escala em semitons a partir do tom (usada nos tiques da fala);
 *   beat   — andamento: segundos entre as notas do arpejo (maior = mais lento);
 *   skip   — chance (0..1) de pular uma nota do arpejo (mais pausas = mais respiro e tensão);
 *   progs  — acordes [grau em semitons, tipo] pelos quais a música caminha sozinha (`progs[0]` é a casa).
 * Tipos de acorde: minor, major, open (só quinta).
 */
export const MOODS = {
  harbor: { key: 110, bright: 4200, scale: [0, 3, 5, 7, 10], beat: 1.0, skip: 0.1, progs: [[0, 'minor'], [-4, 'major'], [3, 'major'], [-2, 'major'], [-5, 'minor'], [-7, 'minor']] }, // lá menor: melancolia contida
  sea: { key: 146.8, bright: 4600, scale: [0, 3, 5, 7, 10], beat: 0.85, skip: 0.1, progs: [[0, 'minor'], [-4, 'major'], [3, 'major'], [-2, 'major'], [-5, 'minor'], [-7, 'minor']] }, // ré menor: a travessia, um pouco mais andando
  island: { key: 110, bright: 2600, scale: [0, 1, 3, 7, 8], beat: 1.3, skip: 0.28, progs: [[0, 'minor'], [1, 'major'], [-2, 'minor'], [-4, 'minor'], [-5, 'major']] }, // grave, lento e cheio de pausas: a ilha
  home: { key: 110, bright: 5200, scale: [0, 2, 4, 7, 9], beat: 1.05, skip: 0.1, progs: [[0, 'open'], [-4, 'open'], [3, 'open'], [-2, 'open'], [-7, 'open']] }, // quinta aberta: a volta
};

/** Frequências de um acorde: o baixo (grau da progressão) e 3 vozes uma oitava acima. */
function voicing(key, semi, quality) {
  const shape = { minor: [0, 3, 7], major: [0, 4, 7], open: [0, 7, 12] }[quality];
  const root = key * 2 ** (semi / 12);
  return [root, ...shape.map((n) => root * 2 ** ((n + 12) / 12))];
}

export const SOUNDS = [
  'tick', 'tickYou', 'advance', 'ui', 'page', 'door', 'creak', 'pop', 'gull',
  'pickup', 'cast', 'splash', 'bite', 'catch', 'lost', 'stow', 'bottle', 'relic', 'rescue',
];

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Desenhos de arpejo: índices em [baixo, v1, v2, v3, v1×2, v2×2, v3×2]. Lentos e sempre subindo/descendo por perto. */
const ARPEGGIOS = [
  [0, 1, 2, 3, 2, 1],
  [0, 2, 3, 5, 3, 2],
  [0, 1, 3, 4, 3, 1, 2],
  [0, 3, 2, 4, 2, 3, 5],
  [0, 1, 2, 4, 5, 4, 2, 1],
];

export class AudioSystem {
  constructor({ settings = null } = {}) {
    this.settings = settings;
    this.ctx = null;
    this._mood = null;
    this._paused = false; // o jogo está pausado: o som fica suspenso
    this._castPower = 0.6; // última força de lançamento (0..1), usada pelo som da linha
    this._reel = false;
    this._reelHeld = false;
    this._reelTimer = 0;
    this._charge = null;
    this._next = { creak: 0, gull: 0, pop: 0, wave: 0, bar: 0, bell: 0 };
    this._progIdx = 0; // acorde atual da progressão do clima
    this._barsLeft = 2; // quantos compassos tocam antes da próxima pausa de silêncio
    this._chord = null;
    this._pluckCache = new Map(); // cordas dedilhadas já geradas (uma por comprimento de corda)
    this._phases = Array.from({ length: 6 }, () => Math.random() * 6.283); // fases das oscilações lentas do mar

    this._unlock = () => {
      this.unlock();
      if (this.ctx?.state === 'running') this._removeUnlockListeners();
    };
    this._onVisibility = () => {
      if (!this.ctx) return;
      if (document.hidden) this.ctx.suspend?.();
      else if (!this._paused) this.ctx.resume?.();
    };
    window.addEventListener('pointerdown', this._unlock);
    window.addEventListener('keydown', this._unlock);
    document.addEventListener('visibilitychange', this._onVisibility);
    this._unsubscribe = settings?.onChange?.(() => this._applyVolume());
  }

  _removeUnlockListeners() {
    window.removeEventListener('pointerdown', this._unlock);
    window.removeEventListener('keydown', this._unlock);
  }

  /** Cria (ou retoma) o AudioContext. Chamado sozinho no 1º clique/tecla. */
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended' && !this._paused) this.ctx.resume?.();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this._build();
      if (!this._paused) this.ctx.resume?.();
    } catch (error) {
      console.warn('[AudioSystem] áudio indisponível:', error);
      this.ctx = null;
    }
  }

  /** Pausa/retoma o som junto do jogo (Esc). Pausado = silêncio total; antes do 1º clique só guarda o estado. */
  setPaused(paused) {
    this._paused = Boolean(paused);
    if (!this.ctx) return;
    if (this._paused) this.ctx.suspend?.();
    else if (!document.hidden) this.ctx.resume?.();
  }

  // ------------------------------------------------------------------ montagem

  _build() {
    const c = this.ctx;
    // cadeia: barramentos (sfx, ambiente, música) → compressor → VOLUME GERAL → saída.
    // O volume geral vem DEPOIS do compressor, senão o compressor "devolve" o que o volume tirou.
    this.master = c.createGain();
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 24;
    comp.ratio.value = 3;
    comp.attack.value = 0.01;
    comp.release.value = 0.35; // suave: não "bombeia" o mar a cada nota
    comp.connect(this.master);
    this.master.connect(c.destination);
    this.bus = {};
    for (const [name, vol] of Object.entries({ sfx: MIX.sfx, amb: MIX.ambience })) {
      const g = c.createGain();
      g.gain.value = vol;
      g.connect(comp);
      this.bus[name] = g;
    }
    // música: ganho → filtro que escurece (o "brilho" do clima) → compressor; e uma parte vai para o eco
    const music = c.createGain();
    music.gain.value = MIX.music;
    this.musicLP = c.createBiquadFilter();
    this.musicLP.type = 'lowpass';
    this.musicLP.frequency.value = MOODS.harbor.bright;
    this.musicLP.Q.value = 0.4;
    music.connect(this.musicLP);
    this.musicLP.connect(comp);
    this.bus.music = music;
    // eco (uma sala grande e escura): gerado por código, sem arquivo
    const reverb = c.createConvolver();
    reverb.buffer = this._impulse(3);
    const send = c.createGain();
    send.gain.value = MIX.reverb;
    this.musicLP.connect(send);
    send.connect(reverb);
    reverb.connect(comp);
    this._reverb = reverb; // as gaivotas e o sino distantes também entram no eco
    this._applyVolume(true);
    // confirma no console (F12) qual versão do áudio está rodando; se a mensagem não aparecer, o arquivo antigo ainda está em uso
    console.info(`[Audio v2] volume geral máx. ${MIX.master}, curva ao quadrado; menu em ${Math.round((this.settings?.volume ?? 0.7) * 100)}%`);

    this._noise = { white: this._noiseBuffer('white'), pink: this._noiseBuffer('pink'), brown: this._noiseBuffer('brown') };
    this.L = {
      sea: this._loop('brown', 'lowpass', 420, 0.5),
      wash: this._loop('pink', 'bandpass', 900, 0.35),
      wind: this._loop('pink', 'lowpass', 700, 0.4), // vento: ruído largo e macio. Q BAIXO de propósito: Q alto faz o assobio "uuuu"
      wake: this._loop('pink', 'bandpass', 1100, 0.4), // esteira: espuma macia, não chiado
      fire: this._loop('pink', 'highpass', 3500, 0.7),
      surf: this._loop('pink', 'bandpass', 650, 0.35), // a onda chegando; só as ondas (_surf) mexem no volume
      fizz: this._loop('white', 'highpass', 4500, 0.6), // a espuma depois da crista
    };

    this._mood = 'harbor';
    this._progIdx = 0;
    this._chord = voicing(MOODS.harbor.key, ...MOODS.harbor.progs[0]);
    const t0 = c.currentTime;
    this._next = { creak: 0, gull: t0 + rand(7, 13), pop: 0, wave: t0 + 3, bar: t0 + rand(2.5, 4.5), bell: t0 + rand(25, 45) };
  }

  /** Resposta ao impulso de uma sala (ruído que decai, escurecido): o eco da música. */
  _impulse(seconds) {
    const c = this.ctx;
    const length = Math.floor(c.sampleRate * seconds);
    const buffer = c.createBuffer(2, length, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buffer.getChannelData(ch);
      let y = 0;
      for (let i = 0; i < length; i++) {
        y += 0.3 * ((Math.random() * 2 - 1) - y); // passa-baixa simples: eco escuro
        d[i] = y * (1 - i / length) ** 2.6;
      }
    }
    return buffer;
  }

  _applyVolume(instant = false) {
    if (!this.master) return;
    const v = clamp(this.settings?.volume ?? 0.7, 0, 1);
    // curva ao quadrado: o ouvido sente o volume em escala logarítmica, então 70% no menu soa como ~70% de verdade
    const gain = MIX.master * v * v;
    const now = this.ctx.currentTime;
    if (instant) this.master.gain.value = gain;
    else this.master.gain.setTargetAtTime(gain, now, 0.05);
  }

  /**
   * Ruído de 12 s com o fim fundido ao começo (equal-power, 1 s) para o laço não ter emenda. Cada laço usa
   * 2 leitores de velocidades ligeiramente diferentes (ver _loop), então a repetição nunca se alinha.
   */
  _noiseBuffer(kind) {
    const c = this.ctx;
    const fade = c.sampleRate; // 1 s
    const length = c.sampleRate * 12;
    const raw = new Float32Array(length + fade);
    let b0 = 0, b1 = 0, b2 = 0, last = 0;
    for (let i = 0; i < raw.length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') raw[i] = w;
      else if (kind === 'pink') {
        b0 = 0.99765 * b0 + w * 0.099046;
        b1 = 0.963 * b1 + w * 0.2965164;
        b2 = 0.57 * b2 + w * 1.0526913;
        raw[i] = (b0 + b1 + b2 + w * 0.1848) * 0.3;
      } else {
        last = (last + 0.02 * w) / 1.02;
        raw[i] = last * 3.5;
      }
    }
    const buffer = c.createBuffer(1, length, c.sampleRate);
    const d = buffer.getChannelData(0);
    d.set(raw.subarray(0, length));
    for (let i = 0; i < fade; i++) {
      const a = (i / fade) * (Math.PI / 2);
      d[i] = raw[i] * Math.sin(a) + raw[length + i] * Math.cos(a);
    }
    return buffer;
  }

  /** Ponto de partida aleatório dentro do ruído, sem estourar o fim do buffer. */
  _noiseOffset(kind, dur) {
    return Math.random() * Math.max(0, this._noise[kind].duration - dur - 0.5);
  }

  /** Ruído em laço → filtro → ganho (começa mudo; o update() ajusta). Dois leitores de velocidades diferentes. */
  _loop(kind, filterType, freq, q) {
    const c = this.ctx;
    const f = c.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.value = 0;
    f.connect(g);
    g.connect(this.bus.amb);
    const sources = [];
    for (const rate of [1, 1.013]) {
      const src = c.createBufferSource();
      src.buffer = this._noise[kind];
      src.loop = true;
      src.playbackRate.value = rate;
      const part = c.createGain();
      part.gain.value = 0.72; // 2 leitores somados soam como 1
      src.connect(part);
      part.connect(f);
      src.start(c.currentTime, Math.random() * src.buffer.duration);
      sources.push(src);
    }
    return { src: sources[0], sources, f, g };
  }

  // ------------------------------------------------------------------ todo quadro

  update(delta, st = {}) {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const now = c.currentTime;
    const sailing = st.phase === 'sailing';
    const cabin = st.scene === 'cabin';
    const home = st.scene === 'home';
    const fishing = !!st.fishing;
    const island = st.mood === 'island';
    const sp = Math.min(Math.max(st.speed || 0, 0) / 12, 1);
    // a "respiração" das ondas: soma de 3 oscilações lentas que não se alinham (sem ciclo audível)
    const slow = (a, b, c2) => 0.55 * Math.sin(now * a + this._phases[0]) + 0.3 * Math.sin(now * b + this._phases[1]) + 0.15 * Math.sin(now * c2 + this._phases[2]);
    const swell = 0.5 + 0.5 * slow(0.45, 0.173, 0.071);
    const set = (param, value, tc = 0.5) => param.setTargetAtTime(value, now, tc);

    set(this.L.sea.g.gain, MIX.sea * (cabin ? 0.12 : home ? 0.7 : sailing ? 1 : 0.6) * (0.85 + 0.15 * swell));
    set(this.L.sea.f.frequency, cabin ? 180 : 420, 0.6);
    set(this.L.wash.g.gain, MIX.wash * 0.55 * (cabin ? 0.05 : home ? 0.9 : sailing ? 0.7 : 0.5) * (0.75 + 0.25 * swell)); // chiado de fundo quase constante: as ondas de verdade vêm de _surf()
    set(this.L.wind.f.frequency, 500 + 450 * sp + 200 * slow(0.31, 0.117, 0.049), 0.8); // o vento só "abre" e "fecha", sem ressonar
    set(this.L.wind.g.gain, MIX.wind * (island ? 1.3 : 1) * (cabin ? 0.1 : sailing ? 0.35 + 0.65 * sp : 0.3) * (0.7 + 0.3 * (0.5 + 0.5 * slow(0.21, 0.087, 0.043))), 1.2); // rajadas que vêm e vão
    set(this.L.wake.g.gain, sailing && !fishing && !st.scene ? MIX.wake * sp * sp : 0, 0.6); // sobe com o quadrado da velocidade: devagar quase não se ouve
    set(this.L.fire.g.gain, cabin ? MIX.fire : 0, 0.6);

    if (st.mood && st.mood !== this._mood && MOODS[st.mood]) this._setMood(st.mood);

    // eventos aleatórios
    const n = this._next;
    if (now >= n.creak) {
      if (cabin || sailing || home) this._creak(cabin ? 1 : 0.7);
      n.creak = now + (cabin ? rand(5, 11) : rand(10, 22));
    }
    if (now >= n.gull) {
      // gaivotas ao fundo, bem espaçadas; nunca na cabana nem na ilha (lá o silêncio pesa)
      if (!cabin && !island) {
        this._gull(rand(0.35, 0.9));
        if (Math.random() < 0.3) this._gull(rand(0.6, 1), rand(1, 2.6)); // às vezes uma segunda, mais longe, respondendo
      }
      n.gull = now + (home ? rand(12, 20) : rand(16, 28));
    }
    if (now >= n.pop) {
      if (cabin) this.play('pop');
      n.pop = now + rand(0.12, 0.9);
    }
    // uma onda de verdade a cada 7 a 13 s (intervalo irregular); na cabana quase não se ouve
    if (now >= n.wave) {
      this._surf(cabin ? 0.08 : home ? 1 : sailing ? 0.9 : 0.75);
      n.wave = now + rand(7, 13);
    }
    // sino de boia ao longe (dois toques, "dim-dom"); na ilha é mais grave; na cabana e na volta ao porto não toca
    if (now >= n.bell) {
      if (!cabin && !home) {
        const m = MOODS[this._mood] ?? MOODS.harbor;
        const freq = island ? m.key * 2 : m.key * 4 * 2 ** (pick([0, 3, 7]) / 12);
        this._bell({ freq, far: rand(0.6, 0.95) });
      }
      n.bell = now + rand(30, 60);
    }
    // música: um compasso de arpejo de corda, às vezes uma melodia, depois PAUSA (só o mar)
    if (now >= n.bar) {
      n.bar = cabin ? now + 6 : now + this._bar();
    }

    // carretilha da pesca
    if (this._reel) {
      this._reelTimer += delta;
      const every = this._reelHeld ? 0.085 : 0.24;
      if (this._reelTimer >= every) {
        this._reelTimer = 0;
        if (this._reelHeld) {
          this._burst({ dur: 0.025, type: 'highpass', freq: 2600, vol: 0.1 });
          this._tone({ freq: 95, dur: 0.03, type: 'square', vol: 0.03 });
        } else {
          this._burst({ dur: 0.06, type: 'lowpass', freq: 1400, vol: 0.04 });
        }
      }
    }
  }

  // ------------------------------------------------------------------ música

  _setMood(mood) {
    const c = this.ctx;
    this._mood = mood;
    this._goChord(0); // cada clima começa em casa (o 1º acorde da progressão)
    this._barsLeft = 2;
    this.musicLP.frequency.setTargetAtTime(MOODS[mood].bright, c.currentTime, 2);
    this._next.bar = c.currentTime + rand(2, 4); // o clima novo se anuncia logo
  }

  /** Leva a música ao acorde `index` da progressão do clima. */
  _goChord(index) {
    const m = MOODS[this._mood];
    this._progIdx = index;
    this._chord = voicing(m.key, ...m.progs[index]);
  }

  /** Próximo acorde: volta para casa com frequência (dá centro tonal); senão, qualquer outro. */
  _nextChord() {
    const n = MOODS[this._mood].progs.length;
    let i = this._progIdx;
    if (i !== 0 && Math.random() < 0.4) i = 0;
    else while (i === this._progIdx) i = Math.floor(Math.random() * n);
    this._goChord(i);
  }

  /**
   * Toca UM compasso e devolve em quantos segundos começa o próximo.
   * Alguns compassos tocam um arpejo lento (corda dedilhada) sobre o acorde do momento, e às vezes entra por
   * cima uma melodinha só com notas do mesmo acorde (nunca desafina). Depois de 2 a 4 compassos vem uma pausa
   * longa de silêncio, em que só o mar toca: a música respira em vez de ficar "ligada" o tempo todo.
   */
  _bar() {
    const m = MOODS[this._mood] ?? MOODS.harbor;
    if (this._barsLeft <= 0) {
      this._barsLeft = 2 + Math.floor(rand(0, 3));
      return rand(10, 18);
    }
    this._barsLeft -= 1;
    this._nextChord();
    const [bass, a, b, d] = this._chord;
    const pool = [bass, a, b, d, a * 2, b * 2, d * 2];
    const beat = m.beat * rand(0.92, 1.08);

    // arpejo
    const pattern = pick(ARPEGGIOS);
    let at = 0;
    pattern.forEach((idx, i) => {
      if (i > 0 && Math.random() < m.skip) {
        at += beat;
        return;
      }
      const vel = idx === 0 ? 1.1 : rand(0.5, 0.8);
      this._pluck({ freq: pool[idx], vol: MIX.pluck * vel, delay: Math.max(0, at + rand(-0.02, 0.03)) });
      at += beat;
    });

    // melodia (só notas do acorde, uma oitava ou duas acima): 2 a 4 notas, devagar
    if (Math.random() < 0.55) {
      const tones = [a * 2, b * 2, d * 2, a * 4, b * 4];
      let idx = Math.floor(rand(0, 3));
      let mAt = beat * rand(1.5, 3);
      const count = 2 + Math.floor(rand(0, 3));
      for (let k = 0; k < count; k++) {
        this._pluck({ freq: tones[idx], vol: MIX.pluck * rand(0.45, 0.62), delay: mAt });
        idx = clamp(idx + pick([-1, -1, 1, 1, 2, -2, 0]), 0, tones.length - 1);
        mAt += beat * rand(1.2, 2.4);
      }
    }
    return at + rand(1.5, 4);
  }

  /**
   * Corda dedilhada (Karplus-Strong): enche uma "corda" de ruído e a deixa vibrar, perdendo as notas agudas
   * mais rápido que as graves (como uma corda de verdade). O resultado é gerado UMA vez por comprimento de corda
   * e guardado; a afinação exata vem da velocidade de leitura (playbackRate).
   */
  _pluckBuffer(L) {
    const cached = this._pluckCache.get(L);
    if (cached) return cached;
    const c = this.ctx;
    const sr = c.sampleRate;
    const len = Math.floor(sr * 4);
    const out = new Float32Array(len);
    const freq = sr / L;
    // a "palhetada": ruído suavizado (um passa-baixa deixa o ataque macio, de dedo, não de palheta)
    let y = 0;
    let mean = 0;
    for (let i = 0; i <= L; i++) {
      y += 0.5 * ((Math.random() * 2 - 1) - y);
      out[i] = y;
      mean += y;
    }
    mean /= L + 1;
    for (let i = 0; i <= L; i++) out[i] -= mean;
    // a corda vibrando: média de duas amostras (perde o agudo) vezes um fator que dá ~1,4 s de meia-vida
    const rho = 0.5 ** (1 / (freq * 1.4));
    for (let i = L + 1; i < len; i++) out[i] = rho * 0.5 * (out[i - L] + out[i - L - 1]);
    // normaliza e fecha o final sem estalo
    let peak = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(out[i]));
    const norm = peak > 0 ? 1 / peak : 1;
    const taper = Math.floor(sr * 0.5);
    for (let i = 0; i < len; i++) {
      const fadeOut = i > len - taper ? Math.cos(((i - (len - taper)) / taper) * (Math.PI / 2)) : 1;
      out[i] *= norm * fadeOut;
    }
    const buffer = c.createBuffer(1, len, sr);
    buffer.getChannelData(0).set(out);
    if (this._pluckCache.size > 90) this._pluckCache.delete(this._pluckCache.keys().next().value);
    this._pluckCache.set(L, buffer);
    return buffer;
  }

  /** Toca uma corda dedilhada na afinação `freq`. `bus`: 'music' (com eco) ou 'sfx'. */
  _pluck({ freq, vol = MIX.pluck, delay = 0, bus = 'music', pan = null }) {
    const c = this.ctx;
    const t = c.currentTime + delay;
    const L = Math.max(2, Math.round(c.sampleRate / freq));
    const src = c.createBufferSource();
    src.buffer = this._pluckBuffer(L);
    src.playbackRate.value = ((freq * L) / c.sampleRate) * (1 + rand(-0.0012, 0.0012)); // afina exatamente + um fiapo de imperfeição humana
    const g = c.createGain();
    g.gain.value = vol;
    src.connect(g);
    let last = g;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = pan ?? rand(-0.35, 0.35);
      g.connect(p);
      last = p;
    }
    last.connect(this.bus[bus]);
    src.start(t);
  }

  // ------------------------------------------------------------------ ondas, gaivotas, sino, rangido

  /**
   * Uma onda chegando e recuando, como no mar de verdade: a massa de água sobe DEVAGAR (2,4 a 4 s) até a crista e
   * recua mais devagar ainda (4,5 a 7,5 s), com o som ficando um pouco mais brilhante na crista; logo depois dela
   * chega a espuma, que chia e some. Cada onda tem tamanho, tempo e brilho sorteados.
   */
  _surf(strength = 0.9) {
    const c = this.ctx;
    const t = c.currentTime;
    const rise = rand(2.4, 4);
    const fall = rand(4.5, 7.5);
    const peak = rand(0.5, 1) * strength;
    const { surf, fizz } = this.L;
    surf.g.gain.setValueAtTime(surf.g.gain.value, t);
    surf.g.gain.linearRampToValueAtTime(MIX.surf * peak, t + rise);
    surf.g.gain.setTargetAtTime(0, t + rise, fall / 3.5);
    surf.f.frequency.setValueAtTime(surf.f.frequency.value, t);
    surf.f.frequency.linearRampToValueAtTime(rand(850, 1200), t + rise);
    surf.f.frequency.setTargetAtTime(560, t + rise, fall / 3);
    fizz.g.gain.setValueAtTime(fizz.g.gain.value, t);
    fizz.g.gain.setValueAtTime(fizz.g.gain.value, t + rise * 0.7);
    fizz.g.gain.linearRampToValueAtTime(MIX.fizz * peak, t + rise * 1.05);
    fizz.g.gain.setTargetAtTime(0, t + rise * 1.05, fall / 4);
  }

  /** Forma de onda da voz da gaivota: muitos harmônicos (voz "serrilhada" e anasalada), com os pares um pouco mais fracos. */
  _gullWave() {
    if (this._gullWaveCache) return this._gullWaveCache;
    const real = new Float32Array(41);
    const imag = new Float32Array(41);
    for (let h = 1; h <= 40; h++) imag[h] = (1 / h ** 0.9) * (h % 2 ? 1 : 0.75);
    this._gullWaveCache = this.ctx.createPeriodicWave(real, imag);
    return this._gullWaveCache;
  }

  /**
   * Uma gaivota ao longe, em um de 3 gritos reais:
   *   - 'mew'  : o "miado" (1 a 2 notas longas, sobem e caem);
   *   - 'kyow' : o "kiô-kiô-kiô" (2 a 4 gritos curtos e secos);
   *   - 'long' : o grito longo, de cabeça para trás (6 a 8 notas que começam agudas e vão caindo e se alongando).
   * `far` (0 perto a 1 longe) deixa o som mais baixo, mais abafado e com mais eco. `delay` (s) atrasa a gaivota
   * (para uma segunda responder).
   */
  _gull(far = 0.7, delay = 0, kind = null) {
    const c = this.ctx;
    const t0 = c.currentTime + delay;
    const out = c.createGain();
    out.gain.value = MIX.gull * (1 - 0.6 * far);
    const lp = c.createBiquadFilter(); // longe = abafado
    lp.type = 'lowpass';
    lp.frequency.value = 5800 - 3800 * far;
    out.connect(lp);
    let tail = lp;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = rand(-0.7, 0.7);
      lp.connect(p);
      tail = p;
    }
    tail.connect(this.bus.amb);
    const wet = c.createGain(); // longe = mais eco
    wet.gain.value = 0.08 + 0.32 * far;
    lp.connect(wet);
    wet.connect(this._reverb);

    const base = rand(1250, 1650);
    const type = kind ?? pick(['mew', 'kyow', 'kyow', 'long']);
    const notes = [];
    if (type === 'mew') {
      const count = 1 + Math.floor(rand(0, 2));
      for (let i = 0; i < count; i++) notes.push({ dur: rand(0.45, 0.62), f: base * (1 - i * 0.06), amp: 1 - i * 0.2, gap: rand(0.2, 0.32), peakAt: 0.3, from: 0.8, to: 0.68 });
    } else if (type === 'kyow') {
      const count = 2 + Math.floor(rand(0, 3));
      for (let i = 0; i < count; i++) notes.push({ dur: rand(0.26, 0.34), f: base * (1 - i * 0.03), amp: 1 - i * 0.12, gap: rand(0.12, 0.2), peakAt: 0.18, from: 0.7, to: 0.6 });
    } else {
      const count = 6 + Math.floor(rand(0, 3));
      for (let i = 0; i < count; i++) {
        const bell = Math.sin(((i + 0.7) / (count + 0.4)) * Math.PI); // começa e termina mais baixo
        notes.push({ dur: 0.24 + i * 0.022, f: base * 1.12 * (1 - i * 0.035), amp: 0.5 + 0.5 * bell, gap: 0.15 + i * 0.012, peakAt: 0.22, from: 0.72, to: 0.62 });
      }
    }
    let t = t0;
    for (const note of notes) {
      this._gullNote(t, note, out);
      t += note.dur + note.gap;
    }
  }

  /** Um grito: voz serrilhada (2 vozes levemente desafinadas) → formantes → aspereza → envelope, mais um sopro de ar. */
  _gullNote(t, { dur, f, amp, peakAt, from, to }, out) {
    const c = this.ctx;
    // contorno de tom: sobe rápido até o pico, cai devagar; com tremor irregular (jitter) e vibrato rápido
    const N = 48;
    const curve = new Float32Array(N);
    let jitter = 0;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      const shape = u < peakAt ? from + (1.06 - from) * Math.sin((u / peakAt) * (Math.PI / 2)) : 1.06 - (1.06 - to) * ((u - peakAt) / (1 - peakAt)) ** 0.85;
      jitter += (rand(-1, 1) * 0.014 - jitter) * 0.4;
      curve[i] = f * shape * (1 + jitter + 0.012 * Math.sin(u * dur * 2 * Math.PI * 31));
    }
    const wave = this._gullWave();
    const mix = c.createGain();
    const oscs = [0, 9].map((cents) => {
      const o = c.createOscillator();
      o.setPeriodicWave(wave);
      o.detune.value = cents;
      o.frequency.setValueCurveAtTime(curve, t, dur);
      o.connect(mix);
      return o;
    });
    const rough = c.createGain(); // aspereza: a voz da gaivota "raspa" (modulação de amplitude rápida)
    rough.gain.value = 0.8;
    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.value = rand(60, 85);
    lfoGain.gain.value = 0.2;
    lfo.connect(lfoGain);
    lfoGain.connect(rough.gain);
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(amp, t + 0.03);
    env.gain.exponentialRampToValueAtTime(amp * 0.55, t + dur * 0.6);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const [freq, q, level] of [[1500, 3.5, 5], [2800, 5, 2.6], [4200, 6, 1.1]]) { // formantes: a "cor" da voz (nasal e aguda)
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = q;
      const g = c.createGain();
      g.gain.value = level;
      mix.connect(bp);
      bp.connect(g);
      g.connect(rough);
    }
    rough.connect(env);
    env.connect(out);
    for (const n of [...oscs, lfo]) {
      n.start(t);
      n.stop(t + dur + 0.05);
    }
    // sopro de ar junto do grito
    const breath = c.createBufferSource();
    breath.buffer = this._noise.pink;
    const bf = c.createBiquadFilter();
    bf.type = 'bandpass';
    bf.frequency.value = 2800;
    bf.Q.value = 0.9;
    const bg = c.createGain();
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.linearRampToValueAtTime(0.3 * amp, t + 0.03);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    breath.connect(bf);
    bf.connect(bg);
    bg.connect(out);
    breath.start(t, this._noiseOffset('pink', dur));
    breath.stop(t + dur + 0.05);
  }

  /**
   * Sino de boia ao longe: dois toques ("dim-dom", o segundo mais grave). Um sino de verdade tem parciais que NÃO
   * são múltiplos exatos (2, 2,76, 5,4...), e cada um morre numa velocidade: é isso que o faz soar como metal,
   * e não como um apito. Soa curto e some, nunca fica ligado.
   */
  _bell({ freq, vol = MIX.bell, far = 0.6, strikes = 2 }) {
    const c = this.ctx;
    const t0 = c.currentTime;
    const out = c.createGain();
    out.gain.value = vol * (1 - 0.5 * far);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 6000 - 3800 * far;
    out.connect(lp);
    lp.connect(this.bus.amb);
    const wet = c.createGain();
    wet.gain.value = 0.2 + 0.4 * far;
    lp.connect(wet);
    wet.connect(this._reverb);
    const partials = [[1, 1, 5], [2, 0.5, 3.2], [2.76, 0.4, 2.4], [5.4, 0.18, 1.2], [8.93, 0.08, 0.7]]; // [razão, volume, duração em s]
    for (let s = 0; s < strikes; s++) {
      const t = t0 + s * rand(1.1, 1.5);
      const f = freq * (s ? 0.89 : 1);
      for (const [ratio, level, decay] of partials) {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = 'sine';
        o.frequency.value = f * ratio;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(level, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        o.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + decay + 0.05);
      }
    }
  }

  /**
   * Rangido de madeira: não é um tom, é uma sequência de pequenos "estalinhos" irregulares (a madeira agarrando
   * e soltando), mais um fiapo de tom grave por baixo.
   */
  _creak(strength = 1) {
    const count = 5 + Math.floor(rand(0, 7));
    const base = rand(260, 520);
    let at = 0;
    for (let i = 0; i < count; i++) {
      this._burst({ dur: rand(0.025, 0.05), type: 'bandpass', freq: base * rand(0.8, 1.25), q: 4, vol: 0.05 * strength * rand(0.5, 1), delay: at, kind: 'pink' });
      at += rand(0.035, 0.085);
    }
    this._tone({ freq: rand(110, 150), to: rand(150, 200), dur: at + 0.1, type: 'triangle', vol: 0.006 * strength, attack: 0.05 });
  }

  // ------------------------------------------------------------------ pescaria

  /** O FishingSystem avisa a cada mudança de fase. */
  fishingPhase(phase) {
    if (!this.ctx) return;
    this._stopCharge();
    this._reel = phase === 'reel';
    this._reelTimer = 0;
    if (phase === 'charging') this._startCharge();
    else if (phase === 'pickup') this.play('pickup');
    else if (phase === 'qte') this.play('bite');
    else if (phase === 'putaway') this.play('stow');
  }

  /** Força do lançamento (0..1): o tom sobe junto da barra. */
  setCharge(power) {
    this._castPower = power; // guarda a força: o som da linha no lançamento depende dela
    if (!this._charge) return;
    this._charge.osc.frequency.setTargetAtTime(140 + 460 * power, this.ctx.currentTime, 0.03);
  }

  /** Carretilha: `held` = segurando a tecla de puxar. */
  setReel(held) {
    this._reelHeld = !!held;
  }

  _startCharge() {
    this._castPower = 0;
    const c = this.ctx;
    const osc = c.createOscillator();
    const f = c.createBiquadFilter();
    const g = c.createGain();
    osc.type = 'triangle'; // macio (a v1 usava serra, áspera)
    osc.frequency.value = 140;
    f.type = 'lowpass';
    f.frequency.value = 900;
    g.gain.value = 0.0001;
    g.gain.setTargetAtTime(0.022, c.currentTime, 0.08);
    osc.connect(f);
    f.connect(g);
    g.connect(this.bus.sfx);
    osc.start();
    this._charge = { osc, g };
  }

  _stopCharge() {
    if (!this._charge) return;
    const { osc, g } = this._charge;
    const now = this.ctx.currentTime;
    g.gain.setTargetAtTime(0.0001, now, 0.03);
    osc.stop(now + 0.2);
    this._charge = null;
  }

  // ------------------------------------------------------------------ efeitos

  /** Tom (oscilador com envelope). `to` = desliza até essa frequência. `delay` em segundos. */
  _tone({ freq, to = null, dur = 0.2, type = 'sine', vol = 0.1, attack = 0.005, delay = 0, bus = 'sfx' }) {
    const c = this.ctx;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.bus[bus]);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  /** Rajada de ruído filtrado. `to` = o filtro desliza até essa frequência. */
  _burst({ dur = 0.2, type = 'bandpass', freq = 1000, to = null, q = 1, vol = 0.1, attack = 0.005, delay = 0, kind = 'white', bus = 'sfx' }) {
    const c = this.ctx;
    const t = c.currentTime + delay;
    const src = c.createBufferSource();
    src.buffer = this._noise[kind];
    const f = c.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.bus[bus]);
    src.start(t, this._noiseOffset(kind, dur));
    src.stop(t + dur + 0.05);
  }

  /**
   * O som característico do lançamento: a linha correndo para fora do molinete. Três camadas:
   * o estalo do chicote, o fio zunindo (assobio fino que cai de tom) e a carretilha, cliques rápidos
   * que vão se espaçando enquanto a linha perde velocidade. `power` (0..1) = força do lançamento:
   * lançar forte faz a linha correr mais tempo e mais aguda. Ajuste a olho nas constantes abaixo.
   */
  _lineZing(power = 0.6) {
    const p = clamp(power, 0, 1);
    const dur = 0.55 + 0.5 * p; // quanto tempo a linha corre
    const hi = 2600 + 1400 * p; // tom inicial do fio (Hz)
    // 1. o estalo do chicote
    this._burst({ dur: 0.06, type: 'highpass', freq: 3000, q: 0.7, vol: 0.08, attack: 0.002 });
    // 2. o fio zunindo: assobio fino que cai de tom, com um harmônico e um fiapo de ruído
    this._tone({ freq: hi, to: hi * 0.55, dur, type: 'sine', vol: 0.04, attack: 0.02, delay: 0.02 });
    this._tone({ freq: hi * 1.5, to: hi * 0.8, dur: dur * 0.8, type: 'sine', vol: 0.011, attack: 0.02, delay: 0.03 });
    this._burst({ dur, type: 'bandpass', freq: hi * 0.9, to: hi * 0.5, q: 6, vol: 0.05, attack: 0.03, delay: 0.02 });
    // 3. a carretilha: cliques que se espaçam (o intervalo cresce 12% a cada clique) e perdem força
    const clicks = Math.round(10 + 8 * p);
    let at = 0.03;
    let gap = 0.022;
    for (let i = 0; i < clicks; i++) {
      this._tone({ freq: 2300 - i * 28, to: 1700 - i * 22, dur: 0.02, type: 'triangle', vol: 0.032 * (1 - i / (clicks * 1.3)), delay: at });
      at += gap;
      gap *= 1.12;
    }
  }

  /** Toca um efeito pontual (nomes em SOUNDS). Sem áudio liberado, não faz nada. */
  play(name) {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const scale = (MOODS[this._mood] ?? MOODS.harbor).scale;
    switch (name) {
      case 'tick': { // máquina de escrever (fala de outro personagem): uma nota da escala do clima, curtinha e macia
        const f = 440 * 2 ** (pick(scale) / 12) * pick([1, 1, 2]);
        this._tone({ freq: f, dur: 0.05, type: 'sine', vol: 0.04 });
        this._tone({ freq: f * 2, dur: 0.025, type: 'sine', vol: 0.008 });
        break;
      }
      case 'tickYou': { // fala do jogador: uma oitava mais grave
        const f = 220 * 2 ** (pick(scale) / 12) * pick([1, 1, 2]);
        this._tone({ freq: f, dur: 0.05, type: 'sine', vol: 0.045 });
        this._tone({ freq: f * 2, dur: 0.025, type: 'sine', vol: 0.008 });
        break;
      }
      case 'advance':
        this._tone({ freq: 523.3, to: 659.3, dur: 0.08, type: 'triangle', vol: 0.05 });
        break;
      case 'ui': // lá → mi, como um "toc" de sino pequeno
        this._tone({ freq: 440, dur: 0.18, type: 'sine', vol: 0.07 });
        this._tone({ freq: 659.3, dur: 0.22, type: 'sine', vol: 0.045, delay: 0.06 });
        this._tone({ freq: 1318.5, dur: 0.12, type: 'sine', vol: 0.012, delay: 0.06 });
        break;
      case 'page': // diário
        this._burst({ dur: 0.22, type: 'bandpass', freq: 3200, to: 1400, q: 0.8, vol: 0.12 });
        this._burst({ dur: 0.12, type: 'highpass', freq: 4000, vol: 0.05, delay: 0.14 });
        break;
      case 'door': // entrar na cabana: a madeira rangendo e a batida
        this._creak(1.6);
        this._burst({ dur: 0.25, type: 'lowpass', freq: 260, vol: 0.3, delay: 0.5, kind: 'brown' });
        break;
      case 'creak': // madeira do barco / da casa
        this._creak(1);
        break;
      case 'pop': // estalo da lareira
        this._burst({ dur: 0.03 + Math.random() * 0.03, type: 'highpass', freq: rand(1800, 3500), vol: rand(0.04, 0.16) });
        break;
      case 'gull': // uma gaivota ao longe (a mesma dos ambientes)
        this._gull(rand(0.2, 0.8));
        break;
      case 'pickup': // pegar a vara
        this._burst({ dur: 0.16, type: 'bandpass', freq: 1500, q: 1.2, vol: 0.08 });
        this._tone({ freq: 200, to: 260, dur: 0.1, type: 'triangle', vol: 0.05, delay: 0.06 });
        break;
      case 'cast': // lançar: o chicote da vara + a linha saindo do molinete ("zzziiip")
        this._burst({ dur: 0.3, type: 'bandpass', freq: 600, to: 2200, q: 1.5, vol: 0.08 });
        this._lineZing(this._castPower);
        break;
      case 'splash':
        this._burst({ dur: 0.5, type: 'lowpass', freq: 1800, to: 400, vol: 0.26, kind: 'pink' });
        this._tone({ freq: 300, to: 760, dur: 0.1, type: 'sine', vol: 0.06, delay: 0.04 });
        break;
      case 'bite': // fisgou! dois toques de corda (mi, lá) e um puxão na água
        this._pluck({ freq: 659.3, vol: 0.3, bus: 'sfx', pan: 0 });
        this._pluck({ freq: 880, vol: 0.3, bus: 'sfx', pan: 0, delay: 0.12 });
        this._burst({ dur: 0.25, type: 'lowpass', freq: 1200, vol: 0.12, kind: 'pink' });
        break;
      case 'catch': // peixe fisgado: arpejo de lá menor (corda dedilhada) e respingo
        [440, 523.3, 659.3, 880].forEach((f, i) => this._pluck({ freq: f, vol: 0.3, bus: 'sfx', pan: 0, delay: i * 0.1 }));
        this._burst({ dur: 0.5, type: 'lowpass', freq: 2000, to: 500, vol: 0.2, kind: 'pink', delay: 0.05 });
        break;
      case 'lost': // a isca se foi: duas notas que descem
        this._pluck({ freq: 392, vol: 0.3, bus: 'sfx', pan: 0 });
        this._pluck({ freq: 293.7, vol: 0.3, bus: 'sfx', pan: 0, delay: 0.2 });
        this._burst({ dur: 0.3, type: 'lowpass', freq: 900, vol: 0.1, kind: 'pink' });
        break;
      case 'stow': // guardar a vara
        this._burst({ dur: 0.2, type: 'bandpass', freq: 900, to: 300, vol: 0.09 });
        break;
      case 'bottle': // vidro, cortiça e o papel
        this._tone({ freq: 2200, dur: 0.4, type: 'sine', vol: 0.05 });
        this._tone({ freq: 3310, dur: 0.3, type: 'sine', vol: 0.03, delay: 0.02 });
        this._tone({ freq: 320, to: 120, dur: 0.09, type: 'sine', vol: 0.16, delay: 0.18 });
        this._burst({ dur: 0.2, type: 'bandpass', freq: 3000, vol: 0.05, delay: 0.4 });
        break;
      case 'relic': // um sino baixinho (metal de verdade: parciais inharmônicos)
        this._bell({ freq: 880, vol: 0.09, far: 0.1, strikes: 1 });
        this._burst({ dur: 0.18, type: 'lowpass', freq: 600, vol: 0.12, kind: 'brown' });
        break;
      case 'rescue': // o náufrago sobe a bordo: água, e um acorde de lá menor dedilhado devagar
        this._burst({ dur: 0.7, type: 'lowpass', freq: 1600, to: 300, vol: 0.28, kind: 'pink' });
        [220, 329.6, 440, 659.3].forEach((f, i) => this._pluck({ freq: f, vol: 0.3, bus: 'sfx', pan: 0, delay: 0.5 + i * 0.16 }));
        break;
      default:
        break;
    }
  }

  dispose() {
    this._removeUnlockListeners();
    document.removeEventListener('visibilitychange', this._onVisibility);
    this._unsubscribe?.();
    this._stopCharge?.();
    this.ctx?.close?.();
    this.ctx = null;
  }
}

export default AudioSystem;