/**
 * Product catalogue + flavor themes.
 *
 * theme.bgA / bgB   -> background gradient (WebGL backdrop + CSS vars)
 * theme.accent      -> rim light, particles, UI highlights
 * theme.choc        -> colour of the 3D chocolate slab
 * theme.foil        -> colour of the wrapper's back face
 * crop              -> UV crop of the pack artwork so only the wrapper is mapped
 *                      ([x0, x1], [y0, y1] as 0..1 fractions of the image)
 */
const CROP = { x: [0.06, 0.955], y: [0.028, 0.972] };
const v = (name, file) => ({ name, src: `/packs/varieties/${file}.webp` });

export const PRODUCTS = [
  {
    id: 'dairy-milk',
    name: 'Dairy Milk',
    kicker: 'The classic',
    line: 'Silky, creamy, unmistakably yours.',
    desc: 'Smooth milk chocolate with that glass-and-a-half richness. The bar that started a thousand small celebrations.',
    notes: ['Milk chocolate', 'Creamy', 'Everyday joy'],
    pack: '/packs/dairy-milk.webp',
    crop: CROP,
    theme: { bgA: '#2a1259', bgB: '#6a35c4', accent: '#f4c15d', choc: '#5a3019', foil: '#2c1660', ink: '#fdf6ea' },
    varieties: [
      v('Fruit & Nut', 'dairy-milk-fruit-nut'),
      v('Roast Almond', 'dairy-milk-roast-almond'),
      v('Crackle', 'dairy-milk-crackle'),
    ],
  },
  {
    id: 'silk',
    name: 'Silk',
    kicker: 'Melt-in-the-mouth',
    line: 'Smoother than smooth.',
    desc: 'A velvety, slow-melting bar made for sharing — or really, not sharing. Pure cocoa smoothness from first square to last.',
    notes: ['Velvety', 'Slow melt', 'Gifting'],
    pack: '/packs/silk.webp',
    crop: CROP,
    theme: { bgA: '#2d1250', bgB: '#8a3f9c', accent: '#f0b48a', choc: '#6b3a22', foil: '#35185a', ink: '#fff4ec' },
    varieties: [
      v('Bubbly', 'silk-bubbly'),
      v('Fruit & Nut', 'silk-fruit-nut'),
      v('Roast Almond', 'silk-roast-almond'),
    ],
  },
  {
    id: 'silk-oreo',
    name: 'Silk Oreo',
    kicker: 'Cookie meets cocoa',
    line: 'Crunch inside the silk.',
    desc: 'Silky milk chocolate studded with crushed Oreo cookie pieces and vanilla creme. Two icons, one very good idea.',
    notes: ['Cookie crunch', 'Vanilla creme', 'Silky'],
    pack: '/packs/silk-oreo.webp',
    crop: CROP,
    theme: { bgA: '#0b2255', bgB: '#2a73d6', accent: '#9fdcff', choc: '#5e3722', foil: '#10285e', ink: '#f2f9ff' },
    varieties: [
      v('Red Velvet', 'silk-oreo-red-velvet'),
      v('Duo', 'silk-oreo-duo'),
      v('Small Pack', 'silk-oreo-small'),
    ],
  },
  {
    id: '5-star',
    name: '5 Star',
    kicker: 'Chew-chew-chew',
    line: 'Caramel that fights back.',
    desc: 'Chewy caramel and nougat wrapped in milk chocolate. Long, golden and gloriously sticky.',
    notes: ['Chewy caramel', 'Nougat', 'Golden'],
    pack: '/packs/5-star.webp',
    crop: { x: [0.05, 0.95], y: [0.025, 0.975] },
    theme: { bgA: '#6a2a00', bgB: '#e29a12', accent: '#ffd84a', choc: '#6b3b1b', foil: '#b8650a', ink: '#fff8e2' },
    varieties: [
      v('3D', '5-star-3d'),
      v('Oreo', '5-star-oreo'),
      v('Duo', '5-star-duo'),
    ],
  },
  {
    id: 'bournville',
    name: 'Bournville',
    kicker: '50% dark',
    line: 'Rich cocoa, grown-up and bold.',
    desc: 'A deep, bittersweet dark chocolate with a clean cocoa finish. For the ones who like their chocolate serious.',
    notes: ['50% cocoa', 'Bittersweet', 'Deep & rich'],
    pack: '/packs/bournville.webp',
    crop: CROP,
    theme: { bgA: '#160a07', bgB: '#4a2418', accent: '#d4ac55', choc: '#2a140c', foil: '#2b140d', ink: '#f6ead6' },
    varieties: [
      v('70% Intense', 'bournville-70-intense'),
      v('Cranberry', 'bournville-cranberry'),
      v('Fruit & Nut', 'bournville-fruit-nut'),
    ],
  },
  {
    id: 'fuse',
    name: 'Fuse',
    kicker: 'Peanut & caramel',
    line: 'Loud, crunchy, a little chaotic.',
    desc: 'Roasted peanuts, crisp and caramel folded into chocolate. Built for snacking at full volume.',
    notes: ['Peanut crunch', 'Caramel', 'Snackable'],
    pack: '/packs/fuse.webp',
    crop: CROP,
    theme: { bgA: '#5e1b08', bgB: '#f0641f', accent: '#ffc15c', choc: '#5a2e17', foil: '#9a3a10', ink: '#fff3e6' },
    varieties: [
      v('Fit', 'fuse-fit'),
      v('Duo', 'fuse-duo'),
      v('Snack', 'fuse-snack'),
    ],
  },
  {
    id: 'oreo',
    name: 'Oreo',
    kicker: 'Twist, lick, dunk',
    line: 'Vanilla creme, chocolate crunch.',
    desc: 'The world-famous sandwich cookie. Crunchy chocolate wafers around a sweet vanilla creme.',
    notes: ['Vanilla creme', 'Crunchy', 'Dunkable'],
    pack: '/packs/oreo.webp',
    crop: CROP,
    theme: { bgA: '#061a4d', bgB: '#1f64dd', accent: '#ffffff', choc: '#1d120d', foil: '#0d2f86', ink: '#f4f8ff' },
    varieties: [
      v('Chocolate', 'oreo-chocolate'),
      v('Strawberry', 'oreo-strawberry'),
      v('Choco Dipped', 'oreo-choco-dipped'),
    ],
  },
];
