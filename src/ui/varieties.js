import gsap from 'gsap';
import { PRODUCTS } from '../data/products.js';
import { state } from '../core/state.js';

/** Rebuilds the variety cards whenever the carousel changes flavor. */
export function initVarieties() {
  const grid = document.getElementById('v-grid');
  const name = document.getElementById('v-name');
  const line = document.getElementById('v-line');

  function build(i) {
    const p = PRODUCTS[i];
    name.textContent = p.name;
    line.textContent = `Every ${p.name} pack in the range — ${p.varieties.map((v) => v.name).join(', ')}.`;
    grid.innerHTML = '';
    p.varieties.forEach((v, k) => {
      const card = document.createElement('article');
      card.className = 'vcard';
      card.innerHTML = `
        <div class="vcard__pack"><img src="${v.src}" alt="${p.name} ${v.name} pack" loading="lazy" decoding="async" draggable="false"></div>
        <p class="vcard__idx">0${k + 1}</p>
        <h3 class="vcard__name">${v.name}</h3>`;
      grid.appendChild(card);
      tilt(card);
    });
    if (!state.reducedMotion) {
      gsap.from(grid.children, { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
    }
  }

  function tilt(card) {
    const pack = card.querySelector('.vcard__pack');
    const applyTilt = (clientX, clientY) => {
      const r = card.getBoundingClientRect();
      const x = (clientX - r.left) / r.width - 0.5;
      const y = (clientY - r.top) / r.height - 0.5;
      gsap.to(pack, { rotateY: x * 18, rotateX: -y * 14, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      pack.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
      pack.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
    };
    const resetTilt = () =>
      gsap.to(pack, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1,0.6)', overwrite: 'auto' });

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') applyTilt(e.clientX, e.clientY);
    });
    card.addEventListener('pointerdown', (e) => {
      applyTilt(e.clientX, e.clientY);
      setTimeout(resetTilt, 550);
    });
    card.addEventListener('pointerleave', resetTilt);
  }

  document.addEventListener('flavor', (e) => build(e.detail.index));
  build(0);
}
