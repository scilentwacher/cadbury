# Unwrapped — a fan-made Cadbury India 3D experience

> ## ⚠️ Fan-project disclaimer
> This is an **unofficial, non-commercial fan project**. It is **not affiliated with, endorsed by, or sponsored by Cadbury, Mondelez International, Oreo, or any of their subsidiaries**.
> *Cadbury*, *Dairy Milk*, *Silk*, *5 Star*, *Bournville*, *Fuse*, *Oreo* and all related names, logos, packaging and product imagery are trademarks and/or copyrighted works of their respective owners. They appear here only to illustrate a front-end/WebGL technique study. No ownership is claimed.
> The pack images are **not** licensed for redistribution — replace them with assets you have the right to use before publishing or deploying anywhere public. If a rights holder asks for removal, remove it.

A premium, scroll-driven site with **real 3D chocolate bars**, per-flavor theming and a cinematic loader.

**Stack:** [Vite](https://vitejs.dev) · [Three.js](https://threejs.org) · [GSAP](https://gsap.com) + ScrollTrigger · [Lenis](https://lenis.darkroom.engineering) · [Fontsource](https://fontsource.org) (Fraunces, Inter, Pacifico)

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview
```

## The story you scroll through

| Act | Chapter    | What happens |
|-----|------------|--------------|
| 0–1 | Hero       | Sealed pack floats right, turns to face you |
| 1–2 | Unwrap     | Foil wrapper lifts away, the embossed slab appears, tilts, then snaps apart row by row |
| 2–3 | The bars   | Seven bars fan out in a carousel (buttons, drag/swipe, ← →, dots). The whole page re-themes per flavor |
| 3–4 | Varieties  | Active bar slides aside and spins; its three varieties appear as tilt-on-hover cards |
| 4–5 | Finale     | Bar settles centre stage; footer + disclaimer |

## Architecture: one canvas, shared values

```
┌ DOM (HTML/CSS/GSAP) ┐        ┌ src/core/state.js ┐        ┌ WebGL (Three.js) ┐
│ scroll.js  ─────────┼─ writes▶ sections, scroll   │        │                  │
│ carousel.js ────────┼─ writes▶ carousel.target    │◀ reads ┤ Experience.update│
│ theme.js   ─────────┼─ tweens▶ theme colours      │        │ (every frame)    │
│ main.js (pointer) ──┼─ writes▶ pointer            │        │                  │
└─────────────────────┘        └───────────────────┘        └──────────────────┘
```

- **One fixed `<canvas id="gl">`** sits behind the HTML. Nothing in the DOM touches a Three.js object.
- **`state.sections`** holds per-chapter progress (0–1) written by ScrollTrigger. Their sum is the continuous **act** (0–5) that scripts the hero bar's pose (`Experience._focusPose`).
- **`state.carousel`** has `target` (written by the UI) and `value` (damped by the scene each frame). Each bar's row position is `index − value`, so drags and button presses glide.
- **`state.theme`** holds `THREE.Color`s tweened by GSAP in `theme.js`; the backdrop shader, rim light, halo and particles use the *same objects*, while the DOM gets matching CSS variables.
- **Lenis ↔ GSAP:** Lenis is driven by `gsap.ticker`, so ScrollTrigger, Lenis and the render loop share one clock.

## Folder structure

```
cadbury-experience/
├─ index.html
├─ vite.config.js
├─ package.json
├─ public/
│  └─ packs/                 # 7 main packs (.webp) + varieties/ (21 .webp)
├─ scripts/
│  └─ optimize-packs.py      # PNG -> WebP helper
└─ src/
   ├─ main.js                # boot order: loader → scene → reveal
   ├─ style.css
   ├─ data/products.js       # products, themes, varieties, per-pack UV crop
   ├─ core/
   │  ├─ state.js            # shared values (the contract between DOM and WebGL)
   │  ├─ scroll.js           # Lenis + ScrollTrigger, chapter progress, copy animation
   │  ├─ theme.js            # flavor theming (WebGL colours + CSS vars)
   │  ├─ loader.js           # cinematic loader
   │  └─ utils.js
   ├─ three/
   │  ├─ Experience.js       # renderer, lights, per-frame choreography
   │  ├─ ChocoBar.js         # pillow-pack wrapper (front + back, bump, crimp alpha)
   │  ├─ Slab.js             # instanced embossed chocolate tiles
   │  ├─ Backdrop.js         # molten gradient + grain shader
   │  ├─ Flecks.js           # scroll-parallax particles
   │  └─ textures.js         # procedural crimp mask, foil bump, halo
   └─ ui/
      ├─ carousel.js         # buttons / drag / keys → state.carousel.target
      ├─ varieties.js        # variety cards with hover tilt
      └─ nav.js
```

## Customising

- **Add or change a product:** edit `src/data/products.js` (name, copy, colours, pack path, varieties). The carousel, theme and counters adapt to the array length — update the static `/ 07` in `index.html` if you change the count.
- **Pack art framing:** each product has a `crop` (fractions of the image) so only the wrapper is mapped onto the 3D pack. If you swap in different artwork and see a border, adjust it.
- **Feel of the wrapper:** `BULGE` (puffiness), `BUMP` (foil crinkle) at the top of `ChocoBar.js`; teeth count/depth in `createCrimpAlpha`.
- **Slab layout:** `COLS`, `ROWS`, tile size in `Slab.js`.
- **Pacing:** chapter heights in `style.css` (`.chapter--unwrap { height: 440vh }` …) and the keyframes in `Experience._focusPose`.

## Performance & accessibility

- Pixel ratio capped at 2; one draw call each for the two tile meshes; images shipped as WebP (~1.6 MB for all 28).
- Lenis and the entrance animations are skipped when `prefers-reduced-motion` is set; the loader shortens.
- Falls back to a plain gradient page if WebGL is unavailable.
- Keyboard: ← / → change bar while the carousel is on screen.

## Notes

- Dependency versions in `package.json` are caret-pinned; run `npm install` once and commit the lockfile.
- Textures sit behind a `LoadingManager`, so the loader percentage reflects real asset loading (with a minimum on-screen time so the sequence reads as cinematic).


## Deploying & Editing from an Android Phone (No PC Required)

1. **Extract this ZIP** using your phone's Files app or ZArchiver into `Download/cadbury-experience`.
2. **Create a GitHub repository** at [github.com/new](https://github.com/new) (turn on **Desktop site** in Chrome).
3. **Upload files**: Tap **uploading an existing file**, select all files and folders (`index.html`, `package.json`, `vite.config.js`, `src/`, `public/`, `scripts/`, `README.md`), and commit.
4. **Edit code on mobile**: Open any file on GitHub in Chrome and tap the **pencil (Edit)** icon to tweak copy, colors, or layout directly from your phone.
5. **Deploy live**: Log into [app.netlify.com](https://app.netlify.com) or [vercel.com](https://vercel.com) in mobile Chrome → **Import from GitHub** → pick your repository → **Deploy** (Build command: `npm run build`, Output directory: `dist`).
