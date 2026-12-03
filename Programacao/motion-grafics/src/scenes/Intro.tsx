import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, ease, lerp, prog, scramble, spring} from '../lib/math';
import {C, FONT} from '../theme';

const DIGIT_H = 150;

/** One rolling odometer column; `pos` is continuous (9.5 = halfway between 9 and 0). */
const Digit: React.FC<{pos: number}> = ({pos}) => {
  const p = ((pos % 10) + 10) % 10;
  return (
    <div style={{height: DIGIT_H, overflow: 'hidden'}}>
      <div style={{transform: `translateY(${-p * DIGIT_H}px)`}}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => (
          <div key={i} style={{height: DIGIT_H, lineHeight: `${DIGIT_H}px`, textAlign: 'center', width: 118}}>
            {d}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Intro: React.FC<{t: number}> = ({t}) => {
  const cx = 960;
  const cy = 540;
  const half = 440;

  // Dot pops in, slides to the start of the track, then runs to 100%.
  const pop = spring(t - 1, 22, 0.38);
  const toStart = prog(t, 8, 20, ease.inOutCubic);
  const run = prog(t, 18, 46, ease.inOutCubic);
  const back = prog(t, 46, 54, ease.inBack);
  const headX = t < 46 ? lerp(lerp(cx, cx - half, toStart), cx + half, run) : lerp(cx + half, cx, back);
  const track = prog(t, 8, 20, ease.outExpo) * (1 - prog(t, 46, 54, ease.inQuart));
  const fillLeft = t < 46 ? cx - half : lerp(cx - half, cx, back);

  // Anticipation: squash before the drop on frame 60.
  const squash = prog(t, 53, 59, ease.outCubic);
  const r = 11 * pop * lerp(1, 1.5, prog(t, 46, 54));
  const sx = lerp(1, 1.7, squash);
  const sy = lerp(1, 0.45, squash);

  const value = run * 100;
  const counterIn = prog(t, 12, 22, ease.outExpo);
  const counterOut = prog(t, 46, 53, ease.inExpo);
  const caption = scramble('RENDERIZANDO TALENTO', prog(t, 6, 26), t, 3);
  const ripple = (start: number) => {
    const p = prog(t, start, start + 22, ease.outCubic);
    return p > 0 && p < 1 ? <circle cx={headX} cy={cy} r={12 + p * 140} fill="none" stroke={C.paper} strokeWidth={2 * (1 - p)} opacity={1 - p} /> : null;
  };

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: cy - 250,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 140,
          color: C.paper,
          clipPath: `inset(${counterOut * 100}% 0 ${(1 - counterIn) * 100}% 0)`,
          transform: `translateY(${(1 - counterIn) * 60 - counterOut * 60}px)`,
        }}
      >
        <Digit pos={Math.floor(value / 100) + Math.max(0, (value % 100) - 99)} />
        <Digit pos={Math.floor(value / 10) + Math.max(0, (value % 10) - 9)} />
        <Digit pos={value} />
        <div style={{fontSize: 60, color: C.coral, alignSelf: 'flex-start', marginTop: 18, marginLeft: 10}}>%</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <rect x={cx - half * track} y={cy - 1.5} width={2 * half * track} height={3} fill={C.paper} opacity={0.18} />
        <rect x={fillLeft} y={cy - 2.5} width={Math.max(0, headX - fillLeft)} height={5} rx={2.5} fill={C.coral} />
        {ripple(1)}
        {ripple(46)}
        <ellipse cx={headX} cy={cy} rx={r * sx} ry={r * sy} fill={C.coral} />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: cy + 44,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: FONT.mono,
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '0.4em',
          color: C.paper,
          opacity: clamp(1 - prog(t, 46, 52)),
        }}
      >
        {caption}
      </div>
    </AbsoluteFill>
  );
};
