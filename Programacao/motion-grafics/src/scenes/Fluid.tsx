import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ease, lerp, prog, rand, spring} from '../lib/math';
import {C, FONT} from '../theme';

const SATS = 7;
const DROPS = 26;

const Goo: React.FC<{id: string}> = ({id}) => (
  <filter id={id} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="blur" />
    <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 44 -20" />
  </filter>
);

export const Fluid: React.FC<{t: number}> = ({t}) => {
  const wobble = 1 + 0.16 * Math.sin((t - 30) * 0.55) * Math.exp(-Math.max(0, t - 30) / 9) * (t >= 30 ? 1 : 0);
  const flood = prog(t, 40, 60, ease.inExpo);
  const coreR = lerp(200 * spring(t, 18, 0.35) * wobble, 1400, flood);

  // Satellites bud off the core (goo necks), orbit, then get pulled back in on the beat.
  const sats = Array.from({length: SATS}, (_, k) => {
    const out = spring(t - 2 - k * 1.3, 9, 0.45) * (1 - spring(t - 27, 18, 0.5));
    const a = (k / SATS) * Math.PI * 2 + t * 0.05 + rand(k + 40) * 0.5;
    const d = (230 + 110 * rand(k + 11)) * out;
    const r = (70 + 50 * rand(k + 3)) * (0.55 + 0.45 * out);
    return {x: 960 + Math.cos(a) * d * 1.3, y: 540 + Math.sin(a) * d * 0.85, r};
  });

  const drops = Array.from({length: DROPS}, (_, k) => {
    const e = t - 30 - rand(k + 70) * 3;
    if (e < 0) return null;
    const a = rand(k + 90) * Math.PI * 2;
    const d = (220 + 560 * rand(k + 55)) * (1 - Math.exp(-e / 5));
    const r = (22 + 34 * rand(k + 33)) * Math.max(0, 1 - e / 24);
    return {x: 960 + Math.cos(a) * d * 1.35, y: 540 + Math.sin(a) * d * 0.85, r};
  });

  const textIn = prog(t, 6, 16, ease.outCubic);
  const freq = 0.011 + 0.003 * Math.sin(t * 0.16);

  return (
    <AbsoluteFill style={{background: C.blue}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <Goo id="goo-coral" />
          <Goo id="goo-paper" />
          <Goo id="goo-shine" />
          <filter id="liquid-text" x="-10%" y="-30%" width="120%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency={`${freq} ${freq * 1.6}`} numOctaves={2} seed={4} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={40 - 18 * textIn} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g filter="url(#goo-paper)">
          {drops.map((d, k) => (d ? <circle key={k} cx={d.x} cy={d.y} r={d.r} fill={C.paper} /> : null))}
          {sats.map((s, k) => (
            <circle key={k} cx={s.x + 30 * Math.sin(t * 0.2 + k)} cy={s.y} r={s.r * 0.35} fill={C.paper} />
          ))}
        </g>
        <g filter="url(#goo-coral)">
          <circle cx={960} cy={540} r={Math.max(0, coreR)} fill={C.coral} />
          {sats.map((s, k) => (
            <circle key={k} cx={s.x} cy={s.y} r={s.r} fill={C.coral} />
          ))}
        </g>
        <g filter="url(#goo-shine)" opacity={0.55 * (1 - flood)}>
          <circle cx={960 - coreR * 0.28} cy={540 - coreR * 0.32} r={Math.max(0, coreR * 0.42)} fill="#FF9A78" />
          {sats.map((s, k) => (
            <circle key={k} cx={s.x - s.r * 0.25} cy={s.y - s.r * 0.3} r={s.r * 0.4} fill="#FF9A78" />
          ))}
        </g>
      </svg>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <text
            x={960}
            y={610}
            textAnchor="middle"
            filter="url(#liquid-text)"
            style={{fontFamily: FONT.serif, fontStyle: 'italic', fontSize: 330, fill: C.ink, opacity: textIn}}
            transform={`translate(0 ${(1 - textIn) * 60})`}
          >
            fluido
          </text>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
