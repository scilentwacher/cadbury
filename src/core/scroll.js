import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { state } from './state.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export let lenis = null;

/**
 * Lenis drives smooth scrolling; GSAP's ticker drives Lenis so ScrollTrigger and
 * the WebGL loop share one clock. Chapter progress is written into `state.sections`.
 */
export function initScroll() {
  if (!state.reducedMotion) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.2 });
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      state.scroll = e.limit > 0 ? e.scroll / e.limit : 0;
      state.velocity = e.velocity || 0;
    });
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop(); // released by the loader
  } else {
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      state.scroll = max > 0 ? scrollY / max : 0;
      ScrollTrigger.update();
    }, { passive: true });
  }

  // chapter progress: from the moment its sticky stage pins until it releases
  document.querySelectorAll('[data-section]').forEach((el) => {
    const key = el.dataset.section;
    ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => (state.sections[key] = self.progress),
      onLeave: () => (state.sections[key] = 1),
      onLeaveBack: () => (state.sections[key] = 0),
    });
  });

  initCopyAnimations();
  ScrollTrigger.refresh();
}

function initCopyAnimations() {
  // unwrap chapter: three copy beats scrubbed against chapter progress
  const beats = gsap.utils.toArray('.beat');
  if (beats.length) {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '.chapter--unwrap', start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      defaults: { ease: 'none' },
    });
    const n = beats.length;
    beats.forEach((b, i) => {
      const t0 = (i / n) * 1.0 + 0.02;
      tl.fromTo(b, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.07 }, t0);
      tl.to(b, { autoAlpha: 0, y: -40, duration: 0.07 }, i < n - 1 ? t0 + 1 / n - 0.09 : 0.92);
    });
    tl.set({}, {}, 1);
  }

  // hero copy drifts away as the bar rotates
  gsap.to('.hero__copy', {
    yPercent: -20, autoAlpha: 0, ease: 'none',
    scrollTrigger: { trigger: '.chapter--hero', start: 'top top', end: '45% top', scrub: true },
  });
  gsap.to('.scroll-cue', {
    autoAlpha: 0, ease: 'none',
    scrollTrigger: { trigger: '.chapter--hero', start: 'top top', end: '12% top', scrub: true },
  });

  // generic reveals
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 36, autoAlpha: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
    });
  });

  // chapters fade their stage in/out so HTML never fights the canvas between acts
  ['flavors', 'varieties', 'finale'].forEach((name) => {
    const stage = document.querySelector(`.chapter--${name} .stage__inner`);
    if (!stage) return;
    gsap.fromTo(stage, { autoAlpha: 0 }, {
      autoAlpha: 1, ease: 'none',
      scrollTrigger: { trigger: `.chapter--${name}`, start: 'top 60%', end: 'top top', scrub: true },
    });
    if (name !== 'finale') {
      gsap.fromTo(stage, { autoAlpha: 1 }, {
        autoAlpha: 0, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: `.chapter--${name}`, start: 'bottom 70%', end: 'bottom 20%', scrub: true },
      });
    }
  });
}
