import gsap from 'gsap';
import { state } from './state.js';

const MESSAGES = [
  'Melting the cocoa butter',
  'Tempering the chocolate',
  'Folding in the milk',
  'Pressing every square',
  'Wrapping the bars',
  'Ready to unwrap',
];

/**
 * Cinematic loader. The word fills from the bottom like a mould being poured; the number
 * is min(time progress, real asset progress) so it never jumps and never lies.
 */
export function createLoader(manager) {
  const el = document.getElementById('loader');
  const num = el.querySelector('.loader__num');
  const msg = el.querySelector('.loader__msg');
  const minMs = state.reducedMotion ? 600 : 2800;

  let real = 0;
  const clock = { v: 0 };
  let shown = 0;
  let resolveDone;
  const done = new Promise((r) => (resolveDone = r));

  manager.onProgress = (_url, loaded, total) => { real = Math.max(real, (loaded / total) * 0.94); };

  gsap.to(clock, { v: 1, duration: minMs / 1000, ease: 'power2.inOut' });

  const tick = () => {
    const target = Math.min(clock.v, real);
    shown += (target - shown) * 0.2;
    const pct = Math.min(100, shown * 100);
    el.style.setProperty('--p', pct.toFixed(2));
    num.textContent = String(Math.round(pct)).padStart(3, '0');
    msg.textContent = MESSAGES[Math.min(MESSAGES.length - 1, Math.floor((pct / 100) * MESSAGES.length))];
    if (pct > 99.4 && real >= 1) {
      gsap.ticker.remove(tick);
      el.style.setProperty('--p', '100');
      num.textContent = '100';
      resolveDone();
    }
  };
  gsap.ticker.add(tick);

  return {
    /** call once every asset (textures, fonts, first compile) is ready */
    complete() { real = 1; },
    done,
    /** curtain-open + hand over to the hero */
    reveal() {
      return new Promise((resolve) => {
        const tl = gsap.timeline({ onComplete: () => { el.remove(); resolve(); } });
        tl.to(el.querySelector('.loader__inner'), { autoAlpha: 0, y: -24, duration: 0.6, ease: 'power2.in' })
          .to(el.querySelector('.loader__curtain--l'), { xPercent: -101, duration: 1.2, ease: 'expo.inOut' }, '>-0.05')
          .to(el.querySelector('.loader__curtain--r'), { xPercent: 101, duration: 1.2, ease: 'expo.inOut' }, '<')
          .add(() => resolve(), '>-0.7'); // resolve early so the hero enters while curtains clear
      });
    },
  };
}
