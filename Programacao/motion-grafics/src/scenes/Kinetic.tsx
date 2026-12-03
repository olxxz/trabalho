import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Letters, MotionBlur, RGBSplit} from '../components/fx';
import {clamp, ease, hit, lerp, prog, spring} from '../lib/math';
import {C, FONT} from '../theme';

const Caption: React.FC<{children: React.ReactNode; color: string; t: number; x?: number; y?: number}> = ({
  children,
  color,
  t,
  x = 160,
  y = 250,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      fontFamily: FONT.mono,
      fontWeight: 600,
      fontSize: 22,
      letterSpacing: '0.18em',
      color,
      opacity: prog(t, 2, 8),
      clipPath: `inset(0 ${100 - prog(t, 1, 10, ease.outCubic) * 100}% 0 0)`,
    }}
  >
    {children}
  </div>
);

const WordEu: React.FC<{t: number}> = ({t}) => {
  const punch = 1 + 0.14 * hit(t, 0, 5) + 0.05 * hit(t, 15, 4);
  return (
    <AbsoluteFill style={{background: C.lime, justifyContent: 'center', alignItems: 'center'}}>
      <Caption t={t} color={C.ink}>
        {'EU — PRONOME, 1ª PESSOA'}
      </Caption>
      <div
        style={{
          fontFamily: FONT.display,
          fontWeight: 900,
          fontSize: 600,
          lineHeight: 1,
          color: C.ink,
          letterSpacing: '-0.04em',
          transform: `scale(${punch}) rotate(${-4 + 4 * hit(t, 0, 10)}deg)`,
        }}
      >
        EU
      </div>
    </AbsoluteFill>
  );
};

const WordPenso: React.FC<{t: number}> = ({t}) => {
  const wipe = prog(t, -3, 2, ease.outExpo);
  return (
    <AbsoluteFill style={{background: C.blue, clipPath: `inset(0 0 0 ${(1 - wipe) * 100}%)`}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 900}}>
        <Caption t={t} color={C.paper}>
          {'PENSO — V. 1ª PESSOA, PRESENTE'}
        </Caption>
        <Letters
          text="PENSO"
          style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 330, lineHeight: 1, color: C.paper}}
          letter={(i) => {
            const s = spring(t - i * 2, 20, 0.42);
            const wave = Math.sin((t - 15) * 0.5 - i * 0.9) * 24 * prog(t, 12, 18) * (1 - prog(t, 22, 30));
            return {
              transform: `translateY(${wave}px) rotateX(${(1 - s) * -110}deg)`,
              transformOrigin: '50% 100%',
              opacity: clamp(s * 3),
            };
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const WordEm: React.FC<{t: number}> = ({t}) => {
  const iris = lerp(0, 1300, prog(t, -3, 3, ease.outExpo));
  const s = spring(t, 16, 0.4);
  const ring = prog(t, 6, 24, ease.inOutCubic);
  return (
    <AbsoluteFill style={{background: C.paper, clipPath: `circle(${iris}px at 960px 540px)`}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <ellipse
            cx={960}
            cy={560}
            rx={430}
            ry={300}
            fill="none"
            stroke={C.ink}
            strokeWidth={5}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - ring}
            transform="rotate(-12 960 560)"
          />
        </svg>
        <div
          style={{
            fontFamily: FONT.serif,
            fontStyle: 'italic',
            fontSize: 720,
            lineHeight: 1,
            color: C.coral,
            marginTop: -60,
            transform: `scale(${lerp(0.2, 1, s)}) rotate(${(1 - s) * -24}deg)`,
          }}
        >
          em
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const KEY = 'KEYFRAMES';
const TRACK_L = 240;
const TRACK_R = 1680;
const keyX = (i: number) => TRACK_L + ((i + 0.5) / KEY.length) * (TRACK_R - TRACK_L);
const playheadAt = (t: number) => lerp(TRACK_L - 20, TRACK_R + 20, prog(t, 1, 22, ease.inOutCubic));

/** Frame (relative to the word start) at which the playhead crosses keyframe i. Shared with the soundtrack. */
export const keyframeHits = () =>
  KEY.split('').map((_, i) => {
    let f = 0;
    while (playheadAt(f) < keyX(i) && f < 40) f += 0.25;
    return f;
  });
const HITS = keyframeHits();

const WordKeyframes: React.FC<{t: number}> = ({t}) => {
  const ph = playheadAt(t);
  const trackY = 760;
  const out = prog(t, 22, 30, ease.inCubic);
  const curve = prog(t, 0, 20, ease.outCubic);
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 1 - out}}>
        <path
          d={`M${TRACK_L} 690 C ${TRACK_L + 700} 690, ${TRACK_R - 700} 250, ${TRACK_R} 250`}
          fill="none"
          stroke={C.lime}
          strokeOpacity={0.35}
          strokeWidth={3}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - curve}
        />
        <line x1={TRACK_L} y1={690} x2={TRACK_L + 700} y2={690} stroke={C.lime} strokeOpacity={0.35 * curve} strokeWidth={2} />
        <line x1={TRACK_R} y1={250} x2={TRACK_R - 700} y2={250} stroke={C.lime} strokeOpacity={0.35 * curve} strokeWidth={2} />
        <circle cx={TRACK_L + 700} cy={690} r={9} fill={C.lime} opacity={curve} />
        <circle cx={TRACK_R - 700} cy={250} r={9} fill={C.lime} opacity={curve} />
        <line x1={TRACK_L} y1={trackY} x2={TRACK_R} y2={trackY} stroke={C.paper} strokeOpacity={0.3} strokeWidth={2} />
        {Array.from({length: 37}, (_, i) => (
          <line
            key={i}
            x1={TRACK_L + i * 40}
            x2={TRACK_L + i * 40}
            y1={trackY + 14}
            y2={trackY + (i % 4 === 0 ? 34 : 24)}
            stroke={C.paper}
            strokeOpacity={0.3}
            strokeWidth={2}
          />
        ))}
        {KEY.split('').map((_, i) => {
          const s = spring(t - 1 - i * 1.2, 26, 0.45);
          const passed = ph >= keyX(i);
          return (
            <g key={i} transform={`translate(${keyX(i)} ${trackY}) rotate(45) scale(${Math.max(0, s)})`}>
              <rect x={-13} y={-13} width={26} height={26} fill={passed ? C.coral : C.ink} stroke={C.coral} strokeWidth={3} />
            </g>
          );
        })}
        <line x1={ph} x2={ph} y1={trackY - 90} y2={trackY + 60} stroke={C.lime} strokeWidth={3} />
        <path d={`M${ph - 14} ${trackY - 104}h28v14l-14 14l-14 -14z`} fill={C.lime} />
      </svg>
      {KEY.split('').map((ch, i) => {
        const hitAt = HITS[i];
        const s = spring(t - hitAt, 24, 0.4);
        const fall = prog(t, 22 + i * 0.6, 29 + i * 0.6, ease.inBack);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: keyX(i) - 100,
              width: 200,
              top: 400,
              textAlign: 'center',
              fontFamily: FONT.display,
              fontWeight: 800,
              fontSize: 128,
              lineHeight: 1,
              color: C.paper,
              transform: `translateY(${(1 - s) * 60 + fall * 500}px) scale(${s})`,
              opacity: t >= hitAt ? 1 : 0,
            }}
          >
            {ch}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Kinetic: React.FC<{t: number}> = ({t}) => {
  const enter = (f: number) => 1350 * (1 - prog(f, -10, 8, ease.outExpo));
  const y = enter(t);
  const vy = Math.abs(y - enter(t - 1));
  let word: React.ReactNode;
  if (t < 27) word = <WordEu t={t} />;
  else if (t < 57) word = (
    <>
      {t < 30 ? <WordEu t={t} /> : null}
      <WordPenso t={t - 30} />
    </>
  );
  else if (t < 90) word = (
    <>
      {t < 60 ? <WordPenso t={t - 30} /> : null}
      <WordEm t={t - 60} />
    </>
  );
  else word = <WordKeyframes t={t - 90} />;
  const glitch = 14 * (hit(t, 30, 3) + hit(t, 60, 3) + hit(t, 90, 3));
  return (
    <AbsoluteFill style={{transform: `translateY(${y}px)`}}>
      <MotionBlur y={Math.min(90, vy * 0.45)}>
        <RGBSplit amount={glitch}>{word}</RGBSplit>
      </MotionBlur>
    </AbsoluteFill>
  );
};
