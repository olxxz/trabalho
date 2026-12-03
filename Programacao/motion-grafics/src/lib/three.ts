export type V3 = [number, number, number];

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V3): V3 => scale(a, 1 / len(a));

export const rotY = (p: V3, a: number): V3 => {
  const c = Math.cos(a), s = Math.sin(a);
  return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
};
export const rotX = (p: V3, a: number): V3 => {
  const c = Math.cos(a), s = Math.sin(a);
  return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
};
export const rotZ = (p: V3, a: number): V3 => {
  const c = Math.cos(a), s = Math.sin(a);
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
};

export type Camera = {pos: V3; right: V3; up: V3; fwd: V3; focal: number; cx: number; cy: number};

export const orbitCamera = (yaw: number, pitch: number, dist: number, focal: number, cx: number, cy: number): Camera => {
  const pos: V3 = [dist * Math.sin(yaw) * Math.cos(pitch), dist * Math.sin(pitch), dist * Math.cos(yaw) * Math.cos(pitch)];
  const fwd = norm(scale(pos, -1));
  const right = norm(cross(fwd, [0, 1, 0]));
  const up = cross(right, fwd);
  return {pos, right, up, fwd, focal, cx, cy};
};

/** World → [screenX, screenY, depth]. Depth <= 0 means behind the camera. */
export const project = (cam: Camera, p: V3): [number, number, number] => {
  const d = sub(p, cam.pos);
  const z = dot(d, cam.fwd);
  const x = dot(d, cam.right);
  const y = dot(d, cam.up);
  return [cam.cx + (cam.focal * x) / z, cam.cy - (cam.focal * y) / z, z];
};

const PHI = (1 + Math.sqrt(5)) / 2;

/** Unit icosahedron: faces are the vertex triples whose pairwise distance equals the edge length. */
export const icosahedron = () => {
  const raw: V3[] = [];
  for (const a of [-1, 1]) {
    for (const b of [-PHI, PHI]) raw.push([0, a, b], [a, b, 0], [b, 0, a]);
  }
  const verts = raw.map(norm);
  let edge = Infinity;
  for (let j = 1; j < 12; j++) edge = Math.min(edge, len(sub(verts[0], verts[j])));
  const near = (i: number, j: number) => Math.abs(len(sub(verts[i], verts[j])) - edge) < 1e-6;
  const faces: [number, number, number][] = [];
  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      for (let k = j + 1; k < 12; k++) {
        if (!(near(i, j) && near(j, k) && near(i, k))) continue;
        const n = cross(sub(verts[j], verts[i]), sub(verts[k], verts[i]));
        const c = add(add(verts[i], verts[j]), verts[k]);
        faces.push(dot(n, c) > 0 ? [i, j, k] : [i, k, j]);
      }
    }
  }
  const edges: [number, number][] = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (near(i, j)) edges.push([i, j]);
  return {verts, faces, edges};
};
