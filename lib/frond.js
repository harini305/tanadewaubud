// A frond that grows across the frame. Returns a clip-path string for growth t (0 to 1).
export const FRONDS = [
  { from: [-0.08, 1.05], ctrl: [0.42, 0.74], to: [1.1, -0.1], pairs: 9 },
  { from: [1.08, -0.08], ctrl: [0.66, 0.5], to: [-0.1, 0.92], pairs: 13 },
  { from: [0.3, 1.12], ctrl: [0.4, 0.4], to: [0.86, -0.14], pairs: 11 },
];
const clamp = (v) => Math.max(0, Math.min(1, v));
const out = (v) => 1 - Math.pow(1 - v, 3);

export function frondPath(shape, t, w, h) {
  const pt = (u) => {
    const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
    return [(a * shape.from[0] + b * shape.ctrl[0] + c * shape.to[0]) * w, (a * shape.from[1] + b * shape.ctrl[1] + c * shape.to[1]) * h];
  };
  const diag = Math.hypot(w, h), n = shape.pairs, gap = (diag * 1.2) / n;
  let d = '';
  const add = (p) => {
    let area = 0;
    for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; area += a[0] * b[1] - b[0] * a[1]; }
    if (area < 0) p.reverse(); // one winding for every leaflet, so overlaps never cut holes
    d += 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';
  };
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), k = clamp((t - u * 0.4) / 0.6);
    if (k <= 0) continue;
    const [x, y] = pt(u), [x2, y2] = pt(Math.min(1.02, u + 0.02)), [x1, y1] = pt(u - 0.02);
    const dir = Math.atan2(y2 - y1, x2 - x1);
    const late = clamp((k - 0.55) / 0.45), len = diag * (0.16 + 0.9 * Math.pow(k, 0.9) + 0.25 * late), wide = gap * (0.12 + 0.8 * k + 1.3 * late * late);
    for (const side of [1, -1]) {
      const a = dir + side * (0.86 + 0.14 * k), ca = Math.cos(a), sa = Math.sin(a), p = [];
      // Leaf outline: pointed at both ends and gently arched; it fills out only at the very end.
      const pow = 0.95 - 0.83 * late, bend = -side * len * 0.13 * (1 - late);
      const at = (q, r) => { const v = bend * q * q + r * Math.pow(Math.sin(Math.PI * Math.pow(0.02 + q * 0.96, 0.8)), pow) * wide / 2; p.push([x + ca * len * q - sa * v, y + sa * len * q + ca * v]); };
      for (let m = 0; m <= 12; m++) at(m / 12, 1);
      for (let m = 12; m >= 0; m--) at(m / 12, -1);
      add(p);
    }
  }
  return d ? `path("${d}")` : 'inset(100%)';
}
