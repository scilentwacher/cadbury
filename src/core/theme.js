import gsap from 'gsap';
import { state } from './state.js';
import { PRODUCTS } from '../data/products.js';

const root = document.documentElement;
let current = -1;

/** Tween the shared theme (WebGL colours + CSS variables) to a product's flavor. */
export function applyTheme(index, { instant = false } = {}) {
  if (index === current) return;
  current = index;
  const t = PRODUCTS[index].theme;
  const d = instant || state.reducedMotion ? 0 : 1.2;
  const ease = 'power3.inOut';

  const to = (color, hex) => {
    const c = color.clone().set(hex);
    gsap.to(color, { r: c.r, g: c.g, b: c.b, duration: d, ease, overwrite: 'auto' });
  };
  to(state.theme.bgA, t.bgA);
  to(state.theme.bgB, t.bgB);
  to(state.theme.accent, t.accent);

  gsap.to(root, {
    '--bg-a': t.bgA,
    '--bg-b': t.bgB,
    '--accent': t.accent,
    '--ink': t.ink,
    duration: d,
    ease,
    overwrite: 'auto',
  });
  root.dataset.flavor = PRODUCTS[index].id;
}
