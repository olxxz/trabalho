export type EaseFn = (t: number) => number;

export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const c1 = 1.70158;
export const ease = {
  linear: (t: number) => t,
  inQuad: (t: number) => t * t,
  outQuad: (t: number) => 1 - (1 - t) * (1 - t),
  inCubic: (t: number) => t * t * t,
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  inQuart: (t: number) => t * t * t * t,
  outQuart: (t: number) => 1 - Math.pow(1 - t, 4),
  inOutQuart: (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2),
  outQuint: (t: number) => 1 - Math.pow(1 - t, 5),
  inOutQuint: (t: number) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
  inExpo: (t: number) => (t <= 0 ? 0 : Math.pow(2, 10 * t - 10)),
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOutExpo: (t: number) =>
    t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  inBack: (t: number) => (c1 + 1) * t * t * t - c1 * t * t,
  outBack: (t: number) => 1 + (c1 + 1) * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2),
};

/** Eased 0..1 progress of frame `f` between `start` and `end`. */
export const prog = (f: number, start: number, end: number, fn: EaseFn = ease.linear) =>
  fn(clamp((f - start) / (end - start)));

/** Closed-form damped spring response to a step at frame 0 (0 → 1, overshoots when zeta < 1). */
export const spring = (frames: number, omega = 14, zeta = 0.45) => {
  if (frames <= 0) return 0;
  const t = frames / 60;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
};

/** Exponential decay after an event at frame `at` (1 at the hit, 0 before it). */
export const hit = (f: number, at: number, decay = 6) => (f < at ? 0 : Math.exp(-(f - at) / decay));

/** Deterministic hash → [0, 1). */
export const rand = (n: number) => {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};
export const rand2 = (a: number, b: number) => rand(Math.imul(a, 73856093) ^ Math.imul(b + 1, 19349663));

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>';
/** Text that decodes left→right, with a few scrambled glyphs running ahead of the reveal edge. */
export const scramble = (text: string, p: number, frame: number, seed = 0, lead = 5) => {
  const n = text.length;
  const edge = p * (n + lead);
  let out = '';
  for (let i = 0; i < n; i++) {
    const ch = text[i];
    if (i < edge - lead || ch === ' ') out += ch;
    else if (i < edge) out += GLYPHS[Math.floor(rand2(i + seed * 97, Math.floor(frame / 2)) * GLYPHS.length)];
    else out += ' ';
  }
  return out;
};
