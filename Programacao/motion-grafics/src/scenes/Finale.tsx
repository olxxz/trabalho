import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Letters, RGBSplit} from '../components/fx';
import {ease, hit, lerp, prog, rand2, scramble, spring} from '../lib/math';
import {makeShapes, morph, polarPath, sparkPath} from '../lib/shapes';
import {icosahedron, rotX, rotY, scale} from '../lib/three';
import {C, FONT} from '../theme';
import {Subtitle} from './Title';

const ICO = icosahedron();
const SH = makeShapes(64);
const ORN_SEQ = [SH.spark, SH.circle, SH.square, SH.triangle, SH.spark];

/** Collapse factor for the outro: 1 = in place, 0 = sucked into the centre dot. */
const gather = (t: number, delay: number) => 1 - prog(t, 96 + delay, 108 + delay, ease.inBack);

const Ornament: React.FC<{x: number; y: number; t: number; k: number; children: (t: number) => React.ReactNode}> = ({
  x,
  y,
  t,
  k,
  children,
}) => {
  const s = spring(t - 16 - k * 3, 16, 0.45) * gather(t, k * 0.6);
  const bob = Math.sin(t * 0.07 + k * 1.7) * 10;
  const gx = lerp(960, x, gather(t, k * 0.6));
  const gy = lerp(540, y, gather(t, k * 0.6));
  return (
    <g transform={`translate(${gx} ${gy + bob}) scale(${Math.max(0, s)})`}>{children(t)}</g>
  );
};

export const Finale: React.FC<{t: number}> = ({t}) => {
  const burst = prog(t, 0, 34, ease.outExpo);
  const flash = t < 5 ? 1 - t / 5 : 0;
  const shake = 30 * hit(t, 0, 5);
  const sx = (rand2(t, 5) - 0.5) * shake;
  const sy = (rand2(t, 9) - 0.5) * shake;

  const spark = spring(t - 2, 14, 0.42) * gather(t, 5);
  const nameGather = gather(t, 3);
  const subGather = gather(t, 1.5);
  const lineGather = gather(t, 0);
  const dotIn = prog(t, 102, 108, ease.outBack);
  const dotOut = prog(t, 112, 118, ease.inBack);
  const dotR = 11 * dotIn * (1 + 0.4 * hit(t, 110, 3)) * (1 - dotOut);

  const cta = scramble('SHOWREEL 2026   /   DISPONÍVEL PARA NOVOS PROJETOS', prog(t, 30, 52), t, 8, 8);

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <RGBSplit amount={26 * hit(t, 0, 4)}>
        <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {burst < 1
              ? Array.from({length: 40}, (_, i) => {
                  const a = (i / 40) * Math.PI * 2 + t * 0.01;
                  const r0 = 120 + 1000 * burst;
                  const r1 = r0 + 520 * (1 - burst) * (0.4 + rand2(i, 3));
                  return (
                    <line
                      key={i}
                      x1={960 + Math.cos(a) * r0}
                      y1={540 + Math.sin(a) * r0}
                      x2={960 + Math.cos(a) * r1}
                      y2={540 + Math.sin(a) * r1}
                      stroke={i % 3 === 0 ? C.lime : C.coral}
                      strokeWidth={26 * (1 - burst)}
                      strokeLinecap="round"
                    />
                  );
                })
              : null}
            {[0, 5].map((d) => {
              const p = prog(t, d, d + 26, ease.outExpo);
              return p > 0 && p < 1 ? (
                <circle key={d} cx={960} cy={540} r={60 + 1100 * p} fill="none" stroke={C.paper} strokeWidth={10 * (1 - p)} opacity={1 - p} />
              ) : null;
            })}

            <Ornament x={330} y={330} t={t} k={0}>
              {(tt) => {
                const seg = Math.min(3, Math.floor(Math.max(0, tt - 20) / 22));
                const k = Math.min(1, spring(tt - 20 - seg * 22, 18, 0.5));
                return <path d={polarPath(morph(ORN_SEQ[seg], ORN_SEQ[seg + 1], k), 0, 0, 62, tt * 0.03)} fill="none" stroke={C.lime} strokeWidth={5} strokeLinejoin="round" />;
              }}
            </Ornament>
            <Ornament x={1590} y={330} t={t} k={1}>
              {(tt) =>
                ICO.edges.map(([a, b], i) => {
                  const p = (v: [number, number, number]) => rotX(rotY(scale(v, 64), tt * 0.04), 0.5);
                  const A = p(ICO.verts[a]);
                  const B = p(ICO.verts[b]);
                  return <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.coral} strokeWidth={3} strokeLinecap="round" />;
                })
              }
            </Ornament>
            <Ornament x={330} y={790} t={t} k={2}>
              {(tt) =>
                Array.from({length: 24}, (_, i) => {
                  const a = (i / 24) * Math.PI * 2 + tt * 0.03;
                  const r = 56 + 12 * Math.sin(tt * 0.15 + i * 0.8);
                  return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={4.5} fill={C.paper} />;
                })
              }
            </Ornament>
            <Ornament x={1590} y={790} t={t} k={3}>
              {(tt) => (
                <g filter="url(#goo-finale)">
                  {[0, 1, 2].map((i) => {
                    const a = tt * 0.08 + (i * Math.PI * 2) / 3;
                    return <circle key={i} cx={Math.cos(a) * 34} cy={Math.sin(a) * 34} r={34} fill={C.blue} />;
                  })}
                  <circle cx={0} cy={0} r={30} fill={C.blue} />
                </g>
              )}
            </Ornament>
            <defs>
              <filter id="goo-finale" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b" />
                <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -12" />
              </filter>
            </defs>

            <path d={sparkPath(960, lerp(540, 250, gather(t, 5)), 64 * Math.max(0, spark), (1 - spark) * Math.PI + t * 0.02)} fill={C.coral} />
            {dotR > 0 ? <circle cx={960} cy={540} r={dotR} fill={C.coral} /> : null}
          </svg>

          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              transform: `translateY(${(1 - nameGather) * 180}px) scale(${Math.max(0, nameGather)})`,
            }}
          >
            <Letters
              text="CLAUDE"
              mask
              spacing={-0.02}
              style={{fontFamily: FONT.display, fontWeight: 900, fontSize: 230, lineHeight: 1, color: C.paper}}
              letter={(i) => {
                const s = spring(t - 3 - i * 1.6, 20, 0.5);
                return {transform: `translateY(${(1 - s) * 112}%)`};
              }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              top: 628,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              transform: `translateY(${(1 - subGather) * -90}px) scale(${Math.max(0, subGather)})`,
            }}
          >
            <Subtitle t={t + 14} color={C.paper} />
          </div>
          <div
            style={{
              position: 'absolute',
              top: 770,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontFamily: FONT.serif,
              fontStyle: 'italic',
              fontSize: 50,
              color: C.paper,
              opacity: 0.8 * prog(t, 26, 38) * lineGather,
              transform: `translateY(${(1 - prog(t, 26, 40, ease.outCubic)) * 30 - (1 - lineGather) * 230}px) scale(${Math.max(0, lineGather)})`,
            }}
          >
            cada frame, escrito em código.
          </div>
          <div
            style={{
              position: 'absolute',
              top: 880,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontFamily: FONT.mono,
              fontWeight: 600,
              fontSize: 22,
              letterSpacing: '0.3em',
              color: C.lime,
              whiteSpace: 'pre',
              opacity: lineGather,
              transform: `translateY(${-(1 - lineGather) * 340}px) scale(${Math.max(0, lineGather)})`,
            }}
          >
            {cta}
          </div>
        </AbsoluteFill>
      </RGBSplit>
      {flash > 0 ? <AbsoluteFill style={{background: C.paper, opacity: flash}} /> : null}
    </AbsoluteFill>
  );
};
