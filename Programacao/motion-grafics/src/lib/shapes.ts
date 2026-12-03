// Every shape is stored as a polar radius array sampled at the same angles,
// so any two shapes can be morphed by plain per-sample interpolation.
export type Polar = number[];
type Pt = [number, number];

const polarFromPolygon = (verts: Pt[], n: number): Polar => {
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + (k / n) * Math.PI * 2;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let best = Infinity;
    for (let i = 0; i < verts.length; i++) {
      const [x1, y1] = verts[i];
      const [x2, y2] = verts[(i + 1) % verts.length];
      const ex = x2 - x1;
      const ey = y2 - y1;
      const den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const t = (x1 * ey - y1 * ex) / den;
      const u = (x1 * dy - y1 * dx) / den;
      if (t > 0 && u >= -1e-9 && u <= 1 + 1e-9) best = Math.min(best, t);
    }
    out.push(best);
  }
  return out;
};

const regular = (sides: number, r = 1, rot = -Math.PI / 2): Pt[] =>
  Array.from({length: sides}, (_, i) => {
    const a = rot + (i / sides) * Math.PI * 2;
    return [Math.cos(a) * r, Math.sin(a) * r] as Pt;
  });

const star = (points: number, inner: number): Pt[] =>
  Array.from({length: points * 2}, (_, i) => {
    const a = -Math.PI / 2 + (i / (points * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 1 : inner;
    return [Math.cos(a) * r, Math.sin(a) * r] as Pt;
  });

const plus = (w: number): Pt[] => [
  [w, -1], [w, -w], [1, -w], [1, w], [w, w], [w, 1],
  [-w, 1], [-w, w], [-1, w], [-1, -w], [-w, -w], [-w, -1],
];

export type ShapeName = 'circle' | 'square' | 'triangle' | 'plus' | 'star' | 'hexagon' | 'spark';

export const makeShapes = (n: number): Record<ShapeName, Polar> => ({
  circle: Array.from({length: n}, () => 0.86),
  square: polarFromPolygon(regular(4, 1.08, -Math.PI / 4), n),
  triangle: polarFromPolygon(regular(3, 1.12), n),
  plus: polarFromPolygon(plus(0.34), n),
  star: polarFromPolygon(star(5, 0.46), n),
  hexagon: polarFromPolygon(regular(6, 1), n),
  spark: polarFromPolygon(star(4, 0.3), n),
});

export const morph = (a: Polar, b: Polar, t: number): Polar => a.map((r, i) => r + (b[i] - r) * t);

export const polarPath = (p: Polar, cx: number, cy: number, radius: number, rot = 0) => {
  const n = p.length;
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + (k / n) * Math.PI * 2 + rot;
    const x = cx + Math.cos(a) * p[k] * radius;
    const y = cy + Math.sin(a) * p[k] * radius;
    d += (k === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + 'Z';
};

/** Four-point sparkle: the signature mark used throughout the reel. */
export const sparkPath = (cx: number, cy: number, r: number, rot = 0, pinch = 0.16) => {
  let d = '';
  for (let i = 0; i < 4; i++) {
    const a = rot + (i / 4) * Math.PI * 2 - Math.PI / 2;
    const b = a + Math.PI / 2;
    const tipX = cx + Math.cos(a) * r;
    const tipY = cy + Math.sin(a) * r;
    const nextX = cx + Math.cos(b) * r;
    const nextY = cy + Math.sin(b) * r;
    const qx = cx + (Math.cos(a) + Math.cos(b)) * r * pinch;
    const qy = cy + (Math.sin(a) + Math.sin(b)) * r * pinch;
    if (i === 0) d += `M${tipX.toFixed(1)} ${tipY.toFixed(1)}`;
    d += `Q${qx.toFixed(1)} ${qy.toFixed(1)} ${nextX.toFixed(1)} ${nextY.toFixed(1)}`;
  }
  return d + 'Z';
};
