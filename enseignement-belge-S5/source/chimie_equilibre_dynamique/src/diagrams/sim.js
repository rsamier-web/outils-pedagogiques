// Simulation particulaire de A + B ⇌ C (ex. Fe3+ + SCN- ⇌ FeSCN2+), sans dépendance à React (testable).
export const W = 320, H = 260, R_REACT = 13;
export const PARAMS = { pf: .5, kr: .12, speed: 55 };
let uid = 1;
const rnd = (a, b) => a + Math.random() * (b - a);
export function particle(t, x, y) {
  const a = Math.random() * Math.PI * 2; const s = PARAMS.speed * rnd(.6, 1.2);
  return { id: uid++, t, x: x ?? rnd(10, W - 10), y: y ?? rnd(10, H - 10), vx: Math.cos(a) * s, vy: Math.sin(a) * s };
}
export function initState(nA = 20, nB = 20, nC = 0) {
  const p = [];
  for (let i = 0; i < nA; i++) p.push(particle("A"));
  for (let i = 0; i < nB; i++) p.push(particle("B"));
  for (let i = 0; i < nC; i++) p.push(particle("C"));
  return { p, time: 0, ev: [], hist: [{ t: 0, A: nA, B: nB, C: nC }], lastRec: 0, flash: [] };
}
export const count = (S, t) => S.p.reduce((n, q) => n + (q.t === t ? 1 : 0), 0);
export function step(S, dt) {
  S.time += dt;
  for (const q of S.p) {
    q.x += q.vx * dt; q.y += q.vy * dt;
    if (q.x < 6) { q.x = 6; q.vx = Math.abs(q.vx); } if (q.x > W - 6) { q.x = W - 6; q.vx = -Math.abs(q.vx); }
    if (q.y < 6) { q.y = 6; q.vy = Math.abs(q.vy); } if (q.y > H - 6) { q.y = H - 6; q.vy = -Math.abs(q.vy); }
  }
  // réaction directe : A et B qui se rencontrent peuvent s'associer
  const As = S.p.filter(q => q.t === "A"), Bs = S.p.filter(q => q.t === "B");
  const used = new Set(); const add = [];
  for (const a of As) {
    if (used.has(a.id)) continue;
    for (const b of Bs) {
      if (used.has(b.id)) continue;
      const dx = a.x - b.x, dy = a.y - b.y;
      if (dx * dx + dy * dy < R_REACT * R_REACT && Math.random() < PARAMS.pf) {
        used.add(a.id); used.add(b.id);
        const c = particle("C", (a.x + b.x) / 2, (a.y + b.y) / 2); c.vx = (a.vx + b.vx) / 2; c.vy = (a.vy + b.vy) / 2;
        add.push(c); S.ev.push({ t: S.time, d: 1 }); S.flash.push({ x: c.x, y: c.y, t: S.time, d: 1 });
        break;
      }
    }
  }
  // réaction inverse : C peut se dissocier
  for (const c of S.p) {
    if (c.t !== "C" || used.has(c.id)) continue;
    if (Math.random() < PARAMS.kr * dt) {
      used.add(c.id);
      const a = particle("A", c.x - 6, c.y), b = particle("B", c.x + 6, c.y);
      a.vx = -Math.abs(a.vx); b.vx = Math.abs(b.vx);
      add.push(a, b); S.ev.push({ t: S.time, d: -1 }); S.flash.push({ x: c.x, y: c.y, t: S.time, d: -1 });
    }
  }
  if (used.size) S.p = S.p.filter(q => !used.has(q.id)).concat(add);
  S.ev = S.ev.filter(e => S.time - e.t < 8);
  S.flash = S.flash.filter(f => S.time - f.t < .6);
  if (S.time - S.lastRec >= .25) { S.lastRec = S.time; S.hist.push({ t: S.time, A: count(S, "A"), B: count(S, "B"), C: count(S, "C") }); if (S.hist.length > 480) S.hist.shift(); }
  return S;
}
// vitesses (événements par seconde) sur les dernières secondes
export function rates(S, win = 6) {
  const w = Math.min(win, S.time) || 1;
  let d = 0, i = 0; for (const e of S.ev) if (S.time - e.t < win) { if (e.d > 0) d++; else i++; }
  return { direct: d / w, inverse: i / w };
}
// équilibre : le nombre de C ne dérive plus sur les 10 dernières secondes
export function atEquilibrium(S) {
  if (S.time < 12) return false;
  const h = S.hist.filter(x => S.time - x.t <= 10); if (h.length < 20) return false;
  const half = Math.floor(h.length / 2);
  const m1 = h.slice(0, half).reduce((s, x) => s + x.C, 0) / half, m2 = h.slice(half).reduce((s, x) => s + x.C, 0) / (h.length - half);
  const tot = h[h.length - 1].A + h[h.length - 1].C;
  return Math.abs(m2 - m1) < Math.max(1.2, tot * .06);
}
