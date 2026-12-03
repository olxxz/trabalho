// Procedural soundtrack for the showreel: every hit is scheduled from the same frame
// numbers the visuals use (60 fps, 120 BPM, downbeat on frame 60 = 1.0 s).
// Output: public/soundtrack.wav (48 kHz, 16-bit stereo).
import {mkdirSync, writeFileSync} from 'node:fs';

const SR = 48000;
const DUR = 15;
const N = SR * DUR;
const sec = (frame) => frame / 60;

// ---------- deterministic noise ----------
let seed = 0x2f6b1a3d;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rnd() * 2 - 1;

// ---------- buses ----------
const bus = () => [new Float32Array(N), new Float32Array(N)];
const drums = bus(); // kick, clap, hats, snare
const music = bus(); // bass + pads (sidechained to the kick)
const lead = bus(); // arps, stabs, ticks (not ducked)
const fx = bus(); // impacts, risers, whooshes, foley
const post = bus(); // bypasses the pre-drop silence gate
const send = bus(); // reverb send

const write = (b, i, l, r, rev = 0) => {
  if (i < 0 || i >= N) return;
  b[0][i] += l;
  b[1][i] += r;
  if (rev) {
    send[0][i] += l * rev;
    send[1][i] += r * rev;
  }
};
const pan = (p) => [Math.cos(((p + 1) * Math.PI) / 4), Math.sin(((p + 1) * Math.PI) / 4)];

// ---------- DSP building blocks ----------
class Biquad {
  constructor(type, freq, q = 0.707) {
    this.type = type;
    this.x1 = this.x2 = this.y1 = this.y2 = 0;
    this.set(freq, q);
  }
  set(freq, q = this.q) {
    this.q = q;
    const w0 = (2 * Math.PI * Math.min(Math.max(freq, 10), SR * 0.45)) / SR;
    const cos = Math.cos(w0);
    const alpha = Math.sin(w0) / (2 * q);
    let b0, b1, b2;
    const a0 = 1 + alpha;
    const a1 = -2 * cos;
    const a2 = 1 - alpha;
    if (this.type === 'lp') [b0, b1, b2] = [(1 - cos) / 2, 1 - cos, (1 - cos) / 2];
    else if (this.type === 'hp') [b0, b1, b2] = [(1 + cos) / 2, -(1 + cos), (1 + cos) / 2];
    else [b0, b1, b2] = [alpha, 0, -alpha];
    this.b0 = b0 / a0;
    this.b1 = b1 / a0;
    this.b2 = b2 / a0;
    this.a1 = a1 / a0;
    this.a2 = a2 / a0;
  }
  run(x) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1;
    this.x1 = x;
    this.y2 = this.y1;
    this.y1 = y;
    return y;
  }
}

const polyblep = (t, dt) => {
  if (t < dt) {
    t /= dt;
    return t + t - t * t - 1;
  }
  if (t > 1 - dt) {
    t = (t - 1) / dt;
    return t * t + t + t + 1;
  }
  return 0;
};
class Saw {
  constructor(freq) {
    this.f = freq;
    this.p = rnd();
  }
  next() {
    const dt = this.f / SR;
    const v = 2 * this.p - 1 - polyblep(this.p, dt);
    this.p += dt;
    if (this.p >= 1) this.p -= 1;
    return v;
  }
}

// ---------- instruments ----------
const kickTimes = [];

const kick = (t0, g = 1) => {
  kickTimes.push(t0);
  const i0 = Math.round(t0 * SR);
  let ph = 0;
  for (let n = 0; n < 0.5 * SR; n++) {
    const t = n / SR;
    ph += (2 * Math.PI * (44 + 150 * Math.exp(-t * 30) + 60 * Math.exp(-t * 140))) / SR;
    let s = Math.sin(ph) * Math.exp(-t * 6.5) * Math.min(1, t * 3000);
    if (n < 0.003 * SR) s += noise() * 0.45 * (1 - n / (0.003 * SR));
    s = (Math.tanh(s * 1.8) / Math.tanh(1.8)) * g;
    write(drums, i0 + n, s, s);
  }
};

const clap = (t0, g = 0.5) => {
  const i0 = Math.round(t0 * SR);
  const fl = new Biquad('bp', 1350, 0.9);
  const fr = new Biquad('bp', 1450, 0.9);
  for (let n = 0; n < 0.4 * SR; n++) {
    const t = n / SR;
    let env = 0;
    for (const o of [0, 0.01, 0.02]) if (t >= o) env += Math.exp(-(t - o) / 0.004);
    if (t >= 0.028) env += 0.8 * Math.exp(-(t - 0.028) / 0.1);
    write(drums, i0 + n, fl.run(noise()) * env * g * 2.2, fr.run(noise()) * env * g * 2.2, 0.35);
  }
};

const hat = (t0, g = 0.12, open = false, p = 0) => {
  const i0 = Math.round(t0 * SR);
  const hp = new Biquad('hp', 7800, 0.8);
  const [l, r] = pan(p);
  const decay = open ? 0.08 : 0.016;
  for (let n = 0; n < (open ? 0.35 : 0.08) * SR; n++) {
    const s = hp.run(noise()) * Math.exp(-n / SR / decay) * g;
    write(drums, i0 + n, s * l, s * r, 0.05);
  }
};

const snare = (t0, g = 0.4, tone = 190) => {
  const i0 = Math.round(t0 * SR);
  const hp = new Biquad('hp', 1600, 0.7);
  for (let n = 0; n < 0.3 * SR; n++) {
    const t = n / SR;
    const body = Math.sin(2 * Math.PI * tone * t) * Math.exp(-t / 0.045) * 0.7;
    const s = (body + hp.run(noise()) * Math.exp(-t / 0.09)) * g;
    write(drums, i0 + n, s, s, 0.2);
  }
};

const bassNote = (t0, dur, f, g = 0.34) => {
  const i0 = Math.round(t0 * SR);
  const lp = new Biquad('lp', 420, 0.9);
  const saw = new Saw(f);
  const len = Math.round((dur + 0.04) * SR);
  for (let n = 0; n < len; n++) {
    const t = n / SR;
    const env = Math.min(1, t / 0.006) * Math.min(1, Math.max(0, (dur + 0.04 - t) / 0.04));
    const s = (0.8 * Math.sin(2 * Math.PI * f * t) + 0.45 * lp.run(saw.next())) * env * g;
    write(music, i0 + n, s, s);
  }
};

/** Detuned supersaw chord through a moving low-pass. */
const pad = (b, t0, dur, freqs, g, cutoff = () => 2500, release = 0.25, rev = 0.25) => {
  const i0 = Math.round(t0 * SR);
  const detune = [-17, -7, 0, 7, 17];
  const voices = [];
  freqs.forEach((f) => detune.forEach((c, k) => voices.push({osc: new Saw(f * 2 ** (c / 1200)), p: pan((k - 2) * 0.35)})));
  const lpL = new Biquad('lp', 2000, 0.8);
  const lpR = new Biquad('lp', 2000, 0.8);
  const len = Math.round((dur + release) * SR);
  const norm = g / Math.sqrt(voices.length);
  for (let n = 0; n < len; n++) {
    const t = n / SR;
    if (n % 64 === 0) {
      const c = cutoff(t0 + t, t);
      lpL.set(c);
      lpR.set(c);
    }
    let l = 0;
    let r = 0;
    for (const v of voices) {
      const s = v.osc.next();
      l += s * v.p[0];
      r += s * v.p[1];
    }
    const env = Math.min(1, t / 0.02) * (t < dur ? 1 : Math.exp(-(t - dur) / (release / 3)));
    write(b, i0 + n, lpL.run(l) * env * norm, lpR.run(r) * env * norm, rev);
  }
};

const stab = (t0, freqs, g = 0.5, len = 0.32) =>
  pad(lead, t0, len * 0.3, freqs, g, (_, t) => 900 + 7000 * Math.exp(-t / 0.07), len, 0.3);

const pluck = (t0, f, g = 0.1, p = 0) => {
  const i0 = Math.round(t0 * SR);
  const a = new Saw(f);
  const b = new Saw(f * 1.006);
  const lp = new Biquad('lp', 4000, 1.4);
  const [l, r] = pan(p);
  for (let n = 0; n < 0.32 * SR; n++) {
    const t = n / SR;
    if (n % 32 === 0) lp.set(280 + 5200 * Math.exp(-t / 0.05));
    const s = lp.run(a.next() + b.next()) * Math.min(1, t / 0.002) * Math.exp(-t / 0.11) * g;
    write(lead, i0 + n, s * l, s * r, 0.3);
  }
};

const blip = (t0, f, g = 0.12, dur = 0.07, p = 0) => {
  const i0 = Math.round(t0 * SR);
  const [l, r] = pan(p);
  for (let n = 0; n < dur * SR; n++) {
    const t = n / SR;
    const s = (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t)) * Math.min(1, t / 0.001) * Math.exp(-t / (dur / 4)) * g;
    write(lead, i0 + n, s * l, s * r, 0.25);
  }
};

const bloop = (t0, f0, f1, g = 0.3, dur = 0.14, p = 0) => {
  const i0 = Math.round(t0 * SR);
  const [l, r] = pan(p);
  let ph = 0;
  for (let n = 0; n < dur * SR; n++) {
    const t = n / SR;
    ph += (2 * Math.PI * f0 * (f1 / f0) ** Math.min(1, t / (dur * 0.5))) / SR;
    const s = Math.sin(ph) * Math.min(1, t / 0.002) * Math.exp(-t / (dur / 3)) * g;
    write(fx, i0 + n, s * l, s * r, 0.2);
  }
};

const impact = (t0, g = 1) => {
  const i0 = Math.round(t0 * SR);
  const lpL = new Biquad('lp', 5500, 0.7);
  const lpR = new Biquad('lp', 5500, 0.7);
  const hpL = new Biquad('hp', 250, 0.7);
  const hpR = new Biquad('hp', 250, 0.7);
  let ph = 0;
  for (let n = 0; n < 2.4 * SR; n++) {
    const t = n / SR;
    ph += (2 * Math.PI * (32 + 70 * Math.exp(-t * 7))) / SR;
    const boom = Math.tanh(1.5 * Math.sin(ph) * Math.exp(-t / 0.75));
    const crashEnv = Math.exp(-t / 0.55) * 0.32;
    const l = boom * 0.9 + hpL.run(lpL.run(noise())) * crashEnv;
    const r = boom * 0.9 + hpR.run(lpR.run(noise())) * crashEnv;
    write(fx, i0 + n, l * g, r * g, 0.35);
  }
};

const crash = (t0, g = 0.2) => {
  const i0 = Math.round(t0 * SR);
  const hpL = new Biquad('hp', 3500, 0.7);
  const hpR = new Biquad('hp', 3500, 0.7);
  for (let n = 0; n < 1.6 * SR; n++) {
    const env = Math.exp(-n / SR / 0.45) * g;
    write(drums, i0 + n, hpL.run(noise()) * env, hpR.run(noise()) * env, 0.3);
  }
};

/** Band-passed noise sweep; `curve` shapes the loudness over the sound (0..1 → 0..1). */
const sweep = (b, t0, t1, g, f0, f1, curve, p0 = 0, p1 = 0, q = 1.4) => {
  const i0 = Math.round(t0 * SR);
  const len = Math.round((t1 - t0) * SR);
  const fl = new Biquad('bp', f0, q);
  const fr = new Biquad('bp', f0, q);
  for (let n = 0; n < len; n++) {
    const x = n / len;
    if (n % 32 === 0) {
      const f = f0 * (f1 / f0) ** x;
      fl.set(f);
      fr.set(f);
    }
    const [l, r] = pan(p0 + (p1 - p0) * x);
    const a = curve(x) * g * 2.5;
    write(b, i0 + n, fl.run(noise()) * a * l * 1.4, fr.run(noise()) * a * r * 1.4, 0.15);
  }
};
const whoosh = (t0, dur, g = 0.3, up = true, p0 = -0.7, p1 = 0.7) =>
  sweep(fx, t0, t0 + dur, g, up ? 500 : 4000, up ? 4000 : 450, (x) => Math.sin(Math.PI * x) ** 2, p0, p1);
const suck = (t0, t1, g = 0.3, b = fx) => sweep(b, t0, t1, g, 300, 6000, (x) => x ** 3, 0, 0, 1.2);
const riser = (t0, t1, g = 0.3) => {
  sweep(fx, t0, t1, g, 250, 9000, (x) => x ** 2.2, -0.3, 0.3, 1.1);
  const i0 = Math.round(t0 * SR);
  const len = Math.round((t1 - t0) * SR);
  let ph = 0;
  for (let n = 0; n < len; n++) {
    const x = n / len;
    ph += (2 * Math.PI * 160 * 9 ** x) / SR;
    const s = Math.sin(ph) * x ** 2 * g * 0.2;
    write(fx, i0 + n, s, s, 0.2);
  }
};

const glitch = (t0, dur, g = 0.2) => {
  const i0 = Math.round(t0 * SR);
  let hold = 0;
  let v = 0;
  const f = 200 + rnd() * 1800;
  for (let n = 0; n < dur * SR; n++) {
    if (hold-- <= 0) {
      v = noise();
      hold = 20 + Math.floor(rnd() * 120);
    }
    const sq = Math.sin((2 * Math.PI * f * n) / SR) > 0 ? 1 : -1;
    const s = (v * 0.7 + sq * 0.3) * g * (1 - n / (dur * SR));
    write(fx, i0 + n, s, s * 0.8);
  }
};

// ---------- arrangement ----------
const CH = {
  Am: [220, 261.63, 329.63],
  F: [174.61, 220, 261.63],
  C: [196, 261.63, 329.63],
  G: [196, 246.94, 293.66],
};
const ROOT = {Am: 55, F: 43.65, C: 65.41, G: 49};
const B = 0.5;

// Intro: dot pop, loading ticks, riser into the slam
bloop(sec(1), 280, 950, 0.32, 0.12);
whoosh(sec(8), 0.22, 0.12, true, -0.5, 0.5);
for (let k = 0; k < 8; k++) blip(sec(18) + k * 0.0625, 900 * 2 ** (k / 6), 0.14, 0.05, -0.4 + k * 0.1);
pad(music, 0, 1.0, [110, 164.81], 0.1, (t) => 200 + 1400 * t, 0.05, 0.1);
riser(0.2, 1.0, 0.3);
suck(sec(44), sec(58), 0.22);

// Main groove: 1.0 s → 12.0 s
const bars = [
  {t: 1, c: 'Am'},
  {t: 3, c: 'F'},
  {t: 5, c: 'C'},
  {t: 7, c: 'G'},
  {t: 9, c: 'Am'},
  {t: 11, c: 'F', len: 1},
];
for (const {t, c, len = 2} of bars) {
  const bright = t >= 5 ? 5200 : 2600;
  pad(music, t, len - 0.02, CH[c], 0.16, (x) => bright + 600 * Math.sin(x * 3), 0.05);
  if (t < 5) bassNote(t, len - 0.02, ROOT[c]);
  else {
    for (let k = 0; k < len / B; k++) {
      bassNote(t + k * B, 0.2, ROOT[c], 0.3);
      bassNote(t + k * B + 0.25, 0.2, ROOT[c] * 2, 0.26);
    }
  }
  for (let k = 0; k < len / B; k++) {
    const bt = t + k * B;
    kick(bt);
    if (k % 2 === 1) clap(bt, 0.42);
    hat(bt + 0.25, 0.13, k % 2 === 1, 0.2);
    if (t >= 5 && t < 11) {
      hat(bt + 0.125, 0.05, false, -0.3);
      hat(bt + 0.375, 0.05, false, 0.3);
    }
  }
  if (t >= 5 && t < 11) {
    const up = [...CH[c].map((f) => f * 2), CH[c][0] * 4];
    const pattern = [0, 1, 2, 1, 3, 2, 1, 2];
    for (let k = 0; k < len * 8; k++) pluck(t + k * 0.125, up[pattern[k % 8]], 0.085, Math.sin(k * 0.7) * 0.6);
  }
}

// Title
impact(1.0, 0.85);
crash(1.0, 0.18);
whoosh(1.42, 0.25, 0.1);
whoosh(1.9, 0.35, 0.18, true, 0.8, -0.8);
glitch(2.5, 0.06, 0.14);
whoosh(2.72, 0.42, 0.34, false, 0, 0);

// Kinetic type: a stab per word, then pentatonic ticks as the playhead crosses each keyframe
stab(3.0, CH.F.map((f) => f * 2), 0.42);
stab(3.5, CH.F.map((f) => f * 2), 0.42);
stab(4.0, [261.63, 349.23, 440], 0.42);
{
  const keyX = (i) => 240 + ((i + 0.5) / 9) * 1440;
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
  const head = (f) => 220 + 1480 * ease(Math.min(1, Math.max(0, (f - 1) / 21)));
  const scale = [880, 1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349.3, 2637];
  for (let i = 0; i < 9; i++) {
    let f = 0;
    while (head(f) < keyX(i) && f < 40) f += 0.25;
    blip(4.5 + sec(f), scale[i], 0.1, 0.09, -0.6 + i * 0.15);
  }
}
whoosh(4.86, 0.16, 0.12, false);

// Shapes: a pop on every wavefront
crash(5.0, 0.14);
for (const t of [5.0, 5.5, 6.0, 6.5]) bloop(t, 700, 160, 0.16, 0.1);
suck(6.72, 7.0, 0.2);

// 3D
crash(7.0, 0.14);
sweep(fx, 7.0, 7.45, 0.18, 120, 900, (x) => Math.sin(Math.PI * x), 0, 0, 0.8);
sweep(fx, 7.5, 7.75, 0.3, 6000, 2500, (x) => (1 - x) ** 2, -0.5, 0.5, 0.9);
for (let k = 0; k < 6; k++) blip(7.5 + k * 0.018, 2600 + rnd() * 2200, 0.05, 0.08, rnd() * 2 - 1);
glitch(8.0, 0.09, 0.16);
blip(8.0, 190, 0.2, 0.18);
stab(8.5, CH.G.map((f) => f * 2), 0.3);
suck(8.66, 8.98, 0.3);

// Particles: detonation, sparkle, snap into ORDEM on the beat, scan, implosion
impact(9.0, 0.65);
crash(9.0, 0.16);
for (let k = 0; k < 42; k++) blip(9.02 + rnd() * 0.85, 2200 + rnd() * 3200, 0.035, 0.05, rnd() * 2 - 1);
suck(9.72, 10.0, 0.16);
stab(10.0, [440, 523.25, 659.26, 880], 0.5, 0.4);
sweep(fx, 10.0, 10.22, 0.16, 9000, 5000, (x) => (1 - x) ** 2, 0, 0, 1);
sweep(fx, sec(606), sec(636), 0.14, 1500, 3500, (x) => Math.sin(Math.PI * x), -0.9, 0.9, 2);
suck(10.6, 10.97, 0.3);

// Fluid: bloops as blobs bud off, a splash, then the flood
bloop(11.0, 180, 700, 0.34, 0.2);
for (let k = 0; k < 7; k++) bloop(11.05 + k * 0.022, 400 + k * 60, 900 + k * 120, 0.12, 0.1, -0.8 + k * 0.27);
bloop(11.47, 500, 140, 0.24, 0.16);
for (let k = 0; k < 9; k++) bloop(11.5 + rnd() * 0.08, 600 + rnd() * 900, 1400 + rnd() * 1200, 0.1, 0.08, rnd() * 2 - 1);
sweep(fx, 11.5, 11.72, 0.22, 2500, 900, (x) => (1 - x) ** 1.5, 0, 0, 0.9);
sweep(fx, sec(700), 12.0, 0.26, 200, 3000, (x) => x ** 3, 0, 0, 1);

// Glitch montage: snare on every cut, accelerating roll, big riser, silence, drop
const cuts = [0, 8, 15, 23, 30, 38, 45].map((f) => 12 + sec(f));
cuts.forEach((t, k) => {
  snare(t, 0.22 + k * 0.03, 180 + k * 12);
  glitch(t, 0.045, 0.12);
});
for (let t = 12.75, k = 0; t < 12.875; t += 0.03125, k++) snare(t, 0.3 + k * 0.03, 270 + k * 10);
pad(music, 12.0, 0.87, CH.G, 0.16, (t) => 400 * 20 ** ((t - 12) / 0.87), 0.02);
bassNote(12.0, 0.86, ROOT.G, 0.24);
riser(12.0, 12.875, 0.36);
suck(12.9, 13.0, 0.14, post);

// Finale: the drop, the lockup, the final chord, the dot
impact(13.0, 0.95);
crash(13.0, 0.22);
pad(music, 13.0, 1.48, CH.Am, 0.18, () => 6000, 0.05);
bassNote(13.0, 1.48, ROOT.Am);
for (let k = 0; k < 4; k++) {
  const bt = 13 + k * B;
  kick(bt);
  if (k % 2 === 1) clap(bt, 0.42);
  if (k < 3) hat(bt + 0.25, 0.13, k % 2 === 1, 0.2);
}
{
  const up = [440, 523.25, 659.26, 880];
  const pattern = [0, 1, 2, 1, 3, 2, 1, 2];
  for (let k = 0; k < 12; k++) pluck(13 + k * 0.125, up[pattern[k % 8]], 0.08, Math.sin(k * 0.7) * 0.6);
}
stab(14.5, [220, 261.63, 329.63, 493.88], 0.5, 0.5);
pad(lead, 14.5, 0.18, [110, 220, 329.63, 493.88], 0.16, () => 3200, 0.9, 0.5);
bassNote(14.5, 0.35, ROOT.Am, 0.3);
suck(14.6, 14.8, 0.18);
blip(sec(890), 1760, 0.14, 0.1);
bloop(sec(896), 1200, 300, 0.14, 0.05);

// ---------- mix ----------
// Sidechain: duck bass + pads after each kick.
const duck = new Float32Array(N).fill(1);
kickTimes.sort((a, b) => a - b).forEach((kt) => {
  const i0 = Math.round(kt * SR);
  for (let n = 0; n < 0.4 * SR && i0 + n < N; n++) {
    const t = n / SR;
    const d = 1 - 0.75 * Math.min(1, t / 0.004) * Math.exp(-t / 0.1) - 0.75 * (t < 0.004 ? 1 - t / 0.004 : 0) * 0;
    duck[i0 + n] = Math.min(duck[i0 + n], d);
  }
});

// Freeverb-style reverb on the send.
const reverb = (inL, inR) => {
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
  const aps = [556, 441, 341, 225];
  const run = (input, spread) => {
    const out = new Float32Array(N);
    const cs = combs.map((d) => ({buf: new Float32Array(Math.round(((d + spread) * SR) / 44100)), i: 0, store: 0}));
    const as = aps.map((d) => ({buf: new Float32Array(Math.round(((d + spread) * SR) / 44100)), i: 0}));
    for (let n = 0; n < N; n++) {
      const x = input[n] * 0.015;
      let y = 0;
      for (const c of cs) {
        const o = c.buf[c.i];
        c.store = o * 0.72 + c.store * 0.28;
        c.buf[c.i] = x + c.store * 0.86;
        c.i = (c.i + 1) % c.buf.length;
        y += o;
      }
      for (const a of as) {
        const b = a.buf[a.i];
        a.buf[a.i] = y + b * 0.5;
        a.i = (a.i + 1) % a.buf.length;
        y = b - y;
      }
      out[n] = y;
    }
    return out;
  };
  return [run(inL, 0), run(inR, 23)];
};
const [revL, revR] = reverb(send[0], send[1]);

// Underwater low-pass over the groove during the fluid scene.
const underwater = (t) => {
  if (t < 10.96 || t > 12.02) return 20000;
  if (t < 11.0) return 20000 * (400 / 20000) ** ((t - 10.96) / 0.04);
  if (t < 11.95) return 400 + 250 * Math.sin((t - 11) * 9);
  return 400 * 50 ** ((t - 11.95) / 0.07);
};
const uwL = new Biquad('lp', 20000, 0.9);
const uwR = new Biquad('lp', 20000, 0.9);

const L = new Float32Array(N);
const R = new Float32Array(N);
for (let n = 0; n < N; n++) {
  const t = n / SR;
  let l = drums[0][n] + music[0][n] * duck[n] + lead[0][n];
  let r = drums[1][n] + music[1][n] * duck[n] + lead[1][n];
  if (n % 32 === 0) {
    const c = underwater(t);
    uwL.set(c);
    uwR.set(c);
  }
  if (t > 10.9 && t < 12.1) {
    l = uwL.run(l);
    r = uwR.run(r);
  }
  l += fx[0][n] + revL[n] * 0.9;
  r += fx[1][n] + revR[n] * 0.9;
  // Pre-drop silence gate
  const gate = t < 12.875 ? 1 : t < 12.885 ? 1 - (t - 12.875) / 0.01 : t < 12.998 ? 0 : 1;
  L[n] = l * gate + post[0][n];
  R[n] = r * gate + post[1][n];
}

// Lookahead peak limiter → -1 dBFS.
const drive = 0.95;
const ceil = 0.89;
const LA = 96;
const peak = new Float32Array(N);
for (let n = 0; n < N; n++) peak[n] = Math.max(Math.abs(L[n]), Math.abs(R[n])) * drive;
const ahead = new Float32Array(N);
for (let n = 0; n < N; n++) {
  let m = 0;
  for (let k = n; k < Math.min(N, n + LA); k++) if (peak[k] > m) m = peak[k];
  ahead[n] = m;
}
let g = 1;
const rel = 1 - Math.exp(-1 / (0.08 * SR));
for (let n = 0; n < N; n++) {
  const target = ahead[n] > ceil ? ceil / ahead[n] : 1;
  g = target < g ? target : g + (target - g) * rel;
  const fade = Math.min(1, n / (0.003 * SR), (N - n) / (0.02 * SR));
  L[n] = L[n] * drive * g * fade;
  R[n] = R[n] * drive * g * fade;
}

// ---------- write WAV ----------
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(N * 4, 40);
for (let n = 0; n < N; n++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[n])) * 32767), 44 + n * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[n])) * 32767), 46 + n * 4);
}
mkdirSync('public', {recursive: true});
writeFileSync('public/soundtrack.wav', buf);

// Loudness report per section
const sections = [[0, 1, 'intro'], [1, 3, 'title'], [3, 5, 'type'], [5, 7, 'shapes'], [7, 9, '3d'], [9, 11, 'particles'], [11, 12, 'fluid'], [12, 12.875, 'montage'], [12.875, 13, 'gap'], [13, 15, 'finale']];
for (const [a, b, name] of sections) {
  let sum = 0;
  let pk = 0;
  for (let n = Math.round(a * SR); n < Math.round(b * SR); n++) {
    sum += L[n] * L[n] + R[n] * R[n];
    pk = Math.max(pk, Math.abs(L[n]), Math.abs(R[n]));
  }
  const rms = Math.sqrt(sum / (2 * (b - a) * SR));
  console.log(`${name.padEnd(10)} rms ${(20 * Math.log10(rms + 1e-9)).toFixed(1).padStart(6)} dBFS   peak ${(20 * Math.log10(pk + 1e-9)).toFixed(1).padStart(6)} dBFS`);
}
console.log('wrote public/soundtrack.wav');
