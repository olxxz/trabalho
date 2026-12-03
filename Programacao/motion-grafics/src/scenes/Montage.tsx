import React from 'react';
import {AbsoluteFill} from 'remotion';
import {RGBSplit, Scanlines} from '../components/fx';
import {ease, prog, rand2} from '../lib/math';
import {C, FONT} from '../theme';

/** Cut points on 16th notes (7.5 frames), rounded. Shared with the soundtrack. */
export const MONTAGE_CUTS = [0, 8, 15, 23, 30, 38, 45, 53, 60];

type Card = {big: string; label: string; bg: string; fg: string; infinity?: boolean};

/** Lemniscate of Bernoulli: the ∞ glyph, drawn as a stroke so it can animate on. */
const lemniscate = (cx: number, cy: number, a: number) => {
  let d = '';
  for (let k = 0; k <= 160; k++) {
    const s = (k / 160) * Math.PI * 2;
    const den = 1 + Math.sin(s) ** 2;
    const x = cx + (a * Math.cos(s)) / den;
    const y = cy + (a * Math.sin(s) * Math.cos(s)) / den;
    d += (k === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d;
};
const CARDS: Card[] = [
  {big: '900', label: 'FRAMES', bg: C.coral, fg: C.ink},
  {big: '60', label: 'FPS', bg: C.ink, fg: C.lime},
  {big: '0', label: 'PLUGINS', bg: C.paper, fg: C.blue},
  {big: '100%', label: 'CÓDIGO', bg: C.blue, fg: C.paper},
  {big: '1', label: 'IA', bg: C.lime, fg: C.ink},
  {big: '', label: 'IDEIAS', bg: C.ink, fg: C.coral, infinity: true},
  {big: '15', label: 'SEGUNDOS', bg: C.paper, fg: C.ink},
];

const CardView: React.FC<{card: Card; i: number; e: number; len: number}> = ({card, i, e, len}) => {
  const right = i % 2 === 1;
  const slide = prog(e, 0, len, ease.outExpo);
  const dir = right ? -1 : 1;
  return (
    <AbsoluteFill style={{background: card.bg, color: card.fg}}>
      {card.infinity ? (
        <svg width={1920} height={1080} style={{position: 'absolute', transform: `translateX(${dir * (1 - slide) * 90}px)`}}>
          <path
            d={lemniscate(1330, 690, 440)}
            fill="none"
            stroke={card.fg}
            strokeWidth={96}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - prog(e, 0, len - 1, ease.outCubic)}
          />
        </svg>
      ) : (
        <div
          style={{
            position: 'absolute',
            [right ? 'right' : 'left']: 130,
            bottom: 120,
            fontFamily: FONT.display,
            fontWeight: 900,
            fontSize: 480,
            lineHeight: 0.9,
            letterSpacing: '-0.05em',
            transform: `translateX(${dir * (1 - slide) * 90}px) scale(${1.08 - 0.08 * slide})`,
            transformOrigin: right ? '100% 100%' : '0% 100%',
          }}
        >
          {card.big}
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          [right ? 'left' : 'right']: 140,
          top: 200,
          fontFamily: FONT.mono,
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: '0.3em',
          textAlign: right ? 'left' : 'right',
        }}
      >
        <div style={{fontSize: 22, opacity: 0.6, marginBottom: 14}}>{`0${i + 1} / 07`}</div>
        {card.label}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 130,
          right: 130,
          top: 170,
          height: 3,
          background: card.fg,
          transform: `scaleX(${slide})`,
          transformOrigin: right ? '0% 50%' : '100% 50%',
        }}
      />
    </AbsoluteFill>
  );
};

/** Horizontal slice displacement for the first frames after each cut. */
const Sliced: React.FC<{seed: number; amount: number; children: React.ReactNode}> = ({seed, amount, children}) => {
  if (amount < 0.05) return <>{children}</>;
  const bands = 7;
  return (
    <>
      {Array.from({length: bands}, (_, b) => {
        const top = (b / bands) * 100;
        const bottom = 100 - ((b + 1) / bands) * 100;
        const dx = (rand2(seed, b) - 0.5) * 220 * amount;
        return (
          <AbsoluteFill key={b} style={{clipPath: `inset(${top}% 0 ${bottom}% 0)`, transform: `translateX(${dx}px)`}}>
            {children}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

export const Montage: React.FC<{t: number}> = ({t}) => {
  let i = 0;
  for (let k = 0; k < MONTAGE_CUTS.length - 1; k++) if (t >= MONTAGE_CUTS[k]) i = k;

  if (i >= CARDS.length) {
    // Pre-drop breath: the frame powers down to a line and a dot.
    const e = t - MONTAGE_CUTS[CARDS.length];
    const w = 1920 * (1 - prog(e, 0, 6, ease.outExpo));
    return (
      <AbsoluteFill style={{background: C.ink}}>
        <svg width={1920} height={1080}>
          <rect x={960 - w / 2} y={538} width={w} height={4} fill={C.paper} />
          <circle cx={960} cy={540} r={11} fill={C.coral} />
        </svg>
      </AbsoluteFill>
    );
  }

  const e = t - MONTAGE_CUTS[i];
  const len = MONTAGE_CUTS[i + 1] - MONTAGE_CUTS[i];
  const glitch = e < 3 ? 1 - e / 3 : 0;
  return (
    <AbsoluteFill>
      <RGBSplit amount={30 * glitch}>
        <Sliced seed={i * 13 + e} amount={glitch}>
          <CardView card={CARDS[i]} i={i} e={e} len={len} />
        </Sliced>
      </RGBSplit>
      <Scanlines opacity={0.1} />
    </AbsoluteFill>
  );
};
