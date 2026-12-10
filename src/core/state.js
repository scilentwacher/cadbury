import * as THREE from 'three';

/**
 * Single source of truth shared between the DOM layer and the WebGL scene.
 * Writers: scroll.js (scroll / sections), ui/carousel.js (carousel), theme.js (theme), loader.js (intro).
 * Reader:  three/Experience.js, which reads everything once per frame.
 */
export const state = {
  /** page progress 0..1 (Lenis) and its velocity in px/frame */
  scroll: 0,
  velocity: 0,

  /** per-chapter progress 0..1; sum of all values is the continuous "act" (0..5) */
  sections: { hero: 0, unwrap: 0, flavors: 0, varieties: 0, finale: 0 },

  carousel: {
    index: 0, // rounded, drives DOM + theme
    target: 0, // float the UI writes to (buttons, drag, keys)
    value: 0, // float the scene reads (damped toward target each frame)
    dragging: false,
  },

  /** 0 -> 1 after the loader finishes; drives the bar's entrance */
  intro: 0,

  /** normalised pointer (-1..1) plus a smoothed copy */
  pointer: { x: 0, y: 0, sx: 0, sy: 0 },

  viewport: { w: 1, h: 1, aspect: 1, mobile: false },

  /** tweened by theme.js; the scene reads these colours directly */
  theme: {
    bgA: new THREE.Color('#2a1259'),
    bgB: new THREE.Color('#6a35c4'),
    accent: new THREE.Color('#f4c15d'),
  },

  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
};

export const actOf = (s = state.sections) =>
  s.hero + s.unwrap + s.flavors + s.varieties + s.finale;
