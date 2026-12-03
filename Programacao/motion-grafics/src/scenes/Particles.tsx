import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {fontsReady} from '../fonts';
import {ease, hit, lerp, prog, rand} from '../lib/math';
import {C, FONT} from '../theme';

type Targets = {x: Float32Array; y: Float32Array; count: number};
let cache: Targets | null = null;

/** Rasterises the word once and samples its pixels on a grid: those are the particles' destinations. */
const sampleWord = (): Targets => {
  const cv = document.createElement('canvas');
  cv.width = 1920;
  cv.height = 1080;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#fff';
  g.font = `900 330px 'Unbounded Variable'`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('ORDEM', 960, 548);
  const data = g.getImageData(0, 0, 1920, 1080).data;
  const xs: number[] = [];
  const ys: number[] = [];
  const step = 5;
  for (let y = 0; y < 1080; y += step) {
    for (let x = (y / step) % 2 ? 2 : 0; x < 1920; x += step) {
      if (data[(y * 1920 + x) * 4 + 3] > 140) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  return {x: Float32Array.from(xs), y: Float32Array.from(ys), count: xs.length};
};

const DUST = 1600;
const COLORS = [C.coral, C.paper, C.lime, '#6E78FF'];
const colorOf = (i: number) => {
  const r = rand(i * 4 + 3);
  return r < 0.5 ? 0 : r < 0.78 ? 1 : r < 0.92 ? 2 : 3;
};

const chaos = (i: number, t: number): [number, number] => {
  const a0 = rand(i * 4 + 1) * Math.PI * 2;
  const sp = 0.12 + 0.88 * Math.pow(rand(i * 4 + 2), 0.7);
  const r = 1050 * sp * (1 - Math.exp(-t / 7));
  const swirl = (0.9 / (0.25 + sp)) * (1 - Math.exp(-t / 14)) + t * 0.012;
  const a = a0 + swirl;
  return [960 + Math.cos(a) * r + 20 * Math.sin(t * 0.08 + i), 540 + Math.sin(a) * r * 0.62 + 20 * Math.cos(t * 0.07 + i * 1.3)];
};

const position = (i: number, t: number, tg: Targets): [number, number] => {
  let [x, y] = chaos(i, t);
  const isDust = i >= tg.count;
  if (!isDust) {
    const tx = tg.x[i];
    const ty = tg.y[i];
    // Exponential ease (not a spring): overshoot would be amplified by the distance to the chaos position.
    const delay = ((tx - 260) / 1400) * 7 + rand(i * 4 + 4) * 3;
    const k = prog(t, 45 + delay, 60 + delay, ease.outExpo);
    const land = t - 60 - delay;
    const settle = land > 0 ? 5 * Math.sin(land * 0.9) * Math.exp(-land / 5) : 0;
    const shimmer = 1.6 * Math.sin(t * 0.3 + i) + settle;
    x = lerp(x, tx + shimmer, k);
    y = lerp(y, ty + shimmer * 0.6, k);
  }
  const m = prog(t, 96 + rand(i * 4 + 4) * 6, 117, ease.inExpo);
  if (m > 0) {
    const a = 2.4 * m;
    const dx = x - 960;
    const dy = y - 540;
    x = 960 + (dx * Math.cos(a) - dy * Math.sin(a)) * (1 - m);
    y = 540 + (dx * Math.sin(a) + dy * Math.cos(a)) * (1 - m);
  }
  return [x, y];
};

const draw = (g: CanvasRenderingContext2D, t: number, tg: Targets) => {
  g.clearRect(0, 0, 1920, 1080);
  const n = tg.count + DUST;
  const scanX = lerp(-150, 2070, prog(t, 66, 96, ease.inOutCubic));
  const scanning = t > 66 && t < 96;
  const paths = COLORS.map(() => new Path2D());
  const hot = new Path2D();
  const dust = new Path2D();
  for (let i = 0; i < n; i++) {
    const [x1, y1] = position(i, t, tg);
    const [x0, y0] = position(i, t - 1.6, tg);
    const target = scanning && i < tg.count && Math.abs(x1 - scanX) < 70 ? hot : i >= tg.count && t > 56 ? dust : paths[colorOf(i)];
    target.moveTo(x0, y0);
    target.lineTo(x1 + 0.01, y1);
  }
  g.lineCap = 'round';
  g.lineWidth = 2.8;
  paths.forEach((p, ci) => {
    g.strokeStyle = COLORS[ci];
    g.stroke(p);
  });
  g.globalAlpha = 0.3;
  g.strokeStyle = C.paper;
  g.stroke(dust);
  g.globalAlpha = 1;
  g.lineWidth = 4.2;
  g.strokeStyle = '#FFFFFF';
  g.stroke(hot);

  if (scanning) {
    const grad = g.createLinearGradient(scanX - 120, 0, scanX + 120, 0);
    grad.addColorStop(0, 'rgba(210,255,58,0)');
    grad.addColorStop(0.5, 'rgba(210,255,58,0.16)');
    grad.addColorStop(1, 'rgba(210,255,58,0)');
    g.fillStyle = grad;
    g.fillRect(scanX - 120, 0, 240, 1080);
  }

  // Detonation: glow + shockwave
  const glow = 1 - prog(t, 0, 14);
  if (glow > 0) {
    const r = 80 + 700 * prog(t, 0, 14, ease.outCubic);
    const rg = g.createRadialGradient(960, 540, 0, 960, 540, r);
    rg.addColorStop(0, `rgba(255,240,230,${glow})`);
    rg.addColorStop(0.4, `rgba(255,91,46,${0.6 * glow})`);
    rg.addColorStop(1, 'rgba(255,91,46,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, 1920, 1080);
  }
  const wave = prog(t, 0, 22, ease.outExpo);
  if (wave < 1) {
    g.strokeStyle = `rgba(242,238,230,${1 - wave})`;
    g.lineWidth = 8 * (1 - wave);
    g.beginPath();
    g.ellipse(960, 540, 1150 * wave, 1150 * wave * 0.62, 0, 0, Math.PI * 2);
    g.stroke();
  }
  // Singularity that the fluid scene grows out of
  const core = prog(t, 108, 118, ease.inCubic);
  if (core > 0) {
    g.fillStyle = C.coral;
    g.beginPath();
    g.arc(960, 540, 4 + 14 * core, 0, Math.PI * 2);
    g.fill();
  }
};

export const Particles: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [targets, setTargets] = useState<Targets | null>(cache);
  const [handle] = useState(() => (cache ? null : delayRender('Sampling particle targets')));
  useEffect(() => {
    if (cache || handle === null) return;
    fontsReady.then(() => {
      cache = sampleWord();
      setTargets(cache);
      continueRender(handle);
    });
  }, [handle]);
  useLayoutEffect(() => {
    const g = ref.current?.getContext('2d');
    if (g && targets) draw(g, t, targets);
  }, [t, targets]);

  const jitterX = Math.floor(t / 3) % 2 ? 8 : -8;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, #16162A 0%, ${C.ink} 70%)`}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div
          style={{
            fontFamily: FONT.serif,
            fontStyle: 'italic',
            fontSize: 520,
            color: C.paper,
            opacity: 0.1 * prog(t, 4, 12) * (1 - prog(t, 48, 58)),
            transform: `translate(${jitterX}px, -30px) rotate(-6deg) scale(${1 + 0.1 * hit(t, 30, 8)})`,
          }}
        >
          caos
        </div>
      </AbsoluteFill>
      <canvas ref={ref} width={1920} height={1080} style={{position: 'absolute', inset: 0}} />
    </AbsoluteFill>
  );
};
