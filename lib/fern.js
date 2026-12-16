// The logo tendril as one number: p = 0 is coiled, p = 1 is open with a small curl left at the tip.
export const VB = [760, 322];
export const AT = [0.17, 0.3, 0.42, 0.545, 0.67, 0.8];
const S0 = 0.14, SPAN = 0.73;
export const stopOf = (i) => (AT[i] + 0.07 - S0) / SPAN;
const clamp = (v) => Math.max(0, Math.min(1, v));
const f = (n) => n.toFixed(1);

export function fern(p, lens) {
  const s0 = S0 + SPAN * p, N = 110, L = 800, ds = L / N, pts = [], leaves = [];
  let x = 14, y = 232;
  const angle = (s) => {
    const base = -0.1 - 0.16 * Math.sin(s * 3.4) + 0.2 * s;
    if (s <= s0) return base;
    const u = (s - s0) / (1 - s0);
    return base + 4.4 * Math.log(1 - u * 0.93); // logarithmic spiral, turning upwards
  };
  for (let i = 0; i <= N; i++) { const a = angle(i / N); pts.push([x, y, a]); x += Math.cos(a) * ds; y += Math.sin(a) * ds; }
  const left = [], right = [];
  pts.forEach(([px, py, a], i) => { const w = 6.5 * (1 - 0.72 * i / N); left.push(`${f(px + Math.sin(a) * w)} ${f(py - Math.cos(a) * w)}`); right.push(`${f(px - Math.sin(a) * w)} ${f(py + Math.cos(a) * w)}`); });
  const stem = 'M' + left.join('L') + 'L' + right.reverse().join('L') + 'Z';
  AT.forEach((s, i) => {
    const [lx, ly, a] = pts[Math.round(s * N)], open = clamp((s0 - s) / 0.07), e = 1 - Math.pow(1 - open, 3), side = i % 2 ? 1 : -1;
    const ang = a + side * (0.35 + 0.72 * e), len = lens[i] * (0.14 + 0.86 * e), wid = len * (0.1 + 0.27 * e), c = Math.cos(ang), n = Math.sin(ang);
    const q = (t, r) => `${f(lx + c * len * t - n * wid * r)} ${f(ly + n * len * t + c * wid * r)}`;
    leaves.push({ d: `M${f(lx)} ${f(ly)}C${q(0.22, 1.15)} ${q(0.72, 1.1)} ${q(1, 0)}C${q(0.72, -1.1)} ${q(0.22, -1.15)} ${f(lx)} ${f(ly)}Z`, vein: `M${f(lx)} ${f(ly)}L${q(0.9, 0)}`, tx: lx + c * len * 0.54, ty: ly + n * len * 0.54, open: e });
  });
  return { stem, leaves, tip: pts[N] };
}
