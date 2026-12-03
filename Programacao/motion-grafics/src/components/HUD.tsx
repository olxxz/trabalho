import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ease, prog, scramble} from '../lib/math';
import {sparkPath} from '../lib/shapes';
import {C, FONT} from '../theme';
import {CHAPTERS, DURATION, FPS} from '../timeline';

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

const Corner: React.FC<{x: number; y: number; sx: number; sy: number}> = ({x, y, sx, sy}) => (
  <path d={`M${x} ${y + 26 * sy}V${y}H${x + 26 * sx}`} fill="none" stroke={C.paper} strokeWidth={2} />
);

/** Camera-style overlay: timecode, chapter label, frame counter. Uses difference blending to stay legible on any background. */
export const HUD: React.FC = () => {
  const f = useCurrentFrame();
  const fadeIn = prog(f, 0, 10, ease.outCubic);
  const fadeOut = 1 - prog(f, 884, 896, ease.inCubic);
  const opacity = fadeIn * fadeOut;

  let chapter = 0;
  CHAPTERS.forEach((c, i) => {
    if (f >= c.from) chapter = i;
  });
  const since = f - CHAPTERS[chapter].from;
  const label = scramble(CHAPTERS[chapter].label, prog(since, 0, 12), f, chapter);

  const secs = Math.floor(f / FPS);
  const tc = `00:00:${pad(secs)}:${pad(f % FPS)}`;
  const recOn = Math.floor(f / 20) % 2 === 0;
  const text: React.CSSProperties = {
    position: 'absolute',
    fontFamily: FONT.mono,
    fontWeight: 600,
    fontSize: 19,
    letterSpacing: '0.14em',
    color: C.paper,
    whiteSpace: 'pre',
  };

  return (
    <AbsoluteFill
      style={{mixBlendMode: 'difference', opacity, pointerEvents: 'none'}}
    >
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Corner x={48} y={48} sx={1} sy={1} />
        <Corner x={1872} y={48} sx={-1} sy={1} />
        <Corner x={48} y={1032} sx={1} sy={-1} />
        <Corner x={1872} y={1032} sx={-1} sy={-1} />
        <path d={sparkPath(88, 88, 11, f * 0.05)} fill={C.paper} />
        {recOn ? <circle cx={1596} cy={88} r={7} fill={C.paper} /> : null}
        <rect x={80} y={1010} width={1760} height={2} fill={C.paper} opacity={0.25} />
        <rect x={80} y={1010} width={(1760 * f) / (DURATION - 1)} height={2} fill={C.paper} />
      </svg>
      <div style={{...text, left: 110, top: 76}}>CLAUDE — SHOWREEL 2026</div>
      <div style={{...text, right: 80, top: 76}}>{`REC  ${tc}`}</div>
      <div style={{...text, left: 80, bottom: 88}}>{label}</div>
      <div style={{...text, right: 80, bottom: 88}}>{`FRAME ${pad(f, 4)} / ${pad(DURATION, 4)}`}</div>
    </AbsoluteFill>
  );
};
