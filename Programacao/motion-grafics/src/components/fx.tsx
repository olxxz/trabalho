import React, {CSSProperties, useId, useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

const useSvgId = (prefix: string) => prefix + useId().replace(/[^a-zA-Z0-9]/g, '');

/** Chromatic aberration: red and blue channels pushed apart horizontally. */
export const RGBSplit: React.FC<{amount: number; children: React.ReactNode; style?: CSSProperties}> = ({
  amount,
  children,
  style,
}) => {
  const id = useSvgId('rgb');
  if (amount < 0.3) return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
  const m = (r: number, g: number, b: number) => `${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`;
  return (
    <AbsoluteFill style={style}>
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values={m(1, 0, 0)} result="r" />
          <feOffset in="r" dx={-amount} dy={0} result="r2" />
          <feColorMatrix in="SourceGraphic" type="matrix" values={m(0, 1, 0)} result="g" />
          <feColorMatrix in="SourceGraphic" type="matrix" values={m(0, 0, 1)} result="b" />
          <feOffset in="b" dx={amount} dy={0} result="b2" />
          <feBlend in="r2" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="b2" mode="screen" />
        </filter>
      </svg>
      <AbsoluteFill style={{filter: `url(#${id})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Outline of the union of everything the element paints. Unlike CSS text-stroke it never
 * shows the overlapping inner contours that variable fonts carry. Apply with filter: url(#id).
 */
export const OutlineFilter: React.FC<{id: string; width: number; color: string}> = ({id, width, color}) => (
  <svg width="0" height="0" style={{position: 'absolute'}}>
    <filter id={id} x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={width} result="grown" />
      <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
      <feFlood floodColor={color} />
      <feComposite in2="ring" operator="in" />
    </filter>
  </svg>
);

/** Directional (motion) blur, for whip pans and fast moves. */
export const MotionBlur: React.FC<{x?: number; y?: number; children: React.ReactNode; style?: CSSProperties}> = ({
  x = 0,
  y = 0,
  children,
  style,
}) => {
  const id = useSvgId('mb');
  if (Math.abs(x) + Math.abs(y) < 0.4) return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill style={style}>
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={`${Math.abs(x)} ${Math.abs(y)}`} />
        </filter>
      </svg>
      <AbsoluteFill style={{filter: `url(#${id})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Per-frame film grain, drawn at half resolution and upscaled for a 2px grain. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = ctx.createImageData(canvas.width, canvas.height);
    const d = img.data;
    let s = (Math.imul(frame + 1, 2654435761) | 0) || 1;
    for (let i = 0; i < d.length; i += 4) {
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      const v = (s >>> 24) & 255;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, [frame]);
  return (
    <canvas
      ref={ref}
      width={960}
      height={540}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}
    />
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.45}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

export const Scanlines: React.FC<{opacity?: number}> = ({opacity = 0.12}) => {
  const id = useSvgId('scan');
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity, pointerEvents: 'none'}}>
      <defs>
        <pattern id={id} width={4} height={4} patternUnits="userSpaceOnUse">
          <rect width={4} height={1.5} fill="#000" />
        </pattern>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id})`} />
    </svg>
  );
};

/**
 * Splits text into individually animatable letters, optionally each inside a clipping mask.
 * `spacing` (em) replaces CSS letter-spacing so tight tracking never clips glyphs inside their masks.
 */
export const Letters: React.FC<{
  text: string;
  mask?: boolean;
  spacing?: number;
  style?: CSSProperties;
  letter: (i: number, n: number) => CSSProperties;
}> = ({text, mask, spacing = 0, style, letter}) => {
  const chars = [...text];
  return (
    <div style={{display: 'flex', whiteSpace: 'pre', ...style}}>
      {chars.map((ch, i) => {
        const inner = (
          <span style={{display: 'inline-block', ...letter(i, chars.length)}}>{ch === ' ' ? ' ' : ch}</span>
        );
        return mask ? (
          <span
            key={i}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              padding: '0.1em 0.12em',
              margin: `-0.1em ${spacing - 0.12}em -0.1em -0.12em`,
            }}
          >
            {inner}
          </span>
        ) : (
          <React.Fragment key={i}>{inner}</React.Fragment>
        );
      })}
    </div>
  );
};
