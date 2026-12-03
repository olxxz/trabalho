// 120 BPM at 60 fps: one beat = 30 frames. The music's downbeat lands on frame 60.
export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const DURATION = 900;
export const BEAT = 30;

export const SCENES = {
  intro: 0,
  title: 60,
  kinetic: 180,
  shapes: 300,
  threeD: 420,
  particles: 540,
  fluid: 660,
  montage: 720,
  finale: 780,
} as const;

export const CHAPTERS: {from: number; label: string}[] = [
  {from: SCENES.intro, label: '00 — BOOT'},
  {from: SCENES.title, label: '01 — IDENTIDADE'},
  {from: SCENES.kinetic, label: '02 — TIPOGRAFIA'},
  {from: SCENES.shapes, label: '03 — FORMA & RITMO'},
  {from: SCENES.threeD, label: '04 — PROFUNDIDADE'},
  {from: SCENES.particles, label: '05 — DO CAOS À ORDEM'},
  {from: SCENES.fluid, label: '06 — FLUIDO'},
  {from: SCENES.montage, label: '07 — GLITCH'},
  {from: SCENES.finale, label: '08 — FIM'},
];

// Frames where the kick drum hits (drives the global camera pulse).
export const KICKS: number[] = [
  ...Array.from({length: 22}, (_, i) => 60 + i * BEAT),
  780, 810, 840, 870,
];
