import React, { useState, useEffect, useRef } from "react";
import { Fig, StepNav, useStep, Defs, CT } from "./common.jsx";
import { T, F, Icon } from "../ui.jsx";
import { byId, sumGas, dng, fmtN, coefTxt } from "../content/reactions.js";

const BLUE = "#2e86c1", RED = "#c0392b", GREEN = "#27ae60";

// petit moteur d’animation (pause possible)
function useTicker(on = true) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on) return; let raf, last = performance.now();
    const f = now => { setT(x => x + Math.min(50, now - last) / 1000); last = now; raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf);
  }, [on]);
  return t;
}
const rnd = k => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };

// ================= Les trois états : ordre et désordre =================
export function Etats() {
  const [on, setOn] = useState(true);
  const [sel, setSel] = useState(null);
  const t = useTicker(on);
  const box = (x0, kind) => {
    const W = 150, H = 150; const n = kind === "s" ? 25 : kind === "l" ? 22 : 12;
    return Array.from({ length: n }, (_, k) => {
      let x, y;
      if (kind === "s") { const i = k % 5, j = Math.floor(k / 5); x = 27 + i * 24 + Math.sin(t * 9 + k) * 2; y = 27 + j * 24 + Math.cos(t * 8 + k * 2) * 2; }
      else if (kind === "l") { const i = k % 6, j = Math.floor(k / 6); x = 18 + i * 23 + Math.sin(t * 1.3 + k) * 9; y = 60 + j * 22 + Math.cos(t * 1.1 + k * 1.7) * 7; }
      else { const vx = 30 + rnd(k) * 50, vy = 25 + rnd(k + 9) * 50; const px = (rnd(k + 3) * 400 + t * vx) % 252, py = (rnd(k + 5) * 400 + t * vy) % 252; x = 12 + (px < 126 ? px : 252 - px); y = 12 + (py < 126 ? py : 252 - py); }
      return <circle key={k} cx={x0 + x} cy={40 + y} r={9} fill={kind === "s" ? "#5d8fd6" : kind === "l" ? "#3d9be0" : "#85c1e9"} stroke="#1f4e79" strokeWidth={1} />;
    });
  };
  const D = {
    s: "Solide : les particules sont fortement liées, rangées et serrées. Elles vibrent sur place. C’est l’état le plus **ordonné** : entropie faible.",
    l: "Liquide : les particules restent proches mais glissent les unes sur les autres. Désordre moyen.",
    g: "Gaz : les forces de cohésion sont pratiquement nulles ; les particules se dispersent dans tout le volume disponible. C’est l’état le plus **désordonné** : entropie grande.",
  };
  return <Fig controls={<button className="btn small" onClick={() => setOn(o => !o)}><Icon n={on ? "pause" : "play"} />{on ? "Pause" : "Animer"}</button>}
    caption="Le modèle particulaire des trois états. Clique sur un récipient pour lire l’explication.">
    <svg viewBox="0 0 600 260" role="img" aria-label="Particules dans un solide, un liquide et un gaz">
      <Defs />
      {[["s", 20, "solide"], ["l", 225, "liquide"], ["g", 430, "gaz"]].map(([k, x, lab]) => <g key={k} className="clickable" onClick={() => setSel(k)}>
        <rect x={x} y={40} width={150} height={150} rx={6} fill={sel === k ? "var(--accent-bg)" : "var(--alt)"} stroke={sel === k ? "var(--accent)" : "var(--border)"} strokeWidth={2} />
        {box(x, k)}
        <text x={x + 75} y={28} textAnchor="middle" fontSize={15} fontWeight={700}>{lab}</text>
      </g>)}
      <line x1={40} y1={222} x2={560} y2={222} stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" />
      <text x={40} y={248} fontSize={13} className="axis">ordre (entropie faible)</text>
      <text x={560} y={248} fontSize={13} textAnchor="end" fontWeight={700}>désordre (entropie grande)</text>
    </svg>
    <div className="feedback info"><T as="span">{sel ? D[sel] : "Du solide au gaz, le désordre augmente : l’entropie S(solide) < S(liquide) < S(gaz)."}</T></div>
  </Fig>;
}

// ================= Détente d’un gaz : de l’ordre au désordre =================
export function Diffusion() {
  const N = 24, R = 7, H = 180;
  const sim = useRef(null);
  if (!sim.current) sim.current = Array.from({ length: N }, (_, k) => ({ x: 10 + rnd(k + 3) * 180, y: 10 + rnd(k + 5) * 160, vx: (40 + rnd(k) * 70) * (rnd(k + 2) > .5 ? 1 : -1), vy: (35 + rnd(k + 9) * 60) * (rnd(k + 4) > .5 ? 1 : -1) }));
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(true);
  const t = useTicker(on);
  const last = useRef(t);
  const dt = Math.min(.05, Math.max(0, t - last.current)); last.current = t;
  const Wmax = open ? 420 : 200;
  sim.current.forEach(p => {
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.x < R) { p.x = R; p.vx = Math.abs(p.vx); } if (p.x > Wmax - R) { p.x = Wmax - R; p.vx = -Math.abs(p.vx); }
    if (p.y < R) { p.y = R; p.vy = Math.abs(p.vy); } if (p.y > H - R) { p.y = H - R; p.vy = -Math.abs(p.vy); }
  });
  const close = () => { setOpen(false); sim.current = Array.from({ length: N }, (_, k) => ({ x: 10 + rnd(k + 3 + t) * 180, y: 10 + rnd(k + 5 + t) * 160, vx: (40 + rnd(k) * 70) * (rnd(k + 2) > .5 ? 1 : -1), vy: (35 + rnd(k + 9) * 60) * (rnd(k + 4) > .5 ? 1 : -1) })); };
  const nl = sim.current.filter(p => p.x < 210).length;
  return <Fig controls={<>
    <button className="btn small primary" onClick={() => open ? close() : setOpen(true)}>{open ? "Recommencer (gaz à gauche)" : "Retirer la cloison"}</button>
    <button className="btn small" onClick={() => setOn(o => !o)}><Icon n={on ? "pause" : "play"} />{on ? "Pause" : "Animer"}</button>
  </>} caption="Un gaz enfermé à gauche. Quand on retire la cloison, il occupe spontanément tout le volume. On peut attendre très longtemps : les molécules ne reviendront jamais toutes d’elles-mêmes à gauche.">
    <svg viewBox="0 0 600 260" role="img" aria-label="Détente d’un gaz dans deux compartiments">
      <rect x={70} y={50} width={420} height={H} rx={6} fill="var(--alt)" stroke="var(--muted)" strokeWidth={2} />
      {!open && <rect x={268} y={50} width={6} height={H} fill="var(--muted)" />}
      {open && <rect x={268} y={50} width={6} height={H} fill="var(--muted)" opacity={.15} />}
      {sim.current.map((p, k) => <circle key={k} cx={70 + p.x} cy={50 + p.y} r={R} fill="#85c1e9" stroke="#1f4e79" />)}
      <text x={170} y={38} textAnchor="middle" fontSize={13} fontWeight={600}>à gauche : {nl}</text>
      <text x={380} y={38} textAnchor="middle" fontSize={13} fontWeight={600}>à droite : {N - nl}</text>
      <text x={500} y={140} fontSize={13} className="axis">{open ? "désordre ↑" : "ordre"}</text>
    </svg>
    <div className={"feedback " + (open ? "ok" : "info")}><T as="span">{open ? "Sans aucun apport d’énergie, le gaz se répand partout : le système évolue spontanément vers un état plus désordonné, son entropie augmente." : "Le gaz est rassemblé d’un seul côté : c’est un état ordonné. Retire la cloison."}</T></div>
  </Fig>;
}

// ================= Calcul de Δn(g) pas à pas =================
const CAS = { bicarb: "Exp. 4 (bicarbonate)", baoh2: "Exp. 5 (baryum)", cl2o7: "{Cl2} + {O2}", mg: "{Mg} + {HCl}", nh3: "Synthèse de {NH3}", h2o2: "{H2O} + {O2}", kmno4: "{KMnO4} + {HCl}", na2co3: "{CaCO3} + {NaCl}" };
const termW = ([c, f, st], fs) => (coefTxt(c).trim().length + f.replace(/[()·]/g, "").length) * fs * .62 + (st.length + 2) * fs * .4 + 6;
export const sideW = (list, fs) => list.reduce((a, s) => a + termW(s, fs), 0) + fs * 1.4 * (list.length - 1);
export function Species({ list, x, y, fs, gas, anchor = "start", dim }) {
  // positionne chaque terme et renvoie les éléments
  const widths = list.map(s => termW(s, fs)); const gap = fs * 1.4; const tot = widths.reduce((a, b) => a + b, 0) + gap * (list.length - 1);
  let cx = anchor === "end" ? x - tot : x;
  return <g>{list.map((s, k) => { const x0 = cx; cx += widths[k] + gap; const isG = s[2] === "g"; const mid = x0 + widths[k] / 2;
    return <g key={k}>
      {k > 0 && <text x={x0 - gap / 2} y={y} fontSize={fs} textAnchor="middle">+</text>}
      {gas && isG && <rect x={x0 - 3} y={y - fs - 4} width={widths[k] + 6} height={fs * 1.75} rx={6} fill="rgba(46,134,193,.15)" stroke={BLUE} strokeWidth={1.6} />}
      <CT f={coefTxt(s[0]).replace("½ ", "½") + s[1] + "(" + s[2] + ")"} x={mid} y={y} fs={fs} opacity={dim && !isG ? .45 : 1} fontWeight={gas && isG ? 700 : 400} />
      {gas && isG && <text x={mid} y={y + fs * 1.45} textAnchor="middle" fontSize={fs * .8} fontWeight={700} fill={BLUE} style={{ fill: BLUE }}>{fmtN(s[0])}</text>}
    </g>; })}</g>;
}
export function DeltaNg({ cas: cas0 = "bicarb", choix = true }) {
  const [cas, setCas] = useState(cas0);
  const r = byId(cas);
  const STEPS = [
    { t: "L’équation", d: "On part de l’équation pondérée, avec les états physiques. Seuls les **gaz** (g) comptent." },
    { t: "Repérer les gaz", d: "On entoure les formules suivies de (g) et on lit leur coefficient. Les solides (s), les liquides (l) et les espèces dissoutes (aq) ne comptent pas." },
    { t: "Additionner", d: "On additionne les coefficients des produits gazeux, puis ceux des réactifs gazeux." },
    { t: "Calculer et conclure", d: "Δn(g) = Σ coef(produits gazeux) − Σ coef(réactifs gazeux). Positif : le désordre augmente ; négatif : il diminue." },
  ];
  const [i, setI] = useStep(STEPS.length);
  const sp = sumGas(r.P), sr = sumGas(r.R), d = dng(r);
  let fs = 17; while (fs > 10 && sideW(r.R, fs) + sideW(r.P, fs) + 70 > 620) fs -= .5;
  const wl = sideW(r.R, fs), wr = sideW(r.P, fs); const x0 = (640 - (wl + wr + 70)) / 2;
  return <Fig controls={choix ? <div className="seg wrap" role="group" aria-label="Réaction">{Object.entries(CAS).map(([k, lab]) => <button key={k} className={cas === k ? "on" : ""} onClick={() => { setCas(k); setI(0); }}><F>{lab}</F></button>)}</div> : null}
    caption={"Calcul de la variation du nombre de moles de gaz : " + r.nom.toLowerCase() + "."}>
    <svg viewBox="0 0 640 240" role="img" aria-label="Calcul de delta n g">
      <Defs />
      <Species list={r.R} x={x0} y={70} fs={fs} gas={i >= 1} dim={i >= 1} />
      <line x1={x0 + wl + 15} y1={70 - fs * .32} x2={x0 + wl + 55} y2={70 - fs * .32} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" />
      <Species list={r.P} x={x0 + wl + 70} y={70} fs={fs} gas={i >= 1} dim={i >= 1} />
      {i >= 2 && <g>
        <text x={160} y={145} textAnchor="middle" fontSize={14} fontWeight={600}>Σ coef(réactifs gazeux)</text>
        <text x={160} y={172} textAnchor="middle" fontSize={22} fontWeight={700} fill={BLUE} style={{ fill: BLUE }}>{fmtN(sr)}</text>
        <text x={480} y={145} textAnchor="middle" fontSize={14} fontWeight={600}>Σ coef(produits gazeux)</text>
        <text x={480} y={172} textAnchor="middle" fontSize={22} fontWeight={700} fill={BLUE} style={{ fill: BLUE }}>{fmtN(sp)}</text>
      </g>}
      {i >= 3 && <g>
        <rect x={150} y={190} width={340} height={40} rx={6} fill={d > 0 ? "var(--pos-bg)" : d < 0 ? "var(--neg-bg)" : "var(--alt)"} stroke={d > 0 ? GREEN : d < 0 ? RED : "var(--border)"} />
        <text x={320} y={216} textAnchor="middle" fontSize={16} fontWeight={700}>Δn(g) = {fmtN(sp)} − {fmtN(sr)} = {fmtN(d)} {d > 0 ? " → désordre ↑" : d < 0 ? " → désordre ↓" : " → pas d’augmentation"}</text>
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={STEPS} />
  </Fig>;
}
