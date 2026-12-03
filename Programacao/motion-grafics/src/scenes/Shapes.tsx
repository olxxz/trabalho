import React from 'react';
import {AbsoluteFill} from 'remotion';
import {RGBSplit} from '../components/fx';
import {ease, hit, lerp, prog, spring} from '../lib/math';
import {makeShapes, morph, polarPath, ShapeName} from '../lib/shapes';
import {C} from '../theme';

const COLS = 16;
const ROWS = 9;
const CELL = 120;
const SMALL = makeShapes(48);
const BIG = makeShapes(180);

type Wave = {at: number; x: number; y: number; shape: ShapeName; color: string; speed: number};
const WAVES: Wave[] = [
  {at: -6, x: 1600, y: 760, shape: 'circle', color: C.coral, speed: 110},
  {at: 0, x: 960, y: 540, shape: 'square', color: C.lime, speed: 70},
  {at: 30, x: 0, y: 0, shape: 'plus', color: C.paper, speed: 80},
  {at: 60, x: 1920, y: 1080, shape: 'triangle', color: C.coral, speed: 80},
  {at: 90, x: 960, y: 540, shape: 'star', color: C.lime, speed: 70},
];

const BIG_SEQ: {at: number; shape: ShapeName}[] = [
  {at: 0, shape: 'circle'},
  {at: 30, shape: 'star'},
  {at: 60, shape: 'plus'},
  {at: 90, shape: 'triangle'},
  {at: 102, shape: 'hexagon'},
];

const bump = (e: number) => (e < 0 ? 0 : Math.sin(e * 0.3) * Math.exp(-e / 7) * 0.62);

export const Shapes: React.FC<{t: number}> = ({t}) => {
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = CELL / 2 + c * CELL;
      const y = CELL / 2 + r * CELL;
      let cur = -1;
      const arrivals = WAVES.map((w) => w.at + Math.hypot(x - w.x, y - w.y) / w.speed);
      arrivals.forEach((a, i) => {
        if (t >= a) cur = i;
      });
      if (cur < 0) continue;
      const prev = Math.max(0, cur - 1);
      const e = t - arrivals[cur];
      const k = Math.min(1, spring(e, 22, 0.55));
      const shape = cur === 0 ? SMALL.circle : morph(SMALL[WAVES[prev].shape], SMALL[WAVES[cur].shape], k);
      const appear = spring(t - arrivals[0], 20, 0.5);
      const dCenter = Math.hypot(x - 960, y - 540);
      const vanish = 1 - prog(t, 98 + dCenter / 90, 108 + dCenter / 90, ease.inBack);
      const breathe = 0.03 * Math.sin(t * 0.18 - dCenter * 0.012);
      const s = (0.36 + bump(e) + breathe) * appear * vanish;
      let rot = 0;
      arrivals.forEach((a, i) => {
        if (i > 0) rot += (Math.PI / 2) * spring(t - a, 16, 0.5) * ((r + c) % 2 ? 1 : -1);
      });
      const filled = (r + c) % 2 === 0;
      if (s <= 0.001) continue;
      cells.push(
        <path
          key={`${r}-${c}`}
          d={polarPath(shape, x, y, (CELL / 2) * s, rot)}
          fill={filled ? WAVES[cur].color : 'none'}
          stroke={filled ? 'none' : WAVES[cur].color}
          strokeWidth={5}
          strokeLinejoin="round"
        />,
      );
    }
  }

  let idx = 0;
  BIG_SEQ.forEach((b, i) => {
    if (t >= b.at) idx = i;
  });
  const from = BIG[BIG_SEQ[Math.max(0, idx - 1)].shape];
  const to = BIG[BIG_SEQ[idx].shape];
  const bigShape = morph(from, to, Math.min(1.06, spring(t - BIG_SEQ[idx].at, 30, 0.5)));
  const beat = [0, 30, 60, 90].reduce((acc, b) => acc + hit(t, b, 7), 0);
  const settle = prog(t, 100, 114, ease.inOutCubic);
  const spin = [30, 60, 90].reduce((acc, b) => acc + (Math.PI / 3) * spring(t - b, 14, 0.5), t * 0.006);
  const rot = lerp(spin, 0, settle);
  const bigR = spring(t, 16, 0.45) * lerp(250 * (1 + 0.1 * beat), 232, settle);
  const coralMix = prog(t, 106, 118);

  return (
    <AbsoluteFill style={{background: t < 0 ? 'transparent' : C.ink}}>
      <RGBSplit amount={12 * (hit(t, 0, 3) + hit(t, 30, 3) + hit(t, 60, 3) + hit(t, 90, 3))}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: COLS + 1}, (_, i) => (
            <line key={`v${i}`} x1={i * CELL} x2={i * CELL} y1={0} y2={1080} stroke={C.paper} strokeOpacity={0.06 * (1 - settle)} />
          ))}
          {Array.from({length: ROWS + 1}, (_, i) => (
            <line key={`h${i}`} y1={i * CELL} y2={i * CELL} x1={0} x2={1920} stroke={C.paper} strokeOpacity={0.06 * (1 - settle)} />
          ))}
          {cells}
        </svg>
        <svg width={1920} height={1080} style={{position: 'absolute', mixBlendMode: 'difference', opacity: 1 - coralMix}}>
          <path d={polarPath(bigShape, 960, 540, bigR, rot)} fill={C.paper} />
        </svg>
        <svg width={1920} height={1080} style={{position: 'absolute', opacity: coralMix}}>
          <path d={polarPath(bigShape, 960, 540, bigR, rot)} fill={C.coral} />
        </svg>
      </RGBSplit>
    </AbsoluteFill>
  );
};
