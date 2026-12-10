import { lenis } from '../core/scroll.js';

export function initNav() {
  document.querySelectorAll('[data-goto]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      const target = b.dataset.goto;
      const dest = target === 'top' ? 0 : document.querySelector(target);
      if (lenis) lenis.scrollTo(dest, { duration: 2.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else if (dest === 0) scrollTo({ top: 0, behavior: 'smooth' });
      else dest.scrollIntoView({ behavior: 'smooth' });
    })
  );
}
