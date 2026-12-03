import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {OutlineFilter, RGBSplit} from '../components/fx';
import {clamp, ease, hit, lerp, prog, rand, spring} from '../lib/math';
import {add, Camera, dot, icosahedron, norm, orbitCamera, project, rotX, rotY, rotZ, scale, sub, V3} from '../lib/three';
import {C, FONT} from '../theme';

const ICO = icosahedron();
const LIGHT = norm([-0.5, 0.85, 0.6]);

const STARS: V3[] = Array.from({length: 320}, (_, i) => {
  const u = rand(i * 3 + 1) * 2 - 1;
  const a = rand(i * 3 + 2) * Math.PI * 2;
  const r = 14 + rand(i * 3 + 3) * 18;
  const s = Math.sqrt(1 - u * u);
  return [Math.cos(a) * s * r, u * r, Math.sin(a) * s * r];
});

const RINGS = [
  {r: 2.55, tx: 1.15, tz: 0.35, n: 64, color: C.lime, speed: 0.035},
  {r: 3.0, tx: 1.4, tz: -0.55, n: 84, color: C.paper, speed: -0.026},
  {r: 3.45, tx: 0.75, tz: 0.95, n: 104, color: '#6E78FF', speed: 0.018},
];

const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp(t))).join(',')})`;
};
const shadeCoral = (s: number) => (s < 0.68 ? mix('#3D0D04', C.coral, s / 0.68) : mix(C.coral, '#FFE0D2', (s - 0.68) / 0.32));

const pulse = (e: number) => (e < 0 ? 0 : (1 - Math.exp(-e / 2)) * Math.exp(-e / 9));

const camAt = (t: number): Camera =>
  orbitCamera(0.25 + t * 0.012, 0.3 + 0.07 * Math.sin(t * 0.045), lerp(8.4, 7.4, prog(t, 0, 120, ease.inOutCubic)), 1150, 960, 540);

type Drawable = {z: number; draw: (ctx: CanvasRenderingContext2D) => void};

const drawScene = (ctx: CanvasRenderingContext2D, t: number) => {
  ctx.clearRect(0, 0, 1920, 1080);
  const cam = camAt(t);

  // Stars
  for (let i = 0; i < STARS.length; i++) {
    const [x, y, z] = project(cam, STARS[i]);
    if (z <= 0.2) continue;
    ctx.fillStyle = `rgba(242,238,230,${0.25 + 0.35 * rand(i + 99)})`;
    const s = rand(i + 7) < 0.1 ? 3 : 2;
    ctx.fillRect(x, y, s, s);
  }

  // Floor grid, faded radially and toward the horizon
  const floorY = -2.7;
  const scroll = (t * 0.045) % 1;
  const seg = (a: V3, b: V3, steps: number) => {
    for (let s = 0; s < steps; s++) {
      const p0 = add(a, scale(sub(b, a), s / steps));
      const p1 = add(a, scale(sub(b, a), (s + 1) / steps));
      const mid = scale(add(p0, p1), 0.5);
      const fade = clamp(1 - Math.hypot(mid[0], mid[2]) / 13);
      if (fade <= 0) continue;
      const A = project(cam, p0);
      const B = project(cam, p1);
      if (A[2] < 0.3 || B[2] < 0.3) continue;
      ctx.strokeStyle = `rgba(80,92,255,${0.75 * fade * fade})`;
      ctx.beginPath();
      ctx.moveTo(A[0], A[1]);
      ctx.lineTo(B[0], B[1]);
      ctx.stroke();
    }
  };
  ctx.lineWidth = 1.6;
  for (let i = -13; i <= 13; i++) seg([i, floorY, -13], [i, floorY, 13], 16);
  for (let j = -13; j <= 13; j++) seg([-13, floorY, j + scroll], [13, floorY, j + scroll], 16);

  // Object transform
  const ry = t * 0.028 + 1.2 * spring(t - 60, 12, 0.5) + 0.8 * spring(t - 90, 12, 0.5);
  const rx = 0.35 + 0.4 * spring(t - 30, 10, 0.5);
  const collapse = prog(t, 104, 120, ease.inBack);
  const size = 1.7 * spring(t + 8, 16, 0.5) * (1 + 0.08 * hit(t, 30, 6) + 0.08 * hit(t, 90, 6)) * (1 - 0.85 * collapse);
  const explode = 1.25 * pulse(t - 30) + 0.5 * pulse(t - 90);
  const wire = t >= 60 && t < 90;
  const jitter = prog(t, 96, 116) * 0.08;
  const xf = (v: V3) => rotX(rotY(scale(v, size), ry), rx);

  const items: Drawable[] = [];
  ICO.faces.forEach(([a, b, c], fi) => {
    const va = xf(ICO.verts[a]);
    const vb = xf(ICO.verts[b]);
    const vc = xf(ICO.verts[c]);
    const centroid = scale(add(add(va, vb), vc), 1 / 3);
    const n = norm(centroid);
    const j: V3 = [(rand(fi * 5 + Math.floor(t)) - 0.5) * jitter, (rand(fi * 7 + Math.floor(t)) - 0.5) * jitter, 0];
    const off = add(scale(n, explode * size), j);
    const pts = [va, vb, vc].map((v) => project(cam, add(v, off)));
    const depth = project(cam, add(centroid, off))[2];
    const facing = dot(n, norm(sub(cam.pos, centroid)));
    const light = Math.max(0, dot(n, LIGHT));
    items.push({
      z: depth,
      draw: (g) => {
        g.beginPath();
        g.moveTo(pts[0][0], pts[0][1]);
        g.lineTo(pts[1][0], pts[1][1]);
        g.lineTo(pts[2][0], pts[2][1]);
        g.closePath();
        if (wire) {
          g.strokeStyle = facing > 0 ? C.lime : 'rgba(210,255,58,0.25)';
          g.lineWidth = facing > 0 ? 3 : 1.5;
          g.stroke();
          return;
        }
        g.fillStyle = shadeCoral(facing > 0 ? 0.3 + 0.7 * light : 0.12 + 0.2 * light);
        g.fill();
        g.strokeStyle = 'rgba(255,224,210,0.55)';
        g.lineWidth = 2;
        g.stroke();
      },
    });
  });

  if (wire) {
    ICO.verts.forEach((v) => {
      const p = project(cam, xf(v));
      items.push({
        z: p[2] - 0.01,
        draw: (g) => {
          g.fillStyle = C.paper;
          g.beginPath();
          g.arc(p[0], p[1], 7, 0, Math.PI * 2);
          g.fill();
        },
      });
    });
  }

  RINGS.forEach((ring, ri) => {
    const grow = spring(t - 4 - ri * 4, 12, 0.6) * (1 - collapse);
    const spinKick = 1.5 * spring(t - 60, 10, 0.6);
    for (let k = 0; k < ring.n; k++) {
      const a = (k / ring.n) * Math.PI * 2 + t * ring.speed + spinKick * Math.sign(ring.speed);
      let p: V3 = [Math.cos(a) * ring.r * grow, 0, Math.sin(a) * ring.r * grow];
      p = rotZ(rotX(p, ring.tx), ring.tz);
      const sp = project(cam, p);
      if (sp[2] < 0.3) continue;
      const r = (1150 * 0.034) / sp[2];
      items.push({
        z: sp[2],
        draw: (g) => {
          g.fillStyle = ring.color;
          g.beginPath();
          g.arc(sp[0], sp[1], r, 0, Math.PI * 2);
          g.fill();
        },
      });
    }
  });

  items.sort((a, b) => b.z - a.z);
  items.forEach((d) => d.draw(ctx));

  // Callout that tracks a live vertex
  const show = prog(t, 10, 20, ease.outCubic) * (1 - prog(t, 100, 108));
  if (show > 0) {
    const v = project(cam, xf(ICO.verts[4]));
    const lx = 1380;
    const ly = 250;
    ctx.globalAlpha = show;
    ctx.strokeStyle = C.paper;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(v[0], v[1]);
    ctx.lineTo(lx - 30, ly + 34);
    ctx.lineTo(lx + 330 * show, ly + 34);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(v[0], v[1], 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = C.paper;
    ctx.font = `600 22px 'JetBrains Mono'`;
    ctx.fillText('ICOSAEDRO / 20 FACES', lx, ly + 18);
    ctx.font = `400 19px 'JetBrains Mono'`;
    ctx.fillStyle = C.lime;
    ctx.fillText(`RX ${rx.toFixed(3)}  RY ${(ry % (Math.PI * 2)).toFixed(3)}`, lx, ly + 66);
    ctx.globalAlpha = 1;
  }
};

export const ThreeD: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (ctx) drawScene(ctx, t);
  }, [t]);
  const yaw = 0.25 + t * 0.012;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 60%, #1A1B3A 0%, ${C.ink} 65%)`}}>
      <OutlineFilter id="bg3d-outline" width={2} color={C.paper} />
      <RGBSplit amount={14 * (hit(t, 0, 3) + hit(t, 30, 3) + hit(t, 60, 3) + hit(t, 90, 3))}>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              fontFamily: FONT.display,
              fontWeight: 900,
              fontSize: 1050,
              lineHeight: 1,
              color: C.paper,
              filter: 'url(#bg3d-outline)',
              opacity: 0.1,
              transform: `translateX(${-(yaw - 0.25) * 420}px)`,
              letterSpacing: '-0.04em',
            }}
          >
            3D
          </div>
        </AbsoluteFill>
        <canvas ref={ref} width={1920} height={1080} style={{position: 'absolute', inset: 0}} />
      </RGBSplit>
    </AbsoluteFill>
  );
};
