import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Letters, MotionBlur, OutlineFilter, RGBSplit} from '../components/fx';
import {ease, hit, lerp, prog, rand2, spring} from '../lib/math';
import {C, FONT} from '../theme';

export const Subtitle: React.FC<{t: number; color: string}> = ({t, color}) => {
  const p = prog(t, 28, 46, ease.outExpo);
  const line = prog(t, 30, 48, ease.inOutCubic);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 34,
        color,
        clipPath: `inset(-20% ${100 - p * 100}% -20% 0)`,
        transform: `translateX(${(1 - p) * -40}px)`,
      }}
    >
      <span style={{fontFamily: FONT.grotesk, fontWeight: 700, fontSize: 50, letterSpacing: '0.32em'}}>MOTION</span>
      <svg width={170} height={10}>
        <rect x={0} y={4} width={170 * line} height={3} fill={color} />
      </svg>
      <span style={{fontFamily: FONT.serif, fontStyle: 'italic', fontSize: 104, lineHeight: 1, marginTop: -14}}>designer</span>
    </div>
  );
};

const PhaseSlam: React.FC<{t: number}> = ({t}) => {
  const iris = lerp(16, 1250, prog(t, 0, 16, ease.outExpo));
  const shakeAmt = 34 * hit(t, 0, 5) + 12 * hit(t, 30, 4);
  const sx = (rand2(t, 11) - 0.5) * shakeAmt;
  const sy = (rand2(t, 23) - 0.5) * shakeAmt;
  const beat = hit(t, 30, 5);
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <AbsoluteFill style={{background: C.coral, clipPath: `circle(${iris}px at 960px 540px)`}}>
        <RGBSplit amount={28 * hit(t, 0, 3) + 10 * hit(t, 30, 3)}>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              gap: 10,
              transform: `translate(${sx}px, ${sy}px) scale(${1 + 0.05 * hit(t, 0, 8)})`,
            }}
          >
            <Letters
              text="CLAUDE"
              mask
              spacing={-0.02}
              style={{
                fontFamily: FONT.display,
                fontWeight: 900,
                fontSize: 290,
                lineHeight: 1,
                color: C.ink,
                transform: `scaleY(${1 - 0.07 * beat}) scaleX(${1 + 0.03 * beat})`,
              }}
              letter={(i) => {
                const s = spring(t - 1 - i * 2, 20, 0.5);
                return {
                  transform: `translateY(${(1 - s) * 112}%) rotate(${(1 - s) * (i % 2 ? 14 : -14)}deg)`,
                };
              }}
            />
            <Subtitle t={t} color={C.ink} />
          </AbsoluteFill>
        </RGBSplit>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ROWS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const MARQUEE = 'MOTION DESIGN — MOTION DESIGN — MOTION DESIGN — ';

const PhaseStack: React.FC<{t: number}> = ({t}) => {
  const marquee = t >= 90;
  const tilt = prog(t, 90, 102, ease.outExpo);
  const drift = (t - 60) * 1.6;
  return (
    <AbsoluteFill style={{background: C.ink, overflow: 'hidden'}}>
      <OutlineFilter id="stack-outline" width={1.6} color={C.coral} />
      <RGBSplit amount={16 * hit(t, 60, 3) + 16 * hit(t, 90, 3)}>
        <AbsoluteFill
          style={{
            transform: `rotate(${-8 * tilt}deg) scale(${1 + 0.12 * tilt + 0.04 * hit(t, 60, 6)})`,
          }}
        >
          {ROWS.map((k) => {
            const a = Math.abs(k);
            const dir = k % 2 === 0 ? -1 : 1;
            const enter = prog(t, 60 + a * 2, 76 + a * 2, ease.outExpo);
            const center = k === 0;
            const m = t - 90;
            const slide = marquee && !center ? dir * (m * 14 + m * m * 0.35) : 0;
            const x = dir * 1500 * (1 - enter) + slide;
            const y = 540 + k * 232 - 128 - drift * (center ? 0 : 1);
            const outline = !center;
            return (
              <div
                key={k}
                style={{
                  position: 'absolute',
                  top: y,
                  left: marquee && !center ? -1200 : 0,
                  width: marquee && !center ? 'auto' : 1920,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  fontFamily: FONT.display,
                  fontWeight: 900,
                  fontSize: marquee && !center ? 150 : 250,
                  lineHeight: '256px',
                  color: C.coral,
                  opacity: center ? 1 : Math.max(0.15, 1 - a * 0.2),
                  transform: `translateX(${x}px) scale(${center ? 1 + 0.25 * (1 - spring(t - 60, 18, 0.45)) : 1})`,
                }}
              >
                <div style={{filter: outline ? 'url(#stack-outline)' : undefined}}>
                  {marquee && !center ? MARQUEE : 'CLAUDE'}
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      </RGBSplit>
    </AbsoluteFill>
  );
};

export const Title: React.FC<{t: number}> = ({t}) => {
  const whip = (f: number) => -1350 * prog(f, 106, 122, ease.inExpo);
  const y = whip(t);
  const vy = Math.abs(y - whip(t - 1));
  const flash = t < 4 ? 0.9 * (1 - t / 4) : 0;
  return (
    <AbsoluteFill style={{transform: `translateY(${y}px)`}}>
      <MotionBlur y={Math.min(90, vy * 0.45)}>{t < 60 ? <PhaseSlam t={t} /> : <PhaseStack t={t} />}</MotionBlur>
      {flash > 0 ? <AbsoluteFill style={{background: C.paper, opacity: flash}} /> : null}
    </AbsoluteFill>
  );
};
