import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/inter';
import '@fontsource/pacifico';
import './style.css';

import * as THREE from 'three';
import gsap from 'gsap';
import { state } from './core/state.js';
import { initScroll, lenis } from './core/scroll.js';
import { createLoader } from './core/loader.js';
import { applyTheme } from './core/theme.js';
import { Experience } from './three/Experience.js';
import { initCarousel } from './ui/carousel.js';
import { initVarieties } from './ui/varieties.js';
import { initNav } from './ui/nav.js';
import { PRODUCTS } from './data/products.js';

async function boot() {
  const manager = new THREE.LoadingManager();
  const loader = createLoader(manager);

  // DOM-side setup happens behind the loader
  applyTheme(0, { instant: true });
  initScroll();
  initVarieties();
  initCarousel();
  initNav();

  // pointer -> shared state
  addEventListener('pointermove', (e) => {
    state.pointer.x = (e.clientX / innerWidth) * 2 - 1;
    state.pointer.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  let exp;
  try {
    exp = new Experience(document.getElementById('gl'), manager);
    await Promise.all([exp.init(), document.fonts.ready]);
  } catch (err) {
    console.error('WebGL unavailable', err);
    document.documentElement.classList.add('no-webgl');
  }
  loader.complete();
  await loader.done;

  if (exp) gsap.ticker.add((time, dtMs) => exp.update(time, Math.min(dtMs / 1000, 0.05)));

  // warm the variety art in the background so the cards pop in instantly later
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 800));
  idle(() => PRODUCTS.forEach((p) => p.varieties.forEach((v) => { new Image().src = v.src; })));

  await loader.reveal();

  lenis?.start();
  document.documentElement.classList.add('is-ready');
  if (state.reducedMotion) state.intro = 1;
  else gsap.to(state, { intro: 1, duration: 2.6, ease: 'power3.out' });
  gsap.from('.hero__copy .line > span', { yPercent: 115, duration: 1.3, stagger: 0.12, ease: 'expo.out', delay: 0.15 });
  gsap.from('.hero__copy .eyebrow, .hero__copy .lede, .hero__copy .btn, .nav', {
    autoAlpha: 0, y: 18, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.5,
  });
}

boot();
