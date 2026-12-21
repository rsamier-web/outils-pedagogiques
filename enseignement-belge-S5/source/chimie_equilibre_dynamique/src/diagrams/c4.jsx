import React, { useState, useEffect, useRef } from "react";
import { Fig, Defs, CT, Photos } from "./common.jsx";
import { T, F, Icon } from "../ui.jsx";
import * as SIM from "./sim.js";

const fmt = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ",");
const BLUE = "#2e5aa8", RED = "#c0392b";

// ================= Écriture de l'équation : réaction directe et inverse =================
const EXS = {
  gen: { t: "R ⇌ P", L: ["R"], R: ["P"], d: "les réactifs R se transforment en produits P", i: "les produits P se retransforment en réactifs R" },
  dic: { t: "dichromate", L: ["K2Cr2O7(s)"], R: ["2K^+(aq)", "Cr2O7^2-(aq)"], d: "dissolution : des ions quittent le cristal", i: "cristallisation : des ions se déposent sur le cristal" },
  fe: { t: "Fe³⁺ + SCN⁻", L: ["Fe^3+(aq)", "SCN^-(aq)"], R: ["FeSCN^2+(aq)"], d: "les ions Fe³⁺ et SCN⁻ s’associent en FeSCN²⁺", i: "les ions FeSCN²⁺ se dissocient en Fe³⁺ et SCN⁻" },
  hi: { t: "H₂ + I₂", L: ["H2(g)", "I2(g)"], R: ["2HI(g)"], d: "le dihydrogène et le diiode forment de l’iodure d’hydrogène", i: "l’iodure d’hydrogène se décompose en H₂ et I₂" },
  no2: { t: "N₂O₄", L: ["N2O4(g)"], R: ["2NO2(g)"], d: "le tétraoxyde de diazote se décompose en dioxyde d’azote", i: "le dioxyde d’azote se combine en tétraoxyde de diazote" },
};
function Side({ list, x, y, fs, anchor }) {
  const w = s => s.replace(/[\^()]|aq|[spgl](?=\))/g, "").length * fs * .58 + 6;
  const parts = []; list.forEach((s, k) => { if (k) parts.push("+"); parts.push(s); });
  const widths = parts.map(p => p === "+" ? fs * 1.2 : w(p)); const tot = widths.reduce((a, b) => a + b, 0);
  let cx = anchor === "end" ? x - tot : x;
  return <g>{parts.map((p, k) => { const mid = cx + widths[k] / 2; cx += widths[k]; return p === "+" ? <text key={k} x={mid} y={y} fontSize={fs} textAnchor="middle">+</text> : <CT key={k} f={p} x={mid} y={y} fs={fs} />; })}</g>;
}
export function Equation({ ex: ex0 = "dic" }) {
  const [ex, setEx] = useState(ex0);
  const [show, setShow] = useState("both");
  const E_ = EXS[ex];
  const dOn = show !== "i", iOn = show !== "d";
  return <Fig controls={<>
    <div className="seg wrap" role="group" aria-label="Exemple">{Object.entries(EXS).map(([k, v]) => <button key={k} className={ex === k ? "on" : ""} onClick={() => setEx(k)}>{v.t}</button>)}</div>
    <div className="seg" role="group" aria-label="Réaction montrée"><button className={show === "d" ? "on" : ""} onClick={() => setShow("d")}>Réaction directe</button><button className={show === "i" ? "on" : ""} onClick={() => setShow("i")}>Réaction inverse</button><button className={show === "both" ? "on" : ""} onClick={() => setShow("both")}>Les deux</button></div>
  </>} caption="La double flèche ⇌ (deux demi-flèches de même longueur, de sens contraire) indique que deux réactions inverses se déroulent en même temps et à la même vitesse.">
    <svg viewBox="0 0 600 220" role="img" aria-label="Équation avec double flèche">
      <defs><marker id="hb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={BLUE} /></marker><marker id="hr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={RED} /></marker></defs>
      <text x={150} y={40} textAnchor="middle" fontSize={13} className="axis">réactifs (à gauche)</text>
      <text x={450} y={40} textAnchor="middle" fontSize={13} className="axis">produits (à droite)</text>
      <Side list={E_.L} x={245} y={118} fs={24} anchor="end" />
      <Side list={E_.R} x={355} y={118} fs={24} anchor="start" />
      <path d="M258 102 H340 l-10 -8" fill="none" stroke={dOn ? BLUE : "var(--border)"} strokeWidth={dOn ? 3.5 : 2} />
      <path d="M342 116 H260 l10 8" fill="none" stroke={iOn ? RED : "var(--border)"} strokeWidth={iOn ? 3.5 : 2} />
      {dOn && <g><path d="M200 70 Q300 50 400 70" fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#hb)" className="flowing" /><text x={300} y={52} textAnchor="middle" fontSize={14} fontWeight={700} fill={BLUE}>réaction directe : de gauche à droite</text></g>}
      {iOn && <g><path d="M400 150 Q300 170 200 150" fill="none" stroke={RED} strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#hr)" className="flowing" /><text x={300} y={184} textAnchor="middle" fontSize={14} fontWeight={700} fill={RED}>réaction inverse : de droite à gauche</text></g>}
    </svg>
    <div className="grid2 small">
      <div className="barl" style={{ borderColor: BLUE, opacity: dOn ? 1 : .45 }}><b>Réaction directe</b><T as="span">{E_.d + "."}</T></div>
      <div className="barl" style={{ borderColor: RED, opacity: iOn ? 1 : .45 }}><b>Réaction inverse</b><T as="span">{E_.i + "."}</T></div>
    </div>
  </Fig>;
}

// ================= Simulation particulaire A + B ⇌ C =================
const SX = 12, SY = 22; const GX0 = 380, GX1 = 628, GY0 = 268, GY1 = 40;
export function Simulation() {
  const S = useRef(null);
  const [n0, setN0] = useState(30);
  if (!S.current) { SIM.PARAMS.kr = .1; S.current = SIM.initState(n0, n0, 0); }
  const [, setF] = useState(0);
  const [run, setRun] = useState(false);
  const [speed, setSpeed] = useState(1);
  const raf = useRef(0);
  useEffect(() => {
    if (!run) return; let last = performance.now();
    const loop = now => { const dt = Math.min(.05, (now - last) / 1000) * speed; last = now; const sub = speed > 1 ? 3 : 1; for (let k = 0; k < sub; k++) SIM.step(S.current, dt / sub); setF(f => f + 1); raf.current = requestAnimationFrame(loop); };
    raf.current = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf.current);
  }, [run, speed]);
  const st = S.current;
  const reset = n => { S.current = SIM.initState(n ?? n0, n ?? n0, 0); setRun(false); setF(f => f + 1); };
  const addN = t => { for (let k = 0; k < 10; k++) st.p.push(SIM.particle(t)); setF(f => f + 1); };
  const r = SIM.rates(st, 8); const eq = SIM.atEquilibrium(st);
  const nA = SIM.count(st, "A"), nB = SIM.count(st, "B"), nC = SIM.count(st, "C");
  const tot = Math.max(nA + nC, nB + nC, 10);
  const tw = 60; const tmin = Math.max(0, st.time - tw);
  const gx = t => GX0 + (t - tmin) / tw * (GX1 - GX0), gy = v => GY0 - v / (tot * 1.05) * (GY0 - GY1);
  // moyenne glissante sur 2 s pour lisser les fluctuations
  const smooth = (key) => { const h = st.hist.filter(x => x.t >= tmin); return h.map((x, k) => { const w = h.slice(Math.max(0, k - 8), k + 1); return [x.t, w.reduce((s, y) => s + y[key], 0) / w.length]; }); };
  const line = key => smooth(key).map(([t, v], k) => (k ? "L" : "M") + gx(t).toFixed(1) + " " + gy(v).toFixed(1)).join("");
  return <Fig controls={<>
    <button className="btn small primary" onClick={() => setRun(v => !v)}><Icon n={run ? "pause" : "play"} />{run ? "Pause" : st.time > 0 ? "Reprendre" : "Lancer la réaction"}</button>
    <button className="btn small" onClick={() => reset()}><Icon n="reset" />Recommencer</button>
    <button className="btn small" onClick={() => addN("A")} disabled={st.time === 0}><F>{"Ajouter des ions {Fe^3+}"}</F></button>
    <button className="btn small" onClick={() => addN("B")} disabled={st.time === 0}><F>{"Ajouter des ions {SCN^-}"}</F></button>
    <label className="row small">Vitesse <select value={speed} onChange={e => setSpeed(+e.target.value)}><option value={.5}>lente</option><option value={1}>normale</option><option value={3}>rapide</option></select></label>
    <label className="row small">Départ <select value={n0} onChange={e => { setN0(+e.target.value); reset(+e.target.value); }}><option value={20}>20 + 20 ions</option><option value={30}>30 + 30 ions</option><option value={40}>40 + 40 ions</option></select></label>
  </>} caption="Chaque fois qu’un ion Fe³⁺ (jaune) rencontre un ion SCN⁻ (gris), ils peuvent s’associer en FeSCN²⁺ (rouge) : réaction directe. Chaque ion FeSCN²⁺ peut aussi se dissocier : réaction inverse. Observe les deux vitesses et les courbes.">
    <svg viewBox="0 0 640 300" role="img" aria-label="Simulation de la réaction Fe3+ + SCN- en équilibre avec FeSCN2+">
      <Defs />
      <rect x={SX - 2} y={SY - 2} width={SIM.W + 4} height={SIM.H + 4} rx={6} fill="rgba(211,84,0,.06)" stroke="var(--border)" />
      {st.flash.map((f, k) => <circle key={k} cx={SX + f.x} cy={SY + f.y} r={8 + (st.time - f.t) * 30} fill="none" stroke={f.d > 0 ? BLUE : RED} strokeWidth={2} opacity={1 - (st.time - f.t) / .6} />)}
      {st.p.map(q => q.t === "A" ? <circle key={q.id} cx={SX + q.x} cy={SY + q.y} r={6} fill="#f1c40f" stroke="#9a7d0a" /> : q.t === "B" ? <circle key={q.id} cx={SX + q.x} cy={SY + q.y} r={5} fill="#ecf0f1" stroke="#7f8c8d" /> : <g key={q.id} transform={`translate(${SX + q.x} ${SY + q.y})`}><circle cx={-3} r={6} fill="#c0392b" /><circle cx={5} r={4.5} fill="#e57373" /></g>)}
      <text x={SX} y={14} fontSize={12.5} fontWeight={700}>Niveau microscopique</text>
      <text x={GX0} y={14} fontSize={12.5} fontWeight={700}>Nombre d’ions au cours du temps</text>
      {eq && <rect x={GX0} y={GY1} width={GX1 - GX0} height={GY0 - GY1} fill="#f9e79f" opacity={.35} />}
      <line x1={GX0} y1={GY0} x2={GX1} y2={GY0} stroke="var(--text)" /><line x1={GX0} y1={GY0} x2={GX0} y2={GY1 - 6} stroke="var(--text)" />
      <text x={(GX0 + GX1) / 2} y={GY0 + 18} textAnchor="middle" fontSize={11.5} className="axis">temps (60 dernières secondes)</text>
      {st.hist.length > 1 && <><path d={line("A")} fill="none" stroke="#d4ac0d" strokeWidth={2.4} /><path d={line("B")} fill="none" stroke="#7f8c8d" strokeWidth={2.4} strokeDasharray="5 3" /><path d={line("C")} fill="none" stroke={RED} strokeWidth={2.6} /></>}
      <g transform={`translate(${GX0 + 8} ${GY1 + 6})`} fontSize={11.5}><line x2={16} stroke="#d4ac0d" strokeWidth={3} /><CT f={"Fe^3+ : " + nA} x={22} y={4} fs={11.5} anchor="start" /><line y1={16} y2={16} x2={16} stroke="#7f8c8d" strokeWidth={3} strokeDasharray="5 3" /><CT f={"SCN^- : " + nB} x={22} y={20} fs={11.5} anchor="start" /><line y1={32} y2={32} x2={16} stroke={RED} strokeWidth={3} /><CT f={"FeSCN^2+ : " + nC} x={22} y={36} fs={11.5} anchor="start" /></g>
      {eq && <text x={GX1 - 4} y={GY0 - 8} textAnchor="end" fontSize={12.5} fontWeight={700} className="halo">état d’équilibre dynamique</text>}
    </svg>
    <div className="grid2 small">
      <div className="barl" style={{ borderColor: BLUE }}><b>Réaction directe : {fmt(r.direct)} associations par seconde</b><div className="ratebar"><span style={{ width: Math.min(100, r.direct * 25) + "%", background: BLUE }} /></div></div>
      <div className="barl" style={{ borderColor: RED }}><b>Réaction inverse : {fmt(r.inverse)} dissociations par seconde</b><div className="ratebar"><span style={{ width: Math.min(100, r.inverse * 25) + "%", background: RED }} /></div></div>
    </div>
    <div className={"feedback " + (eq ? "ok" : "info")}><T as="span">{st.time === 0 ? "Au départ, il n’y a que des réactifs. Lance la réaction." : eq ? "Les nombres d’ions ne varient plus (à de petites fluctuations près, dues au petit nombre de particules) et les deux vitesses sont à peu près égales : c’est l’état d’équilibre dynamique. Les réactions continuent pourtant ! Essaie d’ajouter des ions." : "Au début, la réaction directe est rapide (beaucoup de rencontres) et la réaction inverse lente (peu de FeSCN²⁺). Les deux vitesses se rapprochent…"}</T></div>
  </Fig>;
}

// ================= Analogie du naufragé dans son canot =================
export function Canot() {
  const [inR, setIn] = useState(3); // L/min qui entrent
  const [k, setK] = useState(.15); // énergie du naufragé : il rejette une fraction k de l'eau par minute
  const [V, setV] = useState(0);
  const [run, setRun] = useState(false);
  const [hist, setHist] = useState([0]);
  const raf = useRef(0); const st = useRef({ V: 0, t: 0 });
  useEffect(() => {
    if (!run) return; let last = performance.now();
    const loop = now => { const dt = Math.min(.05, (now - last) / 1000) * 4; last = now; const s = st.current; s.V = Math.max(0, s.V + (inR - k * s.V) * dt); s.t += dt; setV(s.V); setHist(h => { const n = [...h, s.V]; return n.length > 200 ? n.slice(-200) : n; }); raf.current = requestAnimationFrame(loop); };
    raf.current = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf.current);
  }, [run, inR, k]);
  const out = k * V; const eq = V > .5 && Math.abs(inR - out) < .08;
  const lvl = Math.min(1, V / 40);
  const reset = () => { st.current = { V: 0, t: 0 }; setV(0); setHist([0]); setRun(false); };
  return <Fig controls={<>
    <button className="btn small primary" onClick={() => setRun(v => !v)}><Icon n={run ? "pause" : "play"} />{run ? "Pause" : "Lancer"}</button><button className="btn small" onClick={reset}><Icon n="reset" />Recommencer</button>
    <label className="row small">Taille du trou : {inR} L/min <input type="range" min={1} max={6} step={.5} value={inR} onChange={e => setIn(+e.target.value)} aria-label="Eau qui entre par minute" /></label>
    <label className="row small">Énergie du naufragé <input type="range" min={.08} max={.4} step={.01} value={k} onChange={e => setK(+e.target.value)} aria-label="Énergie du naufragé" /></label>
  </>} caption="Manuel p. 130 : l’eau qui entre dans le canot est analogue à la réaction directe ; l’eau rejetée par-dessus bord est analogue à la réaction inverse. Plus il y a d’eau dans le canot, plus le naufragé en rejette à chaque coup d’écope.">
    <svg viewBox="0 0 600 260" role="img" aria-label="Canot qui prend l’eau">
      <Defs />
      <rect x={0} y={170} width={360} height={90} fill="#5dade2" opacity={.45} />
      <path d="M40 120 Q60 200 180 205 Q300 200 320 120 Z" fill="#a0522d" stroke="#6e2c00" strokeWidth={3} />
      <clipPath id="boatin"><path d="M52 126 Q70 192 180 196 Q290 192 308 126 Z" /></clipPath>
      <path d="M52 126 Q70 192 180 196 Q290 192 308 126 Z" fill="#f5deb3" />
      <rect x={40} y={196 - lvl * 70} width={280} height={80} fill="#2e86c1" opacity={.75} clipPath="url(#boatin)" style={{ transition: "y .2s" }} />
      <circle cx={180} cy={70} r={14} fill="#f0c19b" /><path d="M166 84 h28 l6 40 h-40 z" fill="#e67e22" />
      <path d="M194 92 l40 -22" stroke="#6e2c00" strokeWidth={4} /><path d="M232 62 q14 -4 16 10 q-8 10 -20 0 z" fill="#7f8c8d" />
      <path d="M180 214 v-20" stroke={BLUE} strokeWidth={4} markerEnd="url(#ahb)" />
      <text x={190} y={236} fontSize={12.5} fill={BLUE} fontWeight={700} className="halo">eau qui entre : {fmt(inR)} L/min</text>
      <path d="M250 60 q40 -30 70 10" fill="none" stroke={RED} strokeWidth={4} markerEnd="url(#ahr)" />
      <text x={262} y={30} fontSize={12.5} fill={RED} fontWeight={700} className="halo">eau rejetée : {fmt(out)} L/min</text>
      <g transform="translate(380 40)">
        <text fontSize={13} fontWeight={700}>Volume d’eau dans le canot</text>
        <rect x={0} y={10} width={200} height={140} fill="var(--alt)" stroke="var(--border)" />
        <path d={hist.map((v, j) => (j ? "L" : "M") + (j / 200 * 200).toFixed(1) + " " + (150 - Math.min(1, v / 40) * 140).toFixed(1)).join("")} fill="none" stroke="#2e86c1" strokeWidth={2.4} />
        <text y={172} fontSize={13}>Volume : <tspan fontWeight={700}>{fmt(V)} L</tspan></text>
        <text y={194} fontSize={13} fontWeight={700} fill={eq ? "var(--pos-strong)" : "var(--muted)"}>{eq ? "Niveau constant : équilibre !" : V > 0 ? "Le niveau monte encore…" : ""}</text>
      </g>
    </svg>
    <div className={"feedback " + (eq ? "ok" : "info")}><T as="span">{eq ? "L’eau est rejetée aussi vite qu’elle entre : le niveau reste constant, alors que l’eau ne cesse d’entrer et de sortir. C’est comme un équilibre dynamique : réaction directe et réaction inverse à la même vitesse, concentrations constantes. Change la taille du trou : un nouvel équilibre s’installe." : "Lance l’animation : au début, l’eau entre plus vite qu’elle n’est rejetée, donc le niveau monte. Plus il y a d’eau, plus le naufragé en rejette…"}</T></div>
  </Fig>;
}

// ================= Simulation des transvasements entre deux berlins =================
export function Berlins() {
  const [a, setA] = useState(25), [b, setB] = useState(5);
  const [seq, setSeq] = useState([{ n: 0, L: 100, R: 0, tl: 0, tr: 0 }]);
  const cur = seq[seq.length - 1];
  const stepOnce = list => { const c = list[list.length - 1]; const tl = a / 100 * c.L, tr = b / 100 * c.R; return [...list, { n: c.n + 1, L: c.L - tl + tr, R: c.R + tl - tr, tl, tr }]; };
  const go = k => setSeq(s => { let l = s; for (let i = 0; i < k && l[l.length - 1].n < 30; i++) l = stepOnce(l); return l; });
  const reset = () => setSeq([{ n: 0, L: 100, R: 0, tl: 0, tr: 0 }]);
  const eq = seq.length > 3 && Math.abs(cur.tl - cur.tr) < .35 && cur.n > 0;
  const X0 = 350, X1 = 590, Y0 = 220, Y1 = 30; const gx = n => X0 + n / 30 * (X1 - X0), gy = v => Y0 - v / 100 * (Y0 - Y1);
  const Beak = ({ x, v, lab }) => <g><rect x={x} y={70} width={90} height={130} rx={6} fill="none" stroke="var(--muted)" strokeWidth={2} /><rect x={x + 2} y={198 - v * 1.26} width={86} height={v * 1.26} fill="#5dade2" opacity={.8} style={{ transition: "all .4s" }} /><text x={x + 45} y={222} textAnchor="middle" fontSize={13} fontWeight={700}>{lab}</text><text x={x + 45} y={60} textAnchor="middle" fontSize={15} fontWeight={700}>{Math.round(v)} mL</text></g>;
  return <Fig controls={<>
    <button className="btn small primary" onClick={() => go(1)} disabled={cur.n >= 30}>Transvaser 1 fois</button><button className="btn small" onClick={() => go(5)} disabled={cur.n >= 30}>5 fois</button><button className="btn small" onClick={reset}><Icon n="reset" />Recommencer</button>
    <label className="row small">Gros tube : {a} % <input type="range" min={10} max={40} value={a} onChange={e => { setA(+e.target.value); reset(); }} aria-label="Part de l’eau emportée par le gros tube" /></label>
    <label className="row small">Fin tube : {b} % <input type="range" min={2} max={20} value={b} onChange={e => { setB(+e.target.value); reset(); }} aria-label="Part de l’eau emportée par le fin tube" /></label>
  </>} caption="Manuel p. 136-137 : simulation d’un état d’équilibre dynamique. Le gros tube transporte l’eau du berlin de gauche vers celui de droite ; le fin tube, de droite à gauche. Chaque tube emporte une part de l’eau du berlin où il plonge (25 % et 5 % ici).">
    <svg viewBox="0 0 600 250" role="img" aria-label="Transvasements entre deux berlins">
      <Defs />
      <Beak x={20} v={cur.L} lab="berlin de gauche" /><Beak x={200} v={cur.R} lab="berlin de droite" />
      {cur.n > 0 && <g fontSize={12.5} fontWeight={700}><path d="M115 110 H195" stroke={BLUE} strokeWidth={3} markerEnd="url(#ahb)" /><text x={155} y={102} textAnchor="middle" fill={BLUE} className="halo">{fmt(cur.tl)} mL</text>
        {cur.tr > 0 && <><path d="M195 150 H115" stroke={RED} strokeWidth={3} markerEnd="url(#ahr)" /><text x={155} y={168} textAnchor="middle" fill={RED} className="halo">{fmt(cur.tr)} mL</text></>}</g>}
      <text x={X0} y={18} fontSize={12.5} fontWeight={700}>Volume (mL) en fonction du nombre de transvasements</text>
      {[0, 20, 40, 60, 80, 100].map(v => <g key={v}><line x1={X0} x2={X1} y1={gy(v)} y2={gy(v)} className="grid" /><text x={X0 - 5} y={gy(v) + 4} textAnchor="end" fontSize={10.5} className="axis">{v}</text></g>)}
      {[0, 10, 20, 30].map(n => <text key={n} x={gx(n)} y={Y0 + 15} textAnchor="middle" fontSize={10.5} className="axis">{n}</text>)}
      {eq && <rect x={gx(seq.find(s => Math.abs(s.tl - s.tr) < .35 && s.n > 0)?.n || cur.n)} y={Y1} width={X1 - gx(seq.find(s => Math.abs(s.tl - s.tr) < .35 && s.n > 0)?.n || cur.n)} height={Y0 - Y1} fill="#f9e79f" opacity={.45} />}
      <path d={seq.map((s, j) => (j ? "L" : "M") + gx(s.n) + " " + gy(s.L)).join("")} fill="none" stroke="#2c3e50" strokeWidth={2.2} />
      <path d={seq.map((s, j) => (j ? "L" : "M") + gx(s.n) + " " + gy(s.R)).join("")} fill="none" stroke="#c0392b" strokeWidth={2.2} />
      {seq.map(s => <g key={s.n}><circle cx={gx(s.n)} cy={gy(s.L)} r={2.5} fill="#2c3e50" /><circle cx={gx(s.n)} cy={gy(s.R)} r={2.5} fill="#c0392b" /></g>)}
      <g fontSize={11.5} transform={`translate(${X0 + 120} ${Y1 + 70})`}><line x2={16} stroke="#2c3e50" strokeWidth={3} /><text x={20} y={4}>gauche</text><line y1={16} y2={16} x2={16} stroke="#c0392b" strokeWidth={3} /><text x={20} y={20}>droite</text></g>
    </svg>
    <div className="tbl-wrap" style={{ maxHeight: "11rem", overflow: "auto" }}><table className="tbl small"><thead><tr><th>Transvasement</th><th>Berlin de gauche (mL)</th><th>Berlin de droite (mL)</th><th>Gauche → droite</th><th>Droite → gauche</th></tr></thead>
      <tbody>{[...seq].reverse().map(s => <tr key={s.n}><td>{s.n}</td><td>{Math.round(s.L)}</td><td>{Math.round(s.R)}</td><td>{s.n ? fmt(s.tl) + " mL" : "–"}</td><td>{s.n ? fmt(s.tr) + " mL" : "–"}</td></tr>)}</tbody></table></div>
    <div className={"feedback " + (eq ? "ok" : "info")}><T as="span">{eq ? "Les volumes ne varient plus : état d’équilibre dynamique. Pourtant, à chaque transvasement, de l’eau passe toujours de gauche à droite ET de droite à gauche, en quantités égales. Remarque : à l’équilibre, les volumes ne sont pas égaux (17 mL et 83 mL avec les réglages du manuel) !" : cur.n === 0 ? "Au départ, 100 mL à gauche et 0 mL à droite. Clique sur « Transvaser »." : "Le gros tube transporte plus d’eau vers la droite que le fin tube n’en ramène : le volume de droite augmente. Mais plus il y a d’eau à droite, plus le fin tube en ramène…"}</T></div>
  </Fig>;
}

// ================= Pour aller plus loin : NO2 / N2O4 et la température =================
export function No2() {
  const [Tc, setTc] = useState(23);
  const x = 1 / (1 + Math.exp(-(Tc - 35) / 13)); // part de NO2 (modèle qualitatif)
  return <Fig controls={<label className="row small" style={{ flex: 1 }}>Température : <b>{Tc} °C</b><input type="range" min={-10} max={100} value={Tc} onChange={e => setTc(+e.target.value)} style={{ flex: 1 }} aria-label="Température" /></label>}
    caption="Dans une ampoule scellée (système isolé), le dioxyde d’azote brun et le tétraoxyde de diazote incolore sont en équilibre. À température constante, la couleur ne change pas. Si on chauffe ou refroidit, la couleur change : un nouvel état d’équilibre s’établit (modèle qualitatif).">
    <svg viewBox="0 0 600 200" role="img" aria-label="Ampoule de dioxyde d’azote à différentes températures">
      <Defs />
      <ellipse cx={130} cy={110} rx={80} ry={70} fill={`rgba(139,69,19,${.08 + .82 * x})`} stroke="var(--muted)" strokeWidth={2.5} style={{ transition: "fill .3s" }} />
      <rect x={120} y={20} width={20} height={30} fill="none" stroke="var(--muted)" strokeWidth={2.5} />
      <g transform="translate(260 40)">
        <text x={0} y={0} fontSize={14} fontWeight={700}>Composition (modèle qualitatif)</text>
        <rect x={0} y={14} width={300} height={22} rx={4} fill="#f2f3f4" stroke="var(--border)" /><rect x={0} y={14} width={300 * x} height={22} rx={4} fill="#8b4513" />
        <CT f="NO2" x={6} y={30} fs={12} anchor="start" fill="#fff" fontWeight={700} /><CT f="N2O4" x={294} y={30} fs={12} anchor="end" fontWeight={700} />
        <text x={0} y={62} fontSize={13}>{Math.round(x * 100)} % de {"NO"}<tspan dy={4} fontSize={9}>2</tspan><tspan dy={-4}> (brun), {Math.round((1 - x) * 100)} % de N</tspan><tspan dy={4} fontSize={9}>2</tspan><tspan dy={-4}>O</tspan><tspan dy={4} fontSize={9}>4</tspan><tspan dy={-4}> (incolore)</tspan></text>
        <text x={0} y={96} fontSize={15} className="nostroke"><tspan>N</tspan><tspan dy={4} fontSize={10}>2</tspan><tspan dy={-4}>O</tspan><tspan dy={4} fontSize={10}>4</tspan><tspan dy={-4}>(g)  ⇌  2 NO</tspan><tspan dy={4} fontSize={10}>2</tspan><tspan dy={-4}>(g)</tspan></text>
        <text x={0} y={126} fontSize={12.5} className="axis">incolore                     brun</text>
      </g>
    </svg>
    <Photos keys={["no2", "no2b"]} />
  </Fig>;
}

// ================= Équation d'équilibre (schéma à légender) =================
export const EQUATION = {
  vb: [600, 240], alt: "Équation d’une réaction aboutissant à un état d’équilibre dynamique", fs: 13,
  draw: () => <g>
    <CT f="K2Cr2O7(s)" x={130} y={130} fs={26} />
    <path d="M232 114 H312 l-10 -8" fill="none" stroke="var(--text)" strokeWidth={2.4} /><path d="M314 126 H234 l10 8" fill="none" stroke="var(--text)" strokeWidth={2.4} />
    <CT f="2K^+(aq)" x={385} y={130} fs={26} /><text x={450} y={130} fontSize={26} textAnchor="middle">+</text><CT f="Cr2O7^2-(aq)" x={530} y={130} fs={26} />
  </g>,
  items: [
    { id: "reactif", name: "réactif", p: [110, 112], l: [110, 40], a: "middle" },
    { id: "etat", name: "état physique : solide", p: [196, 136], l: [196, 200], a: "middle" },
    { id: "direct", name: "réaction directe (dissolution)", p: [272, 112], l: [290, 64], a: "middle" },
    { id: "inverse", name: "réaction inverse (cristallisation)", p: [272, 128], l: [272, 226], a: "middle" },
    { id: "coef", name: "coefficient stœchiométrique", p: [355, 122], l: [395, 40], a: "middle" },
    { id: "produits", name: "produits", p: [530, 112], l: [530, 64], a: "middle" },
  ],
};
