# ⚓ Mar de Heranças

**🇧🇷 [Português](#-português) · 🇺🇸 [English](#-english)**

> Um jogo narrativo de pesca em 3D, ambientado em águas misteriosas cobertas de névoa.
> *A 3D narrative fishing game set in mysterious, fog-covered waters.*

<!-- Dica: coloque aqui o banner ou um GIF do jogo -->
<!-- Tip: add the game banner or a gameplay GIF here -->
<!-- ![Mar de Heranças](docs/banner.png) -->

---

## 🇧🇷 Português

### Sobre o jogo

Você é um pescador sem nada de especial, só com coragem e a ambição de trazer o melhor para a sua cidade natal. Entre pescarias, garrafas com mensagens e relíquias perdidas no mar, uma história de pai, filho e heranças vai se revelando aos poucos.

Projeto desenvolvido para a disciplina de **Computação Gráfica**, com foco em narrativa e direção de arte.

### ✨ Destaques

- Mundo 3D navegável feito com **Three.js** e **WebGL**: porto, Ilha da Lanterna e Ilha Final
- Sistema de pesca completo: barra de poder, espera pela mordida, quicktime e recolhimento
- Cenas animadas em **SVG** controladas por código (cabana, menu, volta ao porto, reencontro)
- Áudio **100% gerado por código** com Web Audio, sem arquivos de som
- Névoa, espuma na água, diário de bordo, garrafas com mensagens e relíquias

### 🎮 Controles

| Tecla | Ação |
|-------|------|
| `[W / A / D]` | Navegar com o barco |
| `G` ou `F` | Entrar no modo de pesca (segure para carregar o lançamento, solte para lançar) |
| `Q` | Guardar a vara |
| `J` | Abrir o diário |
| `Esc` | Pausar |


### 💻 Como rodar

**Requisitos:** [Node.js](https://nodejs.org) (versão LTS recomendada) e um navegador moderno com suporte a WebGL.

```bash
# 1. Clone o repositório
git clone https://github.com/martins158/Mar-de-herancas.git

# 2. Instale as dependências (só na primeira vez)
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

### 📦 Gerar uma versão compilada

```bash
npm run build
```

Os arquivos finais ficam na pasta `dist/`.

### 🛠️ Tecnologias

- [Three.js](https://threejs.org) e WebGL
- JavaScript (ES Modules)
- [Vite](https://vitejs.dev)
- SVG animado e Web Audio API

### 📄 Licença

`MIT License`

---

## 🇺🇸 English

### About the game

You play as an ordinary fisherman with nothing special but courage and the ambition to bring the best to your hometown. Between catches, messages in bottles, and relics lost at sea, a story of a father, a son, and what we inherit slowly unfolds.

Developed for a **Computer Graphics** course, focusing on storytelling and art direction.

### ✨ Highlights

- Explorable 3D world built with **Three.js** and **WebGL**: the harbor, Lantern Island, and the Final Island
- Full fishing system: power bar, waiting for a bite, quick-time bar, and reeling in
- Code-driven animated **SVG** scenes (cabin, main menu, return to port, reunion)
- **100% code-generated** audio using Web Audio, with no sound files
- Fog, water foam, a captain's journal, messages in bottles, and relics

### 🎮 Controls

| Key | Action |
|-----|--------|
| `[W / A / D]` | Sail the boat |
| `G` or `F` | Enter fishing mode (hold to charge the cast, release to cast) |
| `Q` | Stow the rod |
| `J` | Open the journal |
| `Esc` | Pause |


### 💻 Getting started

**Requirements:** [Node.js](https://nodejs.org) (LTS recommended) and a modern browser with WebGL support.

```bash
# 1. Clone the repository
git clone https://github.com/martins158/Mar-de-herancas.git

# 2. Install dependencies (first time only)
npm install

# 3. Start the development server
npm run dev
```

Then open the address shown in the terminal in your browser (usually `http://localhost:5173`).

### 📦 Build

```bash
npm run build
```

The final files are generated in the `dist/` folder.

### 🛠️ Built with

- [Three.js](https://threejs.org) and WebGL
- JavaScript (ES Modules)
- [Vite](https://vitejs.dev)
- Animated SVG and the Web Audio API

### 📄 License

`MIT License`