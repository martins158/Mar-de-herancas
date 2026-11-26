// src/ui/EndScreen.js
import { formatKey } from '../state/Settings.js';
import { END_PAGES, FREE_PLAY_LABEL } from '../data/credits.js';

/**
 * EndScreen
 * Tela de final em DOM puro, cobrindo a tela inteira (z-index 32: acima do
 * Diário e do menu, abaixo do fade). Mostra as páginas de `data/credits.js`
 * uma a uma (agradecimento, sobre o projeto, sobre o autor, tecnologias) e,
 * na última, o botão de "Jogo livre". Avança com a tecla de interagir (o
 * main.js chama advance()) ou com clique; na última página a tecla também
 * aciona o botão, depois de uma pequena guarda para não pular sem querer.
 *
 * Uso:
 *   const endScreen = new EndScreen({ settings });
 *   endScreen.open({ onFree: () => gameState.setFlag('free-play') });
 *   // a cada frame, enquanto estiver aberta:
 *   if (endScreen.isOpen && input.consumeInteract()) endScreen.advance();
 *   endScreen.close();    // fecha sem chamar onFree
 *   endScreen.dispose();
 */

const FADE_IN_MS = 1400;
const GUARD_MS = 500; // depois de abrir/mudar de página, a tecla não vale (evita pular o texto)

const CSS = `
.mdh-end {
  position: fixed; inset: 0; z-index: 32; display: none; align-items: center; justify-content: center;
  background: radial-gradient(ellipse at 50% 40%, rgba(24, 18, 16, 0.96), rgba(5, 5, 8, 0.99));
  color: #f6ead2; font-family: Georgia, 'Times New Roman', serif; user-select: none; cursor: pointer;
  opacity: 0; transition: opacity ${FADE_IN_MS}ms ease;
}
.mdh-end.show { opacity: 1; }
.mdh-end-card { width: min(720px, 88vw); text-align: center; display: flex; flex-direction: column; gap: 22px; }
.mdh-end-page { animation: mdh-end-in 0.7s ease-out; display: flex; flex-direction: column; gap: 18px; }
@keyframes mdh-end-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.mdh-end-title { margin: 0; font-size: clamp(26px, 4.4vw, 40px); font-weight: 600; letter-spacing: 0.04em; color: #ffcf7a; }
.mdh-end-text { margin: 0; font-size: clamp(17px, 2.3vw, 22px); line-height: 1.6; color: #efe2c8; }
.mdh-end-links { display: flex; justify-content: center; gap: 18px; flex-wrap: wrap; }
.mdh-end-links a { color: #9ec8e8; font-size: 18px; }
.mdh-end-foot { display: flex; flex-direction: column; align-items: center; gap: 14px; min-height: 84px; }
.mdh-end-dots { display: flex; gap: 8px; }
.mdh-end-dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(255, 255, 255, 0.25); }
.mdh-end-dot.on { background: #ffcf7a; }
.mdh-end-hint { font-size: 14px; opacity: 0.6; }
.mdh-end-hint kbd {
  font-family: inherit; padding: 1px 8px; border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 5px; background: rgba(255, 255, 255, 0.1);
}
.mdh-end-free {
  display: none; padding: 11px 38px; font: inherit; font-size: 20px; color: #1c120a;
  background: #ffcf7a; border: 0; border-radius: 10px; cursor: pointer; transition: transform 0.15s, background 0.15s;
}
.mdh-end-free:hover { background: #ffe0a3; transform: translateY(-1px); }
@media (prefers-reduced-motion: reduce) { .mdh-end, .mdh-end-page { transition: none; animation: none; } }
`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export class EndScreen {
  constructor({ settings = null, pages = END_PAGES } = {}) {
    this.settings = settings;
    this.pages = pages;
    this._open = false;
    this._index = 0;
    this._openedAt = 0;
    this._onFree = null;
    this._fadeTimer = null;

    this._style = document.createElement('style');
    this._style.textContent = CSS;
    document.head.appendChild(this._style);

    this.root = el('div', 'mdh-end');
    this.card = el('div', 'mdh-end-card');
    this.pageEl = el('div', 'mdh-end-page');
    this.dotsEl = el('div', 'mdh-end-dots');
    this.hintEl = el('span', 'mdh-end-hint');
    this.freeBtn = el('button', 'mdh-end-free', FREE_PLAY_LABEL);
    this.freeBtn.tabIndex = -1; // não rouba o foco do teclado
    this.freeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      this._free();
    });

    const foot = el('div', 'mdh-end-foot');
    foot.append(this.dotsEl, this.freeBtn, this.hintEl);
    this.card.append(this.pageEl, foot);
    this.root.append(this.card);
    this.root.addEventListener('click', () => this.advance(true));
    document.body.appendChild(this.root);
  }

  get isOpen() {
    return this._open;
  }

  /** Abre a tela na primeira página. `onFree` roda quando o jogador escolhe o jogo livre. */
  open({ onFree = null } = {}) {
    if (!this.pages.length) return;
    this._onFree = onFree;
    this._open = true;
    this._index = 0;
    this._render();
    this.root.style.display = 'flex';
    requestAnimationFrame(() => this.root.classList.add('show')); // fade de entrada
  }

  /** Próxima página; na última, aciona o jogo livre (a tecla só vale passada a guarda; o clique no fundo nunca aciona). */
  advance(fromClick = false) {
    if (!this._open || performance.now() - this._openedAt < GUARD_MS) return;
    if (this._index < this.pages.length - 1) {
      this._index++;
      this._render();
    } else if (!fromClick) {
      this._free();
    }
  }

  /** Fecha sem chamar `onFree`. */
  close() {
    if (!this._open) return;
    this._open = false;
    this.root.classList.remove('show');
    clearTimeout(this._fadeTimer);
    this._fadeTimer = setTimeout(() => {
      if (!this._open) this.root.style.display = 'none';
    }, FADE_IN_MS);
  }

  dispose() {
    clearTimeout(this._fadeTimer);
    this.root.remove();
    this._style.remove();
  }

  // ---------- interno ----------

  _free() {
    const onFree = this._onFree;
    this._onFree = null;
    this.close();
    onFree?.();
  }

  _render() {
    this._openedAt = performance.now();
    const page = this.pages[this._index];
    const isLast = this._index === this.pages.length - 1;

    const fresh = el('div', 'mdh-end-page'); // novo nó: reinicia a animação de entrada
    fresh.append(el('h2', 'mdh-end-title', page.title));
    for (const line of page.lines ?? []) fresh.append(el('p', 'mdh-end-text', line));
    if (page.links?.length) {
      const links = el('div', 'mdh-end-links');
      for (const { label, url } of page.links) {
        const a = el('a', '', label);
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.addEventListener('click', (event) => event.stopPropagation());
        links.append(a);
      }
      fresh.append(links);
    }
    if (page.small) fresh.append(el('p', 'mdh-end-hint', page.small));
    this.pageEl.replaceWith(fresh);
    this.pageEl = fresh;

    this.dotsEl.replaceChildren(
      ...this.pages.map((_, i) => el('span', i === this._index ? 'mdh-end-dot on' : 'mdh-end-dot'))
    );
    this.freeBtn.style.display = isLast ? 'inline-block' : 'none';
    const key = formatKey(this.settings?.keymap?.interact?.[0] ?? 'KeyE');
    this.hintEl.replaceChildren(
      el('kbd', '', key),
      document.createTextNode(isLast ? ` ${FREE_PLAY_LABEL.toLowerCase()}` : ' continuar')
    );
  }
}

export default EndScreen;