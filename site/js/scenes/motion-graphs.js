// Scene: SSC Physics ch.2 গতি — velocity-time graph. Area under the graph = distance. Straight-line motion only.
import * as THREE from "../../vendor/three.module.js";
const f = n => Math.round(n * 100) / 100;

export function calc(p) {
  const u = p.u, a = p.a;
  const stopT = (a < 0 && u > 0) ? -u / a : null;
  const L = Math.max(stopT != null ? Math.min(stopT * 1.25, 20) : 8, 1);
  const clip = t => stopT != null ? Math.min(t, stopT) : t;
  const v = t => { const tt = clip(t); return u + a * tt; };
  const x = t => { const tt = clip(t); return u * tt + 0.5 * a * tt * tt; };
  return { u, a, stopT, L, v, x, s: x(L), vEnd: v(L) };
}

const BX0 = -4.5, BX1 = 4.5, TY = -2.2, GY0 = 0.5, GY1 = 4.5;
let h, ball;

export default {
  id: "motion-graphs",
  view: { theta: 0.3, phi: 1.3, r: 16 },
  params: [
    { key: "u", label: "আদিবেগ u", unit: "m/s", min: 0, max: 25, step: 1, value: 0 },
    { key: "a", label: "ত্বরণ a", unit: "m/s²", min: -5, max: 10, step: 0.5, value: 2 },
  ],
  presets: [
    { name: "সমবেগ (ত্বরণ নেই)", values: { u: 10, a: 0 } },
    { name: "স্থির অবস্থা থেকে সমত্বরণ", values: { u: 0, a: 2 } },
    { name: "মুক্তভাবে পতন (g = 9.8)", values: { u: 0, a: 9.8 } },
    { name: "ব্রেক করে থামা (মন্দন)", values: { u: 15, a: -3 } },
  ],
  init({ root, polyline, line, quad, arrow, label }) {
    root.add(new THREE.GridHelper(14, 14, 0x2a2925, 0x171715));
    ball = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({ color: 0xf1ece0 })); root.add(ball);
    h = {
      track: line(0x98948a), axisT: line(0x98948a), axisV: line(0x98948a),
      curve: polyline(0x4aa3ff, 41), area: quad(0xff8a3d, 0.28),
      vArrow: arrow(0x4aa3ff), aArrow: arrow(0xff8a3d, { r: 0.03 }),
      lt: label("s", 0x98948a), lv: label("v", 0x4aa3ff),
    };
    h.track.set(new THREE.Vector3(BX0, TY, 0), new THREE.Vector3(BX1, TY, 0));
    h.axisT.set(new THREE.Vector3(BX0, GY0, 0), new THREE.Vector3(BX1, GY0, 0));
    h.axisV.set(new THREE.Vector3(BX0, GY0, 0), new THREE.Vector3(BX0, GY1, 0));
  },
  update(p, t) {
    const c = calc(p);
    const vMax = Math.max(Math.abs(c.u), Math.abs(c.vEnd), 1);
    const gx = tt => BX0 + (BX1 - BX0) * (tt / c.L), gy = vv => GY0 + (GY1 - GY0) * (Math.max(vv, 0) / vMax);
    const sScale = 8.5 / Math.max(c.s, 1), tx = d => BX0 + 0.2 + d * sScale;
    const now = Math.min(t % (c.L + 1), c.L);

    h.curve.set(Array.from({ length: 41 }, (_, i) => { const tt = c.L * i / 40; return new THREE.Vector3(gx(tt), gy(c.v(tt)), 0); }));
    h.area.set(new THREE.Vector3(gx(0), GY0, 0), new THREE.Vector3(gx(0), gy(c.v(0)), 0), new THREE.Vector3(gx(now), gy(c.v(now)), 0), new THREE.Vector3(gx(now), GY0, 0));

    const bx = tx(c.x(now));
    ball.position.set(bx, TY, 0);
    const k = 0.1, vNow = c.v(now);
    h.vArrow.set(new THREE.Vector3(bx, TY, 0), new THREE.Vector3(bx + vNow * k, TY, 0));
    h.aArrow.set(new THREE.Vector3(bx, TY + 0.4, 0), new THREE.Vector3(bx + c.a * k * 2, TY + 0.4, 0));
    h.lv.set(new THREE.Vector3(bx, TY + 0.5, 0)).say(`v = ${f(vNow)}`);
    h.lt.set(new THREE.Vector3(gx(now), gy(vNow) + 0.3, 0)).say(`t = ${f(now)}s`);
  },
  readouts(p) {
    const c = calc(p);
    const r = [
      { label: "লেখের সময়কাল", value: f(c.L), unit: "s" },
      { label: "মোট দূরত্ব s (ক্ষেত্রফল)", value: f(c.s), unit: "m", color: 0xff8a3d },
      { label: "শেষ বেগ v", value: f(c.vEnd), unit: "m/s", color: 0x4aa3ff },
    ];
    if (c.stopT != null) r.push({ label: "থামতে সময় লাগে", value: f(c.stopT), unit: "s" });
    return r;
  },
  steps(p) {
    const c = calc(p), T = c.stopT ?? c.L;
    const out = [
      `v = u + at = ${p.u} + (${p.a})×${f(T)} = ${f(c.v(T))} m/s`,
      `s = ut + ½at² = ${p.u}×${f(T)} + ½×${p.a}×${f(T)}² = ${f(c.x(T))} m`,
      "লেখের ঢাল (slope) = ত্বরণ a। লেখের নিচের ক্ষেত্রফল = অতিক্রান্ত দূরত্ব s।",
    ];
    if (c.stopT != null) out.push(`বেগ শূন্য হতে সময় লাগে t = −u/a = ${f(c.stopT)} s, তারপর বস্তু থেমে থাকে — লেখ অনুভূমিক (v = 0) হয়ে যায়।`);
    return out;
  },
  check(assert) {
    assert(Math.abs(calc({ u: 10, a: 0 }).s - 80) < 1e-6, "uniform velocity 10 m/s over 8s: s = 80 m");
    const g = calc({ u: 0, a: 9.8 });
    assert(Math.abs(g.s - 313.6) < 1e-6 && Math.abs(g.vEnd - 78.4) < 1e-6, "free fall from rest, 8s: s = 313.6 m, v = 78.4 m/s");
    const b = calc({ u: 15, a: -3 });
    assert(Math.abs(b.stopT - 5) < 1e-9 && Math.abs(b.s - 37.5) < 1e-6 && b.vEnd === 0, "braking 15 m/s at -3 m/s²: stops at t=5s after 37.5 m");
    assert(Math.abs(calc({ u: 0, a: 2 }).s - 64) < 1e-6, "accel from rest 2 m/s² over 8s: s = 64 m");
  },
};
