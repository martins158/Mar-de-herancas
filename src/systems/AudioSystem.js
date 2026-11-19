// src/systems/AudioSystem.js

/**
 * AudioSystem
 * Áudio BÁSICO do jogo inteiro, gerado por código com a Web Audio API (nenhum arquivo de som):
 *   - AMBIENTE (em laço): mar, ondas que quebram, vento, esteira do barco (cresce com a velocidade),
 *     lareira da cabana (com estalos), zumbido grave da torre da ilha, rangidos de madeira e gaivotas.
 *   - MÚSICA: um pad lento e melancólico que troca de acorde conforme o clima da história
 *     (`harbor`, `sea`, `island`, `home`) e, de vez em quando, uma nota de sino.
 *   - EFEITOS: máquina de escrever do diálogo, passar fala, menu, diário, porta da cabana, pescaria
 *     (pegar a vara, carregar o lançamento, lançar, respingo, fisgada, carretilha, peixe, isca solta),
 *     garrafa, relíquia e resgate.
 *
 * O navegador só libera o som depois de um clique ou tecla: o sistema espera o primeiro (pointerdown ou
 * keydown) e liga sozinho. Antes disso, play() e update() não fazem nada (e não dão erro).
 * O volume vem de `settings.volume` (0..1, começa em 0,7) e muda na hora. A aba escondida suspende o som.
 * Se ainda estiver alto demais, baixe `MIX.master`; se alguma camada se destacar, ajuste a dela em MIX.
 * PAUSA: `setPaused(true)` suspende o som (o jogo pausado fica em silêncio) e `setPaused(false)` retoma.
 *
 * Tudo que se ajusta a olho (ouvido) fica em MIX (volumes), MOODS (acordes e escalas) e nas
 * funções de `play()` (cada efeito é uma receita curta de tons e ruídos).
 *
 * Uso:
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
  master: 0.2, // volume geral (era 0.9, que ficava muito alto): ver _build(), agora ele vem DEPOIS do compressor
  sfx: 0.8,
  ambience: 0.7,
  music: 0.55,
  sea: 0.5,
  wash: 0.32,
  wind: 0.2,
  wake: 0.08, // esteira do barco (era 0.22: alta demais)
  fire: 0.1,
  hum: 0.05,
  pad: 0.11,
};

/** Clima da música: notas do acorde (Hz), tom do pad, escala do sino (múltiplos da 1ª nota). */
export const MOODS = {
  harbor: { chord: [110, 164.8, 261.6], bright: 700, scale: [1, 1.2, 1.333, 1.5, 1.8, 2] }, // lá menor: melancolia contida
  sea: { chord: [146.8, 220, 349.2], bright: 800, scale: [1, 1.2, 1.333, 1.5, 1.8, 2] }, // ré menor: a travessia
  island: { chord: [130.8, 185, 233.1], bright: 520, scale: [1, 1.125, 1.2, 1.414, 1.5, 1.8] }, // grave e tenso: a ilha
  home: { chord: [110, 164.8, 220], bright: 900, scale: [1, 1.125, 1.333, 1.5, 1.667, 2] }, // quinta aberta: a volta
};

export const SOUNDS = [
  'tick', 'tickYou', 'advance', 'ui', 'page', 'door', 'creak', 'pop', 'gull',
  'pickup', 'cast', 'splash', 'bite', 'catch', 'lost', 'stow', 'bottle', 'relic', 'rescue',
];

const rand = (a, b) => a + Math.random() * (b - a);

export class AudioSystem {
  constructor({ settings = null } = {}) {
    this.settings = settings;
    this.ctx = null;
    this._mood = null;
    this._paused = false; // o jogo está pausado: o som fica suspenso
    this._reel = false;
    this._reelHeld = false;
    this._reelTimer = 0;
    this._charge = null;
    this._next = { creak: 0, gull: 0, pop: 0, bell: 0 };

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
    // O volume geral vem DEPOIS do compressor: antes dele o compressor "devolvia" o que o volume tirava
    // e abaixar o volume quase não mudava o que se ouvia.
    this.master = c.createGain();
    const comp = c.createDynamicsCompressor();
    comp.connect(this.master);
    this.master.connect(c.destination);
    this.bus = {};
    for (const [name, vol] of Object.entries({ sfx: MIX.sfx, amb: MIX.ambience, music: MIX.music })) {
      const g = c.createGain();
      g.gain.value = vol;
      g.connect(comp);
      this.bus[name] = g;
    }
    this._applyVolume(true);

    this._noise = { white: this._noiseBuffer('white'), pink: this._noiseBuffer('pink'), brown: this._noiseBuffer('brown') };
    this.L = {
      sea: this._loop('brown', 'lowpass', 420, 0.7),
      wash: this._loop('pink', 'bandpass', 900, 0.6),
      wind: this._loop('pink', 'bandpass', 500, 2.2),
      wake: this._loop('pink', 'bandpass', 1100, 0.5), // ruído rosa e mais grave: espuma macia, não chiado
      fire: this._loop('pink', 'highpass', 3500, 0.7),
    };

    // zumbido grave da torre (duas senoides levemente desafinadas)
    this.hum = c.createGain();
    this.hum.gain.value = 0;
    this.hum.connect(this.bus.amb);
    for (const f of [55, 55.7, 110.3]) {
      const o = c.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      o.connect(this.hum);
      o.start();
    }

    // pad: uma voz por nota do acorde, com filtro que respira devagar
    this.pad = { gain: c.createGain(), filter: c.createBiquadFilter(), oscs: [] };
    this.pad.gain.gain.value = 0;
    this.pad.filter.type = 'lowpass';
    this.pad.filter.frequency.value = 700;
    this.pad.filter.connect(this.pad.gain);
    this.pad.gain.connect(this.bus.music);
    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(this.pad.filter.frequency);
    lfo.start();
    const start = MOODS.harbor.chord;
    for (let i = 0; i < 3; i++) {
      for (const detune of [-5, 5]) {
        const o = c.createOscillator();
        o.type = 'triangle';
        o.frequency.value = start[i];
        o.detune.value = detune;
        o.connect(this.pad.filter);
        o.start();
        this.pad.oscs.push({ osc: o, voice: i });
      }
    }
    this.pad.gain.gain.setTargetAtTime(MIX.pad, c.currentTime, 3);
    this._mood = 'harbor';
  }

  _applyVolume(instant = false) {
    if (!this.master) return;
    const v = Math.min(1, Math.max(0, this.settings?.volume ?? 0.7));
    const now = this.ctx.currentTime;
    if (instant) this.master.gain.value = MIX.master * v;
    else this.master.gain.setTargetAtTime(MIX.master * v, now, 0.05);
  }

  _noiseBuffer(kind) {
    const c = this.ctx;
    const length = c.sampleRate * 4;
    const buffer = c.createBuffer(1, length, c.sampleRate);
    const d = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, last = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') d[i] = w;
      else if (kind === 'pink') {
        b0 = 0.99765 * b0 + w * 0.099046;
        b1 = 0.963 * b1 + w * 0.2965164;
        b2 = 0.57 * b2 + w * 1.0526913;
        d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.3;
      } else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
    return buffer;
  }

  /** Ruído em laço → filtro → ganho (começa mudo; o update() ajusta). */
  _loop(kind, filterType, freq, q) {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = this._noise[kind];
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.value = 0;
    src.connect(f);
    f.connect(g);
    g.connect(this.bus.amb);
    src.start(c.currentTime, Math.random() * 3);
    return { src, f, g };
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
    const sp = Math.min(Math.max(st.speed || 0, 0) / 12, 1);
    const swell = 0.5 + 0.5 * Math.sin(now * 0.45); // a "respiração" das ondas
    const set = (param, value, tc = 0.5) => param.setTargetAtTime(value, now, tc);

    set(this.L.sea.g.gain, MIX.sea * (cabin ? 0.12 : home ? 0.7 : sailing ? 1 : 0.6) * (0.85 + 0.15 * swell));
    set(this.L.sea.f.frequency, cabin ? 180 : 420, 0.6);
    set(this.L.wash.g.gain, MIX.wash * (cabin ? 0.05 : home ? 0.9 : sailing ? 0.7 : 0.5) * (0.3 + 0.7 * swell));
    set(this.L.wind.g.gain, MIX.wind * (cabin ? 0.1 : sailing ? 0.35 + 0.65 * sp : 0.3));
    set(this.L.wind.f.frequency, 450 + 250 * sp + 120 * Math.sin(now * 0.31), 0.8);
    set(this.L.wake.g.gain, sailing && !fishing && !st.scene ? MIX.wake * sp * sp : 0, 0.6); // sobe com o quadrado da velocidade: devagar quase não se ouve
    set(this.L.fire.g.gain, cabin ? MIX.fire : 0, 0.6);
    set(this.hum.gain, st.mood === 'island' && (sailing || cabin) ? MIX.hum : 0, 1.5);

    if (st.mood && st.mood !== this._mood && MOODS[st.mood]) this._setMood(st.mood);

    // eventos aleatórios
    const n = this._next;
    if (now >= n.creak) {
      if (cabin || sailing || home) this.play('creak');
      n.creak = now + (cabin ? rand(4, 9) : rand(8, 18));
    }
    if (now >= n.gull) {
      if (home || (!sailing && !cabin && st.mood !== 'island')) this.play('gull');
      n.gull = now + (home ? rand(4, 9) : sailing ? rand(25, 50) : rand(7, 15));
    }
    if (now >= n.pop) {
      if (cabin) this.play('pop');
      n.pop = now + rand(0.12, 0.9);
    }
    if (now >= n.bell) {
      if (!cabin) this._bell();
      n.bell = now + rand(6, 13);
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

  _setMood(mood) {
    const c = this.ctx;
    const m = MOODS[mood];
    this._mood = mood;
    for (const { osc, voice } of this.pad.oscs) osc.frequency.setTargetAtTime(m.chord[voice], c.currentTime, 2.5);
    this.pad.filter.frequency.setTargetAtTime(m.bright, c.currentTime, 2.5);
  }

  /** Nota de sino da escala do clima atual. */
  _bell() {
    const m = MOODS[this._mood] ?? MOODS.harbor;
    const root = m.chord[0] * 2;
    const freq = root * m.scale[Math.floor(Math.random() * m.scale.length)];
    this._tone({ freq, dur: 3.2, type: 'sine', vol: 0.05, attack: 0.02, bus: 'music' });
    this._tone({ freq: freq * 2.01, dur: 1.6, type: 'sine', vol: 0.015, attack: 0.02, bus: 'music' });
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
    if (!this._charge) return;
    this._charge.osc.frequency.setTargetAtTime(140 + 460 * power, this.ctx.currentTime, 0.03);
  }

  /** Carretilha: `held` = segurando a tecla de puxar. */
  setReel(held) {
    this._reelHeld = !!held;
  }

  _startCharge() {
    const c = this.ctx;
    const osc = c.createOscillator();
    const f = c.createBiquadFilter();
    const g = c.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 140;
    f.type = 'lowpass';
    f.frequency.value = 1200;
    g.gain.value = 0.0001;
    g.gain.setTargetAtTime(0.03, c.currentTime, 0.05);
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
  _burst({ dur = 0.2, type = 'bandpass', freq = 1000, to = null, q = 1, vol = 0.1, attack = 0.005, delay = 0, kind = 'white' }) {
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
    g.connect(this.bus.sfx);
    src.start(t, Math.random() * 2);
    src.stop(t + dur + 0.05);
  }

  /** Toca um efeito pontual (nomes em SOUNDS). Sem áudio liberado, não faz nada. */
  play(name) {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    switch (name) {
      case 'tick': // máquina de escrever (fala de outro personagem)
        this._tone({ freq: rand(820, 980), dur: 0.035, type: 'triangle', vol: 0.035 });
        break;
      case 'tickYou': // fala do jogador: um pouco mais grave
        this._tone({ freq: rand(560, 680), dur: 0.035, type: 'triangle', vol: 0.035 });
        break;
      case 'advance':
        this._tone({ freq: 520, to: 700, dur: 0.08, type: 'triangle', vol: 0.06 });
        break;
      case 'ui':
        this._tone({ freq: 440, to: 660, dur: 0.12, type: 'triangle', vol: 0.08 });
        this._tone({ freq: 880, dur: 0.14, type: 'sine', vol: 0.04, delay: 0.05 });
        break;
      case 'page': // diário
        this._burst({ dur: 0.22, type: 'bandpass', freq: 3200, to: 1400, q: 0.8, vol: 0.12 });
        this._burst({ dur: 0.12, type: 'highpass', freq: 4000, vol: 0.05, delay: 0.14 });
        break;
      case 'door': // entrar na cabana
        this._tone({ freq: 190, to: 120, dur: 0.55, type: 'sawtooth', vol: 0.04 });
        this._burst({ dur: 0.25, type: 'lowpass', freq: 260, vol: 0.3, delay: 0.5, kind: 'brown' });
        break;
      case 'creak': // madeira do barco / da casa
        this._tone({ freq: rand(120, 190), to: rand(200, 260), dur: rand(0.25, 0.5), type: 'sawtooth', vol: 0.014 });
        break;
      case 'pop': // estalo da lareira
        this._burst({ dur: 0.03 + Math.random() * 0.03, type: 'highpass', freq: rand(1800, 3500), vol: rand(0.04, 0.16) });
        break;
      case 'gull': { // 2 ou 3 pios descendo
        const calls = 2 + Math.floor(Math.random() * 2);
        const base = rand(1500, 2000);
        for (let i = 0; i < calls; i++) {
          this._tone({ freq: base, to: base * 0.62, dur: 0.22, type: 'triangle', vol: 0.025, delay: i * 0.28 });
          this._tone({ freq: base * 2, to: base * 1.2, dur: 0.18, type: 'sine', vol: 0.008, delay: i * 0.28 });
        }
        break;
      }
      case 'pickup': // pegar a vara
        this._burst({ dur: 0.16, type: 'bandpass', freq: 1500, q: 1.2, vol: 0.08 });
        this._tone({ freq: 200, to: 260, dur: 0.1, type: 'triangle', vol: 0.05, delay: 0.06 });
        break;
      case 'cast': // o assobio da linha
        this._burst({ dur: 0.42, type: 'bandpass', freq: 600, to: 2600, q: 1.5, vol: 0.14 });
        break;
      case 'splash':
        this._burst({ dur: 0.5, type: 'lowpass', freq: 1800, to: 400, vol: 0.26, kind: 'pink' });
        this._tone({ freq: 300, to: 760, dur: 0.1, type: 'sine', vol: 0.07, delay: 0.04 });
        break;
      case 'bite': // fisgou!
        this._tone({ freq: 880, dur: 0.1, type: 'square', vol: 0.07 });
        this._tone({ freq: 880, dur: 0.1, type: 'square', vol: 0.07, delay: 0.13 });
        this._burst({ dur: 0.25, type: 'lowpass', freq: 1200, vol: 0.12, kind: 'pink' });
        break;
      case 'catch': { // peixe fisgado: arpejo e respingo
        [523.3, 659.3, 784, 1046.5].forEach((f, i) => this._tone({ freq: f, dur: 0.35, type: 'triangle', vol: 0.1, delay: i * 0.1 }));
        this._burst({ dur: 0.5, type: 'lowpass', freq: 2000, to: 500, vol: 0.2, kind: 'pink' });
        break;
      }
      case 'lost': // a isca se foi
        this._tone({ freq: 300, to: 110, dur: 0.55, type: 'sawtooth', vol: 0.07 });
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
      case 'relic': // um sino baixinho
        [880, 1320, 1760].forEach((f, i) => this._tone({ freq: f, dur: 1.3, type: 'sine', vol: 0.06 / (i + 1), delay: i * 0.1 }));
        this._burst({ dur: 0.18, type: 'lowpass', freq: 600, vol: 0.12, kind: 'brown' });
        break;
      case 'rescue': // o náufrago sobe a bordo
        this._burst({ dur: 0.7, type: 'lowpass', freq: 1600, to: 300, vol: 0.28, kind: 'pink' });
        this._tone({ freq: 110, dur: 1.6, type: 'sine', vol: 0.1, attack: 0.1 });
        [440, 660].forEach((f, i) => this._tone({ freq: f, dur: 1.2, type: 'sine', vol: 0.05, delay: 0.5 + i * 0.15 }));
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