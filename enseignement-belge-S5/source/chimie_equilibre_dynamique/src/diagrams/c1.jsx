import React, { useState } from "react";
import { Fig, StepNav, useStep, Defs, CT, EqSvg } from "./common.jsx";
import { T, F } from "../ui.jsx";

// ---------- éléments de verrerie ----------
// Tube à essais : x = gauche, y = haut, w = largeur, h = hauteur ; level = hauteur du liquide (0-1)
export function Tube({ x, y, w = 44, h = 190, level = .5, color = "rgba(160,200,230,.35)", children, label, lfs = 13 }) {
  const r = w / 2, ly = y + h - level * (h - 8);
  const clip = "tube" + Math.round(x) + "_" + Math.round(y);
  const shape = `M${x} ${y} V${y + h - r} A${r} ${r} 0 0 0 ${x + w} ${y + h - r} V${y}`;
  return <g>
    <defs><clipPath id={clip}><path d={shape + " Z"} /></clipPath></defs>
    <g clipPath={`url(#${clip})`}>
      <rect x={x - 2} y={ly} width={w + 4} height={h} fill={color} style={{ transition: "fill .6s, y .6s" }} />
      {children}
    </g>
    <path d={shape} fill="none" stroke="var(--muted)" strokeWidth={2} />
    <path d={`M${x - 4} ${y} H${x + w + 4}`} stroke="var(--muted)" strokeWidth={2} />
    {label && <text x={x + w / 2} y={y + h + 20} textAnchor="middle" fontSize={lfs} fontWeight={600}>{label}</text>}
  </g>;
}
// Bulles qui montent (effervescence)
export function Bubbles({ x, y, w, h, n = 10, on = true }) {
  if (!on) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const bx = x + ((i * 37) % 100) / 100 * w; const r = 2 + (i % 3); return <circle key={i} cx={bx} cy={y + h} r={r} className="bub" style={{ animationDelay: (i * .23) % 1.6 + "s", "--rise": -h + "px" }} fill="rgba(255,255,255,.85)" stroke="rgba(120,140,160,.8)" strokeWidth={.8} />; })}</g>;
}
const Ribbon = ({ x, y, len = 50, op = 1 }) => <path d={`M${x} ${y} l6 ${len * .2} l-6 ${len * .2} l6 ${len * .2} l-6 ${len * .2} l6 ${len * .2}`} fill="none" stroke="#8f979e" strokeWidth={5} strokeLinejoin="round" opacity={op} style={{ transition: "opacity .8s" }} />;

// ================= Expérience 1 : magnésium + acide chlorhydrique =================
const STEPS_MG = [
  { t: "Le tube d’acide chlorhydrique", d: "On remplit à moitié un tube à essais avec de l’acide chlorhydrique (environ 1 mol/L). La solution est incolore." },
  { t: "On introduit le magnésium", d: "On ajoute un petit morceau de ruban de magnésium (environ 2 cm). Une vive effervescence apparaît : un gaz se dégage." },
  { t: "On teste le gaz", d: "On recueille le gaz dans un tube retourné et on approche une allumette enflammée : on entend un petit « pop ». Le gaz est du dihydrogène {H2}." },
  { t: "Le magnésium a disparu", d: "Après quelques minutes, le magnésium a complètement disparu et l’effervescence s’arrête : la réaction est terminée." },
  { t: "On ajoute un 2e morceau de magnésium", d: "La réaction redémarre : nouvelle effervescence. Il restait donc de l’acide chlorhydrique dans le tube. L’acide était en excès." },
  { t: "Conclusion", d: "Un des réactifs, le magnésium, a réagi complètement : la réaction est complète. On ne peut pas reformer le magnésium à partir des produits : elle est aussi irréversible." },
];
export function MgHcl() {
  const [i, setI] = useStep(STEPS_MG.length);
  const ribbon = i === 1 || i === 2 || i === 4 || i === 5 ? 1 : 0;
  const bubbles = i === 1 || i === 2 || i === 4;
  const mg = [1, .55, .35, 0, .6, 0][i]; const hcl = [1, .85, .78, .7, .55, .45][i];
  return <Fig caption="Expérience n° 1 du manuel : réaction du magnésium avec l’acide chlorhydrique. Suis les étapes et observe les quantités de réactifs à droite.">
    <svg viewBox="0 0 600 300" role="img" aria-label="Tube à essais : magnésium dans l’acide chlorhydrique">
      <Defs />
      {i === 2 && <g>
        <path d="M150 25 V95 A22 22 0 0 0 194 95 V25" transform="rotate(180 172 60)" fill="rgba(255,255,255,.4)" stroke="var(--muted)" strokeWidth={2} />
        <g transform="translate(100 20) rotate(-25)"><rect x={0} y={0} width={46} height={4} rx={2} fill="#c49a6c" /><path d="M46 2 q10 -10 6 -18 q-2 8 -8 6 q4 -6 2 -10 q-6 6 -4 14 z" fill="#f39c12" /></g>
        <text x={110} y={14} fontSize={18} fontWeight={700} fill="#c0392b" className="halo">Pop !</text>
      </g>}
      <Tube x={150} y={i === 2 ? 100 : 60} w={44} h={190} level={.5} color="rgba(170,205,235,.45)" label="acide chlorhydrique">
        {ribbon ? <Ribbon x={168} y={(i === 2 ? 100 : 60) + 128} len={40} op={ribbon} /> : null}
        <Bubbles x={152} y={(i === 2 ? 100 : 60) + 95} w={40} h={80} n={12} on={bubbles} />
      </Tube>
      {i === 0 && <g><Ribbon x={250} y={150} len={60} /><text x={262} y={228} fontSize={13}>ruban de magnésium</text></g>}
      {i === 5 && <EqSvg s="{Mg(s)} + {2HCl(aq)} -> {MgCl2(aq)} + {H2(g)}" x={175} y={40} fs={16} />}
      <g transform="translate(360 40)">
        <text x={100} y={0} textAnchor="middle" fontSize={14} fontWeight={700}>Quantité de réactif dans le tube</text>
        {[["Mg", mg, "#8f979e"], ["HCl", hcl, "#3498db"]].map(([f, v, c], k) => <g key={f} transform={`translate(${30 + k * 110} 20)`}>
          <rect x={0} y={0} width={60} height={180} fill="var(--alt)" stroke="var(--border)" />
          <rect x={0} y={180 - 180 * v} width={60} height={180 * v} fill={c} style={{ transition: "all .6s" }} />
          <CT f={f} x={30} y={205} fs={15} fontWeight={700} />
          {v === 0 && <text x={30} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill="#c0392b">0 : tout a réagi</text>}
        </g>)}
      </g>
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_MG} />
  </Fig>;
}

// ================= Expérience 2 : ions fer(III) + ions thiocyanate =================
const COL = { fe: "#f1c40f", scn: "rgba(200,225,240,.35)", temoin: "#d35400", plus: "#a5160f" };
export function FeScn() {
  const [mix, setMix] = useState(false);
  const [t2, setT2] = useState(false);
  const [t3, setT3] = useState(false);
  const [hyp, setHyp] = useState(false);
  const [micro, setMicro] = useState(false);
  const reset = () => { setMix(false); setT2(false); setT3(false); };
  const msg = !mix ? "Clique sur « Mélanger » : on verse 2 mL de chaque solution dans un erlenmeyer contenant environ 150 mL d’eau, puis on répartit la solution dans trois tubes." :
    hyp ? "Si la réaction était complète (quantités égales d’ions), il ne resterait plus ni {Fe^3+} ni {SCN^-} : ajouter l’un ou l’autre ne changerait pas la couleur rouge. Or on observe le contraire !" :
      t2 && t3 ? "Les deux tubes sont plus rouges que le témoin. Il restait des ions {SCN^-} ET des ions {Fe^3+} libres : aucun réactif n’a réagi complètement. La réaction est incomplète." :
        t2 ? "Le tube 2 est devenu plus rouge que le témoin : il s’est formé davantage d’ions {FeSCN^2+}. Il restait donc des ions {SCN^-} libres dans la solution." :
          t3 ? "Le tube 3 est devenu plus rouge que le témoin : il s’est formé davantage d’ions {FeSCN^2+}. Il restait donc des ions {Fe^3+} libres dans la solution." :
            "La solution initiale est rouge orangé : des ions {FeSCN^2+} se sont formés. Le tube 1 sert de témoin de coloration. Ajoute maintenant des réactifs dans les tubes 2 et 3.";
  const c2 = !mix ? "transparent" : hyp ? COL.temoin : t2 ? COL.plus : COL.temoin;
  const c3 = !mix ? "transparent" : hyp ? COL.temoin : t3 ? COL.plus : COL.temoin;
  return <Fig controls={<>
    {!mix ? <button className="btn small primary" onClick={() => setMix(true)}>Mélanger et répartir</button> : <>
      <button className={"btn small" + (t2 ? " on" : "")} onClick={() => setT2(true)} disabled={t2}><F>{"Ajouter 3 mL de {Fe(NO3)3} au tube 2"}</F></button>
      <button className={"btn small" + (t3 ? " on" : "")} onClick={() => setT3(true)} disabled={t3}><F>{"Ajouter 3 mL de {NH4SCN} au tube 3"}</F></button>
      <button className="btn small ghost" onClick={reset}>Recommencer</button></>}
    <label className="chk small"><input type="checkbox" checked={hyp} onChange={e => setHyp(e.target.checked)} /><span>Et si la réaction était complète ?</span></label>
    <label className="chk small"><input type="checkbox" checked={micro} onChange={e => setMicro(e.target.checked)} /><span>Voir les ions (microscopique)</span></label>
  </>} caption="Expérience n° 2 du manuel : réaction entre le nitrate de fer(III) (jaune) et le thiocyanate d’ammonium (incolore). Le tube 1 est le témoin de coloration.">
    <svg viewBox="0 0 640 300" role="img" aria-label="Flacons et tubes : réaction entre les ions fer(III) et thiocyanate">
      <Defs />
      <g transform="translate(10 40)">
        <rect x={10} y={40} width={60} height={110} rx={6} fill={COL.fe} opacity={.75} stroke="var(--muted)" /><rect x={25} y={22} width={30} height={20} fill="var(--muted)" />
        <CT f="Fe(NO3)3" x={40} y={175} fs={13} fontWeight={700} /><text x={40} y={192} textAnchor="middle" fontSize={11} className="axis">jaune</text>
        <rect x={90} y={40} width={60} height={110} rx={6} fill="rgba(200,225,240,.5)" stroke="var(--muted)" /><rect x={105} y={22} width={30} height={20} fill="var(--muted)" />
        <CT f="NH4SCN" x={120} y={175} fs={13} fontWeight={700} /><text x={120} y={192} textAnchor="middle" fontSize={11} className="axis">incolore</text>
      </g>
      <path d="M180 140 h30" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" />
      {[0, 1, 2].map(k => { const x = 260 + k * 120; const col = k === 0 ? (mix ? COL.temoin : "transparent") : k === 1 ? c2 : c3; return <g key={k}>
        <Tube x={x} y={70} w={46} h={180} level={k === 0 ? .45 : (k === 1 && t2) || (k === 2 && t3) ? .62 : .45} color={col} label={"tube " + (k + 1)} />
        {k === 0 ? <text x={x + 23} y={58} textAnchor="middle" fontSize={12} fontWeight={600} className="axis">témoin</text> : ((k === 1 && t2) || (k === 2 && t3)) ? <CT f={k === 1 ? "+ Fe^3+" : "+ SCN^-"} x={x + 23} y={58} fs={13} fontWeight={600} /> : null}
      </g>; })}
    </svg>
    {micro && mix && <Micro state={hyp ? "complet" : "temoin"} t2={t2 && !hyp} t3={t3 && !hyp} />}
    <div className={"feedback " + (hyp ? "ko" : mix && (t2 || t3) ? "ok" : "info")}><T as="span">{msg}</T></div>
  </Fig>;
}
// Vue microscopique de la solution témoin (ions qui coexistent)
function Micro({ state, t2, t3 }) {
  const pts = (n, seed) => Array.from({ length: n }, (_, i) => [((i * 53 + seed * 31) % 97) / 97, ((i * 29 + seed * 17) % 89) / 89]);
  const nFe = state === "complet" ? 0 : t3 ? 2 : t2 ? 6 : 4, nScn = state === "complet" ? 0 : t2 ? 2 : t3 ? 6 : 4, nC = state === "complet" ? 8 : t2 || t3 ? 9 : 7;
  const Box = ({ x, title }) => <g transform={`translate(${x} 0)`}>
    <rect x={0} y={18} width={190} height={120} rx={6} fill="var(--alt)" stroke="var(--border)" />
    <text x={95} y={12} textAnchor="middle" fontSize={12} fontWeight={700}>{title}</text>
  </g>;
  return <div className="diagram"><svg viewBox="0 0 600 170" role="img" aria-label="Ions dans la solution">
    <Box x={10} title={state === "complet" ? "si la réaction était complète" : "dans la solution (réalité)"} />
    {pts(nFe, 1).map(([a, b], i) => <circle key={"f" + i} cx={22 + a * 166} cy={30 + b * 96} r={7} fill={COL.fe} stroke="#9a7d0a" />)}
    {pts(nScn, 2).map(([a, b], i) => <g key={"s" + i}><circle cx={22 + b * 166} cy={30 + a * 96} r={6} fill="#ecf0f1" stroke="#7f8c8d" /></g>)}
    {pts(nC, 3).map(([a, b], i) => <g key={"c" + i} transform={`translate(${24 + ((a + .5) % 1) * 160} ${32 + ((b + .3) % 1) * 92})`}><circle r={7} fill="#c0392b" /><circle cx={9} r={5.5} fill="#e57373" /></g>)}
    <g transform="translate(230 30)" fontSize={13}>
      <circle cx={8} cy={0} r={7} fill={COL.fe} stroke="#9a7d0a" /><CT f="Fe^3+" x={24} y={5} anchor="start" fs={13} /><text x={70} y={5}>ion fer(III), jaune</text>
      <circle cx={8} cy={30} r={6} fill="#ecf0f1" stroke="#7f8c8d" /><CT f="SCN^-" x={24} y={35} anchor="start" fs={13} /><text x={70} y={35}>ion thiocyanate, incolore</text>
      <g transform="translate(6 60)"><circle r={7} fill="#c0392b" /><circle cx={9} r={5.5} fill="#e57373" /></g><CT f="FeSCN^2+" x={24} y={65} anchor="start" fs={13} /><text x={92} y={65}>ion qui colore en rouge</text>
      <text x={0} y={100} fontSize={12.5} fontWeight={600} fill={state === "complet" ? "#c0392b" : "var(--pos-strong)"}>{state === "complet" ? "Il ne resterait plus aucun réactif." : "Les réactifs et le produit coexistent."}</text>
    </g>
  </svg></div>;
}

// ================= Avant / après : réaction complète ou incomplète (particules) =================
const CASES = {
  fes: { t: "Fe + S → FeS", eq: "{Fe(s)} + {S(s)} -> {FeS(s)}", type: "complète", r: [["Fe", 6, "#7f8c8d"], ["S", 6, "#f4d03f"]], after: { r: [0, 0], p: 6 }, prod: ["FeS", "#5d6d7e"],
    expl: "Les deux réactifs ont complètement réagi : 6 Fe + 6 S donnent 6 FeS. Au moins un réactif a disparu : la réaction est complète." },
  mg: { t: "Mg + 2 HCl → MgCl₂ + H₂", eq: "{Mg(s)} + {2HCl(aq)} -> {MgCl2(aq)} + {H2(g)}", type: "complète", r: [["Mg", 3, "#95a5a6"], ["HCl", 10, "#5dade2"]], after: { r: [0, 4], p: 3 }, prod: ["MgCl₂ + H₂", "#48c9b0"],
    expl: "Tout le magnésium a disparu (3 Mg ont réagi avec 6 HCl) mais il reste 4 HCl, en excès. Il suffit qu’UN réactif ait complètement réagi : la réaction est complète." },
  hi: { t: "H₂ + I₂ → 2 HI", eq: "{H2(g)} + {I2(g)} -> {2HI(g)}", type: "incomplète", r: [["H₂", 5, "#d6eaf8"], ["I₂", 5, "#7d3c98"]], after: { r: [1, 1], p: 8 }, prod: ["HI", "#bb8fce"],
    expl: "Au départ, 5 H₂ et 5 I₂. À la fin, il reste 1 H₂ et 1 I₂ : aucun réactif n’a complètement réagi, alors que la réaction est terminée. La réaction est incomplète." },
};
export function AvantApres({ cas: cas0 = "fes" }) {
  const [cas, setCas] = useState(cas0);
  const [after, setAfter] = useState(false);
  const C = CASES[cas];
  const items = [];
  if (!after) C.r.forEach(([f, n, c], k) => { for (let i = 0; i < n; i++) items.push({ f, c, k }); });
  else { C.r.forEach(([f, , c], k) => { for (let i = 0; i < C.after.r[k]; i++) items.push({ f, c, k }); }); for (let i = 0; i < C.after.p; i++) items.push({ f: C.prod[0], c: C.prod[1], k: 9 }); }
  return <Fig controls={<>
    <div className="seg wrap" role="group" aria-label="Réaction">{Object.entries(CASES).map(([k, v]) => <button key={k} className={cas === k ? "on" : ""} onClick={() => { setCas(k); setAfter(false); }}>{v.t}</button>)}</div>
    <div className="seg" role="group" aria-label="Moment"><button className={!after ? "on" : ""} onClick={() => setAfter(false)}>Avant</button><button className={after ? "on" : ""} onClick={() => setAfter(true)}>Après (réaction terminée)</button></div>
  </>} caption="Modèle particulaire (chaque particule représente un grand nombre d’entités). Compare les réactifs restants avant et après la réaction.">
    <svg viewBox="0 0 600 250" role="img" aria-label={"Particules avant et après la réaction " + C.t}>
      <Defs />
      <EqSvg s={C.eq} x={300} y={26} fs={17} />
      <rect x={20} y={45} width={360} height={190} rx={8} fill="var(--alt)" stroke="var(--border)" />
      {items.map((it, i) => { const col = i % 8, row = Math.floor(i / 8); return <g key={cas + after + i} transform={`translate(${50 + col * 42} ${75 + row * 40})`} className="pop-in">
        {it.k === 9 && C.prod[0].length > 2 ? <><circle r={13} fill={it.c} stroke="rgba(0,0,0,.25)" /><circle cx={11} cy={-6} r={7} fill="#f8c471" stroke="rgba(0,0,0,.25)" /></> : <circle r={13} fill={it.c} stroke="rgba(0,0,0,.3)" />}
        <text y={4} textAnchor="middle" fontSize={9.5} fontWeight={700} className="nostroke">{it.f}</text>
      </g>; })}
      <g transform="translate(400 60)" fontSize={13.5}>
        <text fontWeight={700}>{after ? "Après la réaction" : "Avant la réaction"}</text>
        {C.r.map(([f, n], k) => <text key={k} y={28 + k * 24}>{f} : {after ? C.after.r[k] : n} {after && C.after.r[k] === 0 ? "→ a réagi complètement" : ""}</text>)}
        {after && <text y={28 + C.r.length * 24}>{C.prod[0]} : {C.after.p}</text>}
        {after && <text y={110} fontWeight={700} fill={C.type === "complète" ? "var(--pos-strong)" : "#b05f00"}>Réaction {C.type}</text>}
      </g>
    </svg>
    {after && <div className="feedback info"><T as="span">{C.expl}</T></div>}
  </Fig>;
}

// ================= Le matériel (schéma à légender) =================
export const MATERIEL = {
  vb: [640, 300], alt: "Matériel de laboratoire", fs: 13.5,
  draw: () => <g>
    {/* porte-tubes */}
    <rect x={30} y={170} width={150} height={14} fill="#b9a27a" stroke="#7d6b4b" /><rect x={30} y={240} width={150} height={10} fill="#b9a27a" stroke="#7d6b4b" />
    <rect x={34} y={184} width={6} height={56} fill="#b9a27a" /><rect x={170} y={184} width={6} height={56} fill="#b9a27a" />
    {[0, 1, 2].map(k => <path key={k} d={`M${55 + k * 42} 110 V225 a10 10 0 0 0 20 0 V110`} fill="rgba(200,225,240,.35)" stroke="var(--muted)" strokeWidth={1.8} />)}
    {/* erlenmeyer */}
    <path d="M250 110 V150 L215 240 H325 L290 150 V110" fill="rgba(200,225,240,.25)" stroke="var(--muted)" strokeWidth={2} /><path d="M228 210 H312 L325 240 H215 Z" fill="rgba(170,205,235,.5)" />
    {/* pipette graduée + poire */}
    <line x1={400} y1={60} x2={400} y2={250} stroke="var(--muted)" strokeWidth={5} /><line x1={400} y1={250} x2={400} y2={262} stroke="var(--muted)" strokeWidth={2} />
    {Array.from({ length: 10 }, (_, k) => <line key={k} x1={397} x2={403} y1={90 + k * 15} y2={90 + k * 15} stroke="var(--view)" strokeWidth={1} />)}
    <ellipse cx={400} cy={40} rx={16} ry={22} fill="#c0392b" /><rect x={396} y={58} width={8} height={10} fill="#922b21" />
    {/* pince en bois */}
    <g transform="translate(470 160) rotate(-20)"><rect x={0} y={0} width={110} height={10} rx={3} fill="#c49a6c" /><rect x={0} y={12} width={110} height={10} rx={3} fill="#c49a6c" /><rect x={70} y={4} width={14} height={14} fill="#95a5a6" /></g>
    {/* allumettes */}
    <rect x={520} y={230} width={70} height={36} rx={3} fill="#e74c3c" stroke="#922b21" /><rect x={530} y={238} width={50} height={20} fill="#f5cba7" />
  </g>,
  items: [
    { id: "tube", name: "tube à essais", p: [96, 150], l: [96, 60], a: "middle" },
    { id: "porte", name: "porte-tubes", p: [110, 245], l: [110, 285], a: "middle" },
    { id: "erlen", name: "erlenmeyer", p: [270, 200], l: [270, 80], a: "middle" },
    { id: "pipette", name: "pipette graduée", p: [400, 160], l: [455, 110], a: "start" },
    { id: "poire", name: "poire à pipeter", p: [400, 38], l: [440, 30], a: "start" },
    { id: "pince", name: "pince pour tube à essais", p: [520, 150], l: [530, 110], a: "middle" },
    { id: "allumettes", name: "allumettes", p: [555, 248], l: [555, 290], a: "middle" },
  ],
};
