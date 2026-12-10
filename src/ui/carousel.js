import gsap from 'gsap';
import { state, actOf } from '../core/state.js';
import { PRODUCTS } from '../data/products.js';
import { applyTheme } from '../core/theme.js';
import { clamp } from '../core/utils.js';

/**
 * Flavors carousel. The DOM only ever writes `state.carousel.target`;
 * the scene damps `value` toward it and reads it every frame.
 */
export function initCarousel() {
  const $ = (id) => document.getElementById(id);
  const el = {
    hit: $('carousel-hit'),
    cur: $('c-cur'),
    ghost: document.querySelector('.carousel__ghost span'),
    kicker: $('c-kicker'),
    name: $('c-name'),
    line: $('c-line'),
    desc: $('c-desc'),
    notes: $('c-notes'),
    prev: $('c-prev'),
    next: $('c-next'),
    dots: $('c-dots'),
  };
  const n = PRODUCTS.length;
  const car = state.carousel;

  // dots
  PRODUCTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'dot';
    b.setAttribute('aria-label', p.name);
    b.addEventListener('click', () => go(i));
    el.dots.appendChild(b);
  });
  const dots = [...el.dots.children];

  function render(i, first = false) {
    const p = PRODUCTS[i];
    el.cur.textContent = String(i + 1).padStart(2, '0');
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    el.prev.disabled = i === 0;
    el.next.disabled = i === n - 1;
    const swap = () => {
      el.kicker.textContent = p.kicker;
      el.name.textContent = p.name;
      el.ghost.textContent = p.name;
      el.line.textContent = p.line;
      el.desc.textContent = p.desc;
      el.notes.innerHTML = p.notes.map((t) => `<li>${t}</li>`).join('');
    };
    if (first || state.reducedMotion) { swap(); return; }
    const targets = [el.kicker, el.name, el.line, el.desc, el.notes, el.ghost];
    gsap.timeline()
      .to(targets, { autoAlpha: 0, y: -14, duration: 0.22, stagger: 0.02, ease: 'power2.in' })
      .add(swap)
      .fromTo(targets, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
  }

  function sync(first = false) {
    const i = clamp(Math.round(car.target), 0, n - 1);
    if (i === car.index && !first) return;
    car.index = i;
    applyTheme(i, { instant: first });
    render(i, first);
    document.dispatchEvent(new CustomEvent('flavor', { detail: { index: i } }));
  }

  function go(t) {
    car.target = clamp(t, 0, n - 1);
    sync();
  }

  el.prev.addEventListener('click', () => go(Math.round(car.target) - 1));
  el.next.addEventListener('click', () => go(Math.round(car.target) + 1));

  // keyboard — only while the carousel is the active act
  addEventListener('keydown', (e) => {
    const act = actOf();
    if (act < 1.9 || act > 3.1) return;
    if (e.key === 'ArrowRight') go(Math.round(car.target) + 1);
    if (e.key === 'ArrowLeft') go(Math.round(car.target) - 1);
  });

  // drag / swipe (vertical page scroll keeps working: touch-action: pan-y)
  let x0 = 0, t0 = 0, startTarget = 0, lastX = 0, lastT = 0, vx = 0;
  const cardPx = () => Math.max(120, innerWidth * (state.viewport.mobile ? 0.28 : 0.13));
  el.hit.addEventListener('pointerdown', (e) => {
    car.dragging = true;
    x0 = lastX = e.clientX; t0 = lastT = performance.now();
    startTarget = car.target; vx = 0;
    el.hit.setPointerCapture(e.pointerId);
    el.hit.classList.add('is-drag');
  });
  el.hit.addEventListener('pointermove', (e) => {
    if (!car.dragging) return;
    const now = performance.now();
    vx = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    car.target = clamp(startTarget - (e.clientX - x0) / cardPx(), -0.35, n - 0.65);
    sync();
  });
  const end = () => {
    if (!car.dragging) return;
    car.dragging = false;
    el.hit.classList.remove('is-drag');
    const flick = clamp(-vx * 0.9, -1, 1); // px/ms -> fraction of a card
    go(Math.round(car.target + flick));
  };
  el.hit.addEventListener('pointerup', end);
  el.hit.addEventListener('pointercancel', end);

  // horizontal trackpad / shift-wheel
  el.hit.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 24) go(Math.round(car.target) + Math.sign(e.deltaX));
  }, { passive: true });

  sync(true);
}
