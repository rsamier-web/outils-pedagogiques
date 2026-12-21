import React, { useState, useEffect, useRef } from "react";
import { Fig, StepNav, useStep, Defs, CT, EqSvg, Photos } from "./common.jsx";
import { T, F, Icon } from "../ui.jsx";

const fmt = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ",");
const M = 294.2; // masse molaire de K2Cr2O7 (g/mol)
const SOL20 = 12.1; // g dans 100 mL d'eau à 20 °C (manuel)
const orange = a => `rgba(230,126,34,${a})`;

// Bécher ou erlenmeyer stylisé
function Beaker({ x, y, w = 160, h = 170, fill, level = .7, stopper = false, flask = false, children }) {
  const top = y + h * (1 - level);
  const shape = flask ? `M${x + w * .38} ${y} V${y + h * .3} L${x} ${y + h} H${x + w} L${x + w * .62} ${y + h * .3} V${y}` : `M${x} ${y} V${y + h - 8} Q${x} ${y + h} ${x + 8} ${y + h} H${x + w - 8} Q${x + w} ${y + h} ${x + w} ${y + h - 8} V${y}`;
  const id = "bk" + Math.round(x) + Math.round(y);
  return <g>
    <defs><clipPath id={id}><path d={shape + " Z"} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><rect x={x - 5} y={top} width={w + 10} height={h} fill={fill} style={{ transition: "fill .5s, y .5s" }} />{children}</g>
    <path d={shape} fill="none" stroke="var(--muted)" strokeWidth={2.2} />
    {stopper && <rect x={x + w * .36} y={y - 14} width={w * .28} height={18} rx={3} fill="#7f8c8d" />}
  </g>;
}
// tas de cristaux orange (masse en g)
function Crystals({ x, y, w, mass, scale = 1 }) {
  const n = Math.min(60, Math.round(mass * 2.2 * scale));
  return <g>{Array.from({ length: n }, (_, i) => { const row = Math.floor(i / 14); const cx = x + 8 + ((i % 14) + (row % 2) * .5) / 14 * (w - 16); const cy = y - 5 - row * 7; return <path key={i} d={`M${cx - 5} ${cy} l3 -5 h5 l3 5 l-3 4 h-5 z`} fill="#e67e22" stroke="#a04000" strokeWidth={.7} />; })}</g>;
}

// ================= Dissolution progressive du dichromate de potassium =================
export function Dichromate() {
  const [m, setM] = useState(4);
  const dis = Math.min(m, SOL20), solid = Math.max(0, m - SOL20);
  const st = m === 0 ? "eau" : m < SOL20 - .15 ? "non" : m <= SOL20 + .15 ? "sat" : "exces";
  const label = { eau: "Eau pure", non: "Solution non saturée", sat: "Solution saturée", exces: "Solution saturée avec excès" }[st];
  const text = {
    eau: "100 mL d’eau à 20 °C. Ajoute du dichromate de potassium avec le curseur.",
    non: "Tout le sel se dissout : la dissolution est complète, tout le réactif a été transformé en ions {K^+} et {Cr2O7^2-}. La couleur orange devient de plus en plus intense.",
    sat: "12,1 g (0,041 mol) de sel sont dissous : c’est la quantité maximale à 20 °C. La solution est saturée.",
    exces: "Le sel ajouté en plus ne se dissout plus : il reste du réactif solide en présence des produits. La couleur orange (ions dichromate) et la masse de solide restent constantes : on observe un état d’équilibre.",
  }[st];
  return <Fig controls={<label className="row" style={{ flex: 1 }}><b className="small">Masse de <F>{"{K2Cr2O7}"}</F> ajoutée : {fmt(m)} g</b><input type="range" min={0} max={29.4} step={.1} value={m} onChange={e => setM(+e.target.value)} style={{ flex: 1 }} aria-label="Masse de dichromate de potassium ajoutée" /></label>}
    caption="Manuel p. 128 : mise en solution progressive de 29,4 g (0,1 mol) de dichromate de potassium dans 100 mL d’eau à 20 °C.">
    <svg viewBox="0 0 600 270" role="img" aria-label="Dissolution du dichromate de potassium dans l’eau">
      <Defs />
      <Beaker x={40} y={50} w={170} h={180} level={.75} fill={st === "eau" ? "rgba(170,205,235,.35)" : orange(.12 + .78 * dis / SOL20)}>
        <Crystals x={40} y={230} w={170} mass={solid} />
      </Beaker>
      <text x={125} y={255} textAnchor="middle" fontSize={13} fontWeight={700}>{label}</text>
      <g transform="translate(250 40)" fontSize={13.5}>
        <text y={0} fontWeight={700}>Bilan à 20 °C</text>
        <text y={26}>Sel dissous : {fmt(dis)} g, soit {fmt(dis / M, 3)} mol</text>
        <text y={50}>Sel solide au fond : {fmt(solid)} g</text>
        <text y={80} fontWeight={600}>Intensité de la couleur orange :</text>
        <rect x={0} y={90} width={300} height={14} rx={7} fill="var(--alt)" stroke="var(--border)" />
        <rect x={0} y={90} width={300 * dis / SOL20} height={14} rx={7} fill={orange(.9)} style={{ transition: "width .3s" }} />
        <line x1={300} x2={300} y1={84} y2={110} stroke="var(--text)" strokeDasharray="3 2" /><text x={300} y={124} textAnchor="end" fontSize={11.5} className="axis">maximum : saturation (12,1 g)</text>
        {st !== "eau" && <EqSvg s={st === "exces" ? "{K2Cr2O7(s)} <=> {2K^+(aq)} + {Cr2O7^2-(aq)}" : "{K2Cr2O7(s)} -> {2K^+(aq)} + {Cr2O7^2-(aq)}"} x={150} y={170} fs={16} />}
        {st !== "eau" && <text x={150} y={200} textAnchor="middle" fontSize={12.5} className="axis">{st === "exces" ? "équilibre : dissolution ⇄ cristallisation" : "dissociation dans l’eau (réaction complète)"}</text>}
      </g>
    </svg>
    <div className={"feedback " + (st === "exces" ? "ok" : "info")}><T as="span">{text}</T></div>
  </Fig>;
}

// ================= Le cristal change de forme mais pas de masse =================
const SHAPES = [
  "M40 70 L95 40 L170 45 L205 85 L190 150 L120 170 L55 150 L30 110 Z",
  "M60 55 L130 38 L190 60 L210 110 L175 160 L110 165 L58 140 L38 95 Z",
  "M50 60 L110 35 L180 50 L198 92 L208 138 L150 168 L80 160 L42 120 Z",
];
const STEPS_C = [
  { t: "1re semaine", d: "Un cristal de {K2Cr2O7} est maintenu dans une solution saturée de {K2Cr2O7}, en système isolé. On l’observe au binoculaire." },
  { t: "2e semaine", d: "Le cristal a changé de forme : certaines faces ont rétréci, d’autres ont grandi. Pourtant sa masse n’a pas varié et la couleur de la solution est la même." },
  { t: "3e semaine", d: "La forme a encore changé. Masse constante, couleur constante : au niveau macroscopique, rien ne semble se passer… mais au niveau microscopique, des ions quittent le cristal et d’autres s’y déposent sans arrêt." },
];
export function Cristal() {
  const [i, setI] = useStep(STEPS_C.length);
  return <Fig caption="Manuel p. 128 : observation d’un cristal de dichromate de potassium de semaine en semaine.">
    <svg viewBox="0 0 600 220" role="img" aria-label="Forme du cristal de semaine en semaine">
      <rect x={10} y={10} width={250} height={200} rx={100} fill="var(--alt)" stroke="var(--border)" />
      <g transform="translate(15 10)"><path d={SHAPES[i]} fill="#e67e22" stroke="#a04000" strokeWidth={2} style={{ transition: "d .8s" }} /><path d={SHAPES[i]} fill="none" stroke="#f5b041" strokeWidth={1} transform="translate(6 6) scale(.94)" opacity={.6} /></g>
      <text x={135} y={204} textAnchor="middle" fontSize={11.5} className="axis">vue au binoculaire</text>
      <g transform="translate(300 30)" fontSize={14}>
        <text fontWeight={700}>{STEPS_C[i].t}</text>
        <rect x={0} y={20} width={130} height={60} rx={6} fill="var(--alt)" stroke="var(--border)" /><rect x={20} y={62} width={90} height={10} fill="var(--muted)" />
        <text x={65} y={52} textAnchor="middle" fontSize={20} fontWeight={700} fontFamily="monospace" className="nostroke">2,50 g</text>
        <text x={145} y={55} fontSize={13}>masse du cristal : constante</text>
        <rect x={0} y={100} width={130} height={22} rx={4} fill={orange(.85)} /><text x={145} y={116} fontSize={13}>couleur de la solution : constante</text>
        <text x={0} y={150} fontSize={13} fontWeight={600} fill="var(--accent-strong)">forme du cristal : {i === 0 ? "forme de départ" : "a changé !"}</text>
      </g>
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_C} />
    <Photos keys={["cristal"]} />
  </Fig>;
}

// ================= Pourquoi le système doit être isolé =================
const SOLT = [[0, 4.7], [10, 7], [20, 12.1], [30, 20], [40, 26], [50, 34], [60, 43]];
const solub = T => { for (let k = 1; k < SOLT.length; k++) if (T <= SOLT[k][0]) { const [a, sa] = SOLT[k - 1], [b, sb] = SOLT[k]; return sa + (sb - sa) * (T - a) / (b - a); } return 43; };
export function Isole() {
  const TOT = 29.4;
  const [open, setOpen] = useState(false);
  const [Temp, setTemp] = useState(20);
  const [V, setV] = useState(100);
  const [day, setDay] = useState(0);
  const [prev, setPrev] = useState(null);
  const cap = solub(Temp) * V / 100;
  const dis = Math.min(TOT, cap), solid = TOT - dis;
  const conc = dis / V; // g/mL
  const props = { V: Math.round(V), solid: Math.round(solid * 10) / 10, c: Math.round(conc * 1000) };
  const changed = prev && (prev.V !== props.V || prev.solid !== props.solid || prev.c !== props.c);
  const wait = () => { setPrev(props); setDay(d => d + 7); if (open) setV(v => Math.max(40, v - 12)); };
  const reset = () => { setOpen(false); setTemp(20); setV(100); setDay(0); setPrev(null); };
  const ok = !open && Temp === 20;
  return <Fig controls={<>
    <div className="seg" role="group" aria-label="Bouchon"><button className={!open ? "on" : ""} onClick={() => { setPrev(props); setOpen(false); }}>Flacon bouché</button><button className={open ? "on" : ""} onClick={() => { setPrev(props); setOpen(true); }}>Flacon ouvert</button></div>
    <label className="row small">Température : <b>{Temp} °C</b><input type="range" min={10} max={60} step={5} value={Temp} onChange={e => { setPrev(props); setTemp(+e.target.value); }} aria-label="Température" /></label>
    <button className="btn small primary" onClick={wait}>Attendre une semaine</button><button className="btn small ghost" onClick={reset}>Recommencer</button>
  </>} caption="Solution saturée avec excès de dichromate de potassium (29,4 g au total). Change une condition, puis observe si les propriétés macroscopiques restent constantes. Solubilités approximatives.">
    <svg viewBox="0 0 600 250" role="img" aria-label="Flacon contenant une solution saturée avec excès">
      <Defs />
      <Beaker x={50} y={40} w={170} h={180} flask stopper={!open} level={.25 + .5 * V / 100} fill={orange(Math.min(.95, .2 + conc * 2.4))}>
        <Crystals x={50} y={220} w={170} mass={solid} scale={.9} />
      </Beaker>
      {open && <g opacity={.7}>{[0, 1, 2].map(k => <path key={k} d={`M${125 + k * 10} 30 q-8 -10 0 -20 q8 -10 0 -20`} fill="none" stroke="var(--muted)" strokeWidth={2} className="steam" style={{ animationDelay: k * .4 + "s" }} />)}<text x={170} y={14} fontSize={12} className="axis">l’eau s’évapore</text></g>}
      <g transform="translate(270 40)" fontSize={13.5}>
        <text fontWeight={700}>Après {day / 7} semaine{day / 7 > 1 ? "s" : ""}</text>
        <text y={28}>Volume de solution : {Math.round(V)} mL</text>
        <text y={52}>Masse de solide au fond : {fmt(solid)} g</text>
        <text y={76}>Intensité de l’orange : {Math.round(conc * 1000)} (unités arbitraires)</text>
        <text y={100}>Température : {Temp} °C · flacon {open ? "ouvert" : "bouché"}</text>
        <text y={140} fontWeight={700} fill={changed ? "#c0392b" : ok ? "var(--pos-strong)" : "#b05f00"}>{changed ? "Les propriétés macroscopiques ont changé !" : prev ? "Rien n’a changé au niveau macroscopique." : ""}</text>
      </g>
    </svg>
    <div className={"feedback " + (changed ? "ko" : "info")}><T as="span">{changed ? (open ? "Le système n’est pas isolé : l’eau s’évapore, la masse du système change, du sel cristallise. Les propriétés macroscopiques varient : le système n’est plus dans le même état d’équilibre." : "La température a changé : la quantité de sel qui peut se dissoudre change aussi. Les propriétés macroscopiques varient : ce n’est plus le même état d’équilibre. Pour rester à l’équilibre, la température doit rester constante.") : ok ? "Flacon bouché, température constante : le système est isolé. Attends quelques semaines : la masse de solide, le volume et la couleur restent constants. C’est un état d’équilibre." : "Le système vient d’atteindre un nouvel état. Attends une semaine pour voir s’il évolue encore."}</T></div>
  </Fig>;
}

// ================= Modèle dynamique : dissolution et cristallisation au niveau microscopique =================
const BOX = { x0: 290, x1: 582, y0: 34, y1: 196 }; const COLS = 12, SLOT = (BOX.x1 - BOX.x0) / COLS;
const slotType = c => (c % 3 === 2 ? "D" : "K");
function initSim() {
  const free = []; let id = 1;
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let k = 0; k < 12; k++) { const t = k % 3 === 2 ? "D" : "K"; free.push({ id: id++, t, x: rnd(BOX.x0 + 15, BOX.x1 - 15), y: rnd(BOX.y0 + 15, BOX.y1 - 30), vx: rnd(-40, 40), vy: rnd(-40, 40) }); }
  const top = Array.from({ length: COLS }, (_, c) => ({ t: slotType(c), id: c === 5 ? "m" : "s" + c, full: true }));
  return { free, top, acc: 0, phase: 0, dis: 0, cri: 0, glide: null };
}
function IonG({ t, x, y, m, mark }) {
  return <g transform={`translate(${x} ${y})`}>{t === "K" ? <circle r={5.5} fill="#8e44ad" /> : <><circle cx={-4} r={6.5} fill="#e67e22" /><circle cx={4} r={6.5} fill="#e67e22" /></>}{m && mark && <circle r={11} fill="none" stroke="#f1c40f" strokeWidth={3} />}</g>;
}
export function Dynamique() {
  const sim = useRef(null); if (!sim.current) sim.current = initSim();
  const [, setF] = useState(0);
  const [run, setRun] = useState(true);
  const [slow, setSlow] = useState(false);
  const [mark, setMark] = useState(true);
  const [view, setView] = useState("micro");
  const raf = useRef(0);
  useEffect(() => {
    if (!run || view !== "micro") return;
    let last = performance.now();
    const loop = now => {
      const dt = Math.min(.05, (now - last) / 1000) * (slow ? .4 : 1); last = now;
      const S = sim.current;
      S.free.forEach(p => {
        if (p.glide) { p.glide.k += dt / .5; const k = Math.min(1, p.glide.k); p.x = p.glide.x0 + (p.glide.x1 - p.glide.x0) * k; p.y = p.glide.y0 + (p.glide.y1 - p.glide.y0) * k; return; }
        p.vx += (Math.random() - .5) * 120 * dt; p.vy += (Math.random() - .5) * 120 * dt;
        const sp = Math.hypot(p.vx, p.vy); if (sp > 70) { p.vx *= 70 / sp; p.vy *= 70 / sp; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < BOX.x0 + 8) { p.x = BOX.x0 + 8; p.vx = Math.abs(p.vx); } if (p.x > BOX.x1 - 8) { p.x = BOX.x1 - 8; p.vx = -Math.abs(p.vx); }
        if (p.y < BOX.y0 + 8) { p.y = BOX.y0 + 8; p.vy = Math.abs(p.vy); } if (p.y > BOX.y1 - 8) { p.y = BOX.y1 - 8; p.vy = -Math.abs(p.vy); }
      });
      // fin des dépôts en cours
      S.free = S.free.filter(p => { if (p.glide && p.glide.k >= 1) { S.top[p.glide.c] = { t: p.t, id: p.id, full: true }; S.cri++; return false; } return true; });
      S.acc += dt;
      if (S.acc > .9) {
        S.acc = 0;
        if (S.phase === 0) { // dissolution : un ion quitte le cristal
          const occ = S.top.map((s, c) => s.full && !s.pending ? c : -1).filter(c => c >= 0);
          let c = occ[Math.floor(Math.random() * occ.length)]; const mc = S.top.findIndex(s => s.id === "m" && s.full);
          if (mark && mc >= 0 && Math.random() < .35) c = mc;
          if (c != null) { const s = S.top[c]; S.top[c] = { t: s.t, full: false }; S.free.push({ id: s.id, t: s.t, x: BOX.x0 + (c + .5) * SLOT, y: BOX.y1 + 6, vx: (Math.random() - .5) * 30, vy: -55 }); S.dis++; }
          S.phase = 1;
        } else { // cristallisation : un ion de la solution se dépose sur une place libre
          const empty = S.top.map((s, c) => !s.full && !s.pending ? c : -1).filter(c => c >= 0);
          if (empty.length) {
            const c = empty[Math.floor(Math.random() * empty.length)]; const t = S.top[c].t;
            let cands = S.free.filter(p => p.t === t && !p.glide);
            const mk = cands.find(p => p.id === "m"); let p = mk && mark && Math.random() < .35 ? mk : cands[Math.floor(Math.random() * cands.length)];
            if (p) { S.top[c] = { t, full: false, pending: true }; p.glide = { c, k: 0, x0: p.x, y0: p.y, x1: BOX.x0 + (c + .5) * SLOT, y1: BOX.y1 + 14 }; }
          }
          S.phase = 0;
        }
      }
      setF(f => f + 1);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [run, slow, mark, view]);
  const S = sim.current;
  return <Fig controls={<>
    <div className="seg" role="group" aria-label="Niveau d’observation"><button className={view === "macro" ? "on" : ""} onClick={() => setView("macro")}>Niveau macroscopique</button><button className={view === "micro" ? "on" : ""} onClick={() => setView("micro")}>Niveau microscopique</button></div>
    {view === "micro" && <><button className="btn small" onClick={() => setRun(r => !r)}><Icon n={run ? "pause" : "play"} />{run ? "Pause" : "Lancer"}</button>
      <label className="chk small"><input type="checkbox" checked={slow} onChange={e => setSlow(e.target.checked)} /><span>Ralenti</span></label>
      <label className="chk small"><input type="checkbox" checked={mark} onChange={e => setMark(e.target.checked)} /><span>Suivre un ion marqué (cercle jaune)</span></label></>}
  </>} caption="Dans la solution saturée avec excès, les ions et les molécules d’eau bougent sans arrêt. Des ions quittent le cristal (dissolution) pendant que d’autres s’y déposent (cristallisation), au même rythme.">
    <svg viewBox="0 0 600 260" role="img" aria-label="Modèle dynamique de l’équilibre de dissolution">
      <Defs />
      <Beaker x={40} y={40} w={170} h={170} level={.78} fill={orange(.75)}><Crystals x={40} y={210} w={170} mass={14} /></Beaker>
      <rect x={150} y={176} width={26} height={26} fill="none" stroke="var(--accent-strong)" strokeWidth={2} strokeDasharray="4 3" />
      {view === "micro" ? <>
        <path d="M176 176 L290 34 M176 202 L290 224" stroke="var(--accent-strong)" strokeWidth={1} strokeDasharray="4 3" fill="none" />
        <rect x={BOX.x0} y={BOX.y0} width={BOX.x1 - BOX.x0} height={190} fill={orange(.15)} stroke="var(--accent-strong)" strokeWidth={2} />
        {[1, 2].map(r => Array.from({ length: COLS }, (_, c) => <IonG key={r + "-" + c} t={slotType(c)} x={BOX.x0 + (c + .5) * SLOT} y={BOX.y1 + 14 + r * 12} />))}
        <rect x={BOX.x0} y={BOX.y1 + 4} width={BOX.x1 - BOX.x0} height={38} fill="rgba(160,64,0,.15)" />
        {S.top.map((s, c) => s.full ? <IonG key={"t" + c} t={s.t} x={BOX.x0 + (c + .5) * SLOT} y={BOX.y1 + 14} m={s.id === "m"} mark={mark} /> : null)}
        {S.free.map(p => <IonG key={p.id} t={p.t} x={p.x} y={p.y} m={p.id === "m"} mark={mark} />)}
        <text x={BOX.x0 + 6} y={BOX.y1 + 52} fontSize={11.5} className="axis">surface du cristal</text>
      </> : <g fontSize={14}><text x={300} y={90} fontWeight={700}>Au niveau macroscopique</text><text x={300} y={118}>La couleur ne change pas.</text><text x={300} y={142}>La masse de solide ne change pas.</text><text x={300} y={166}>Rien ne semble se passer…</text><text x={300} y={200} fill="var(--accent-strong)" fontWeight={600}>Passe au niveau microscopique !</text></g>}
    </svg>
    {view === "micro" && <div className="grid2 small">
      <div className="barl" style={{ borderColor: "#e67e22" }}><b>Dissolution (le cristal perd des ions)</b><span><F>{"{K2Cr2O7(s)} → 2 {K^+(aq)} + {Cr2O7^2-(aq)}"}</F></span><span>Ions partis : <b>{S.dis}</b></span></div>
      <div className="barl" style={{ borderColor: "#8e44ad" }}><b>Cristallisation (le cristal gagne des ions)</b><span><F>{"2 {K^+(aq)} + {Cr2O7^2-(aq)} → {K2Cr2O7(s)}"}</F></span><span>Ions déposés : <b>{S.cri}</b></span></div>
    </div>}
    {view === "micro" && <p className="small muted">Les deux compteurs avancent au même rythme : les deux réactions inverses ont la même vitesse. Le cristal change de forme (les ions ne reviennent pas à la même place), mais sa masse ne change pas. <span className="key"><i style={{ background: "#8e44ad" }} />ion potassium</span><span className="key"><i style={{ background: "#e67e22" }} />ion dichromate</span></p>}
  </Fig>;
}

// ================= Solution saturée avec excès (schéma à légender) =================
export const FLACON = {
  vb: [560, 300], alt: "Solution saturée avec excès de dichromate de potassium", fs: 13.5,
  draw: () => <g>
    <path d="M205 70 V120 L130 270 H330 L255 120 V70" fill="none" stroke="var(--muted)" strokeWidth={2.4} />
    <path d="M168 195 H292 L330 270 H130 Z" fill={orange(.75)} />
    <rect x={198} y={52} width={64} height={22} rx={4} fill="#7f8c8d" />
    {[[180, 215], [215, 230], [250, 210], [275, 240], [200, 248], [235, 250]].map(([x, y], k) => <g key={k}>{k % 3 === 2 ? <g transform={`translate(${x} ${y})`}><circle cx={-4} r={6} fill="#d35400" /><circle cx={4} r={6} fill="#d35400" /></g> : <circle cx={x} cy={y} r={5} fill="#8e44ad" />}</g>)}
    <path d="M140 270 l8 -12 l10 4 l9 -10 l12 8 l10 -6 l12 9 l14 -7 l10 8 l13 -9 l12 10 l11 -6 l14 8 l12 -7 l10 10 l14 -8 l12 11 h-163 z" fill="#e67e22" stroke="#a04000" strokeWidth={1.2} />
  </g>,
  items: [
    { id: "bouchon", name: "bouchon : système isolé", p: [230, 60], l: [300, 40], a: "start" },
    { id: "solution", name: "solution saturée", p: [295, 205], l: [345, 185], a: "start" },
    { id: "k", name: "ions potassium", p: [180, 215], l: [95, 185], a: "end" },
    { id: "d", name: "ions dichromate", p: [275, 240], l: [345, 230], a: "start" },
    { id: "solide", name: "dichromate de potassium solide", p: [230, 266], l: [230, 293], a: "middle" },
  ],
};
