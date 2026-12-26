import React, { useState, useMemo } from "react";
import { useApp, T, F, Icon, Box } from "../ui.jsx";
import { Fig, Defs, CT } from "../diagrams/common.jsx";
import { AdvTable } from "../diagrams/index.jsx";
import { Builder } from "../diagrams/e2.jsx";
import { eqABC, n2 } from "../diagrams/e1.jsx";
import { usePersist } from "../store.js";
import { RX, eqTxt, exprTxt, inK } from "../content/reactions.js";
import { parseSci, near, fmtSig, plain } from "../chem.js";

const HINT = "Tu peux écrire 0,0014 ou 1,4·10^-3 (ou 1,4e-3).";
const Num = ({ v, set, ok, checked, lab, w = "6.2rem" }) => <input type="text" value={v ?? ""} onChange={e => set(e.target.value)} aria-label={lab} style={{ width: w, borderColor: checked ? (ok ? "var(--pos)" : "var(--neg)") : undefined, background: checked ? (ok ? "var(--pos-bg)" : "var(--neg-bg)") : undefined }} />;

// ================= Onglet 1 : déterminer Kc par colorimétrie =================
const K = 310, S_FE = 1.00e-2, S_SCN = 5.00e-3, VT = 20;
function Mesure() {
  const [vf, setVf] = useState(4), [vs, setVs] = useState(8); const [step, setStep] = useState(0);
  const [rep, setRep] = useState({}); const [chk, setChk] = useState(false); const [res, setRes] = usePersist("labo_mes", []); const [concl, setConcl] = useState(null);
  const cf = S_FE * vf / VT, cs = S_SCN * vs / VT; const bruit = 1 + (((vf * 7 + vs * 13) % 9) - 4) / 800;
  const y = +(eqABC(K, cf, cs) * bruit).toPrecision(3); const A = cf - y, B = cs - y, Kx = y / (A * B); // la « mesure » a une petite incertitude
  const op = Math.min(.95, .1 + y * 700);
  const good = { cf: near(parseSci(rep.cf), cf, null, .01), cs: near(parseSci(rep.cs), cs, null, .01), a: near(parseSci(rep.a), A, null, .02), b: near(parseSci(rep.b), B, null, .02), k: near(parseSci(rep.k), Kx, null, .05) };
  const all = Object.values(good).every(Boolean); const can = ["cf", "cs", "a", "b", "k"].every(k => rep[k]);
  const reset = () => { setStep(0); setRep({}); setChk(false); }; const chg = f => v => { f(v); reset(); };
  const put = k => v => { setRep(r => ({ ...r, [k]: v })); setChk(false); };
  const done = new Set(res.map(r => r.vf + "-" + r.vs));
  const W = 20 - vf - vs; const h = v => v * 6.4;
  const row = (k, lab, exp) => <div className="mq" key={k}><div className="row" style={{ justifyContent: "space-between" }}><span><F>{lab}</F></span><Num v={rep[k]} set={put(k)} ok={good[k]} checked={chk} lab={plain(lab)} /></div>{chk && !good[k] && <span className="small" style={{ color: "var(--pos-strong)" }}><F>{exp}</F></span>}</div>;
  return <>
    <div className="lesson">
      <div className="text">
        <h2>But : mesurer {"K"}<sub>c</sub> de trois mélanges différents</h2>
        <div className="eqline"><F>{eqTxt(RX.fescn)}</F></div>
        <T>Seul l’ion {"{FeSCN^2+}"} est rouge. Plus la solution est rouge, plus il y en a : un **colorimètre** compare la couleur à celle de solutions connues et donne directement [{"{FeSCN^2+}"}] à l’équilibre.</T>
        <Box kind="methode" label="Mode opératoire"><ol className="clean">
          <T as="li">Choisis les volumes des deux solutions. L’eau complète jusqu’à 20,0 mL.</T>
          <T as="li">Mélange et attends que la couleur ne change plus.</T>
          <T as="li">Mesure la couleur au colorimètre.</T>
          <T as="li">Complète la fiche de calcul, puis recommence avec deux autres mélanges.</T></ol></Box>
        <div className="row" style={{ alignItems: "stretch" }}>
          <label className="ctl" style={{ flex: "1 1 11rem" }}><span><F>{"{Fe^3+} à 1,00·10⁻² mol/L : "}</F><b>{n2(vf, 1)} mL</b></span><input type="range" min={2} max={10} value={vf} onChange={e => chg(setVf)(+e.target.value)} aria-label="Volume de solution de fer(III)" /></label>
          <label className="ctl" style={{ flex: "1 1 11rem" }}><span><F>{"{SCN^-} à 5,00·10⁻³ mol/L : "}</F><b>{n2(vs, 1)} mL</b></span><input type="range" min={2} max={10} value={vs} onChange={e => chg(setVs)(+e.target.value)} aria-label="Volume de solution de thiocyanate" /></label>
        </div>
        <div className="row">{step === 0 ? <button className="btn primary" onClick={() => setStep(1)}><Icon n="flask" />Mélanger</button> : step === 1 ? <button className="btn primary" onClick={() => setStep(2)}><Icon n="eye" />Mesurer au colorimètre</button> : <span className="tag ok">Mesure faite : complète la fiche</span>}{step > 0 && <button className="btn ghost" onClick={reset}><Icon n="reset" />Recommencer</button>}</div>
      </div>
      <div className="visual"><Fig caption="Eau ajoutée pour que tous les mélanges aient le même volume total : 20,0 mL.">
        <svg viewBox="0 0 440 230" role="img" aria-label="Éprouvettes, tube de mélange et colorimètre">
          <Defs />
          {[["Fe^3+", vf, "#f4d03f", 50], ["SCN^-", vs, "#dfe6e9", 120], ["H2O(l)", W, "#aed6f1", 190]].map(([t, v, c, x]) => { const vv = step === 0 ? v : 0; return <g key={t}><rect x={x - 18} y={186 - h(vv)} width={36} height={h(vv)} fill={c} opacity={.85} /><path d={`M${x - 20} 48 V186 H${x + 20} V48`} fill="none" stroke="var(--text)" strokeWidth={2} /><CT f={t} x={x} y={208} fs={13} /><text x={x} y={40} textAnchor="middle" fontSize={12}>{n2(v, 1)} mL</text></g>; })}
          <path d="M224 118 H262" stroke="var(--muted)" strokeWidth={2.4} markerEnd="url(#ah)" />
          <rect x={278} y={186 - (step ? 128 : 0)} width={44} height={step ? 128 : 0} fill="#b0190f" opacity={op} style={{ transition: "all .6s" }} /><path d="M276 40 V186 Q276 192 282 192 H318 Q324 192 324 186 V40" fill="none" stroke="var(--text)" strokeWidth={2} /><text x={300} y={212} textAnchor="middle" fontSize={12.5}>mélange</text>
          <rect x={346} y={84} width={86} height={74} rx={5} fill="var(--alt)" stroke="var(--text)" strokeWidth={1.8} /><rect x={353} y={92} width={72} height={30} rx={3} fill="#1b2631" /><text x={389} y={112} textAnchor="middle" fontSize={12.5} fontWeight={700} style={{ fill: "#58d68d" }}>{step === 2 ? plain(fmtSig(y)) : "– – –"}</text><text x={389} y={148} textAnchor="middle" fontSize={11.5}>colorimètre</text>
        </svg>
        {step === 2 && <div className="formule hl"><F>{"[{FeSCN^2+}] = " + fmtSig(y) + " mol/L"}</F></div>}
        {step === 1 && <div className="feedback info">La solution rougit, puis la couleur se stabilise : l’équilibre est atteint.</div>}
      </Fig></div>
    </div>
    {step === 2 && <div className="card"><h2>Fiche de calcul</h2>
      <div className="stack" style={{ gap: ".45rem" }}>
        {row("cf", "{C_Fe^3+} après mélange (mol/L)", "1,00·10⁻² · " + n2(vf, 1) + " / 20,0 = " + fmtSig(cf))}
        {row("cs", "{C_SCN^-} après mélange (mol/L)", "5,00·10⁻³ · " + n2(vs, 1) + " / 20,0 = " + fmtSig(cs))}
        {row("a", "[{Fe^3+}] à l’équilibre (mol/L)", fmtSig(cf) + " − " + fmtSig(y) + " = " + fmtSig(A))}
        {row("b", "[{SCN^-}] à l’équilibre (mol/L)", fmtSig(cs) + " − " + fmtSig(y) + " = " + fmtSig(B))}
        {row("k", "{Kc}", "{Kc} = <<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>> = " + Math.round(Kx))}
      </div>
      <div className="row"><button className="btn primary" disabled={!can} onClick={() => { setChk(true); if (all && !done.has(vf + "-" + vs)) setRes(r => [...r, { vf, vs, cf, cs, y, k: Math.round(Kx) }].slice(-6)); }}>Vérifier</button><span className="small muted">{HINT}</span></div>
      {chk && <div className={"feedback " + (all ? "ok" : "ko")}><T as="span">{all ? "Tout est juste : ce mélange est ajouté à ton tableau de résultats." : "Corrige les cases rouges. Rappel : le mélange dilue chaque solution (C = c · V versé / 20,0 mL), et chaque {FeSCN^2+} formé consomme un {Fe^3+} et un {SCN^-}."}</T></div>}
    </div>}
    <div className="card"><h2>Mes résultats ({res.length} mélange{res.length > 1 ? "s" : ""}, il en faut 3)</h2>
      {res.length > 0 && <div className="tbl-wrap"><table className="adv"><thead><tr>{["Mélange", "{C_Fe^3+}", "{C_SCN^-}", "[{FeSCN^2+}]", "{Kc}"].map((x, i) => <th key={i}><F>{x}</F></th>)}</tr></thead><tbody>{res.map((r, i) => <tr key={i}><td>{i + 1}</td><td>{fmtSig(r.cf)}</td><td>{fmtSig(r.cs)}</td><td>{fmtSig(r.y)}</td><td className="hl">{r.k}</td></tr>)}</tbody></table></div>}
      {res.length < 3 ? <T>Réussis la fiche de calcul de trois mélanges différents pour débloquer la conclusion.</T> : <>
        <b>Que peux-tu conclure ?</b>
        <div className="opts">{["Kc augmente quand on met plus d’ions fer(III).", "Kc est la même pour tous les mélanges, aux incertitudes de mesure près.", "Kc est égale à la concentration du produit."].map((o, i) => <button key={i} className={"opt" + (concl != null ? (i === 1 ? " good" : i === concl ? " bad" : "") : "")} disabled={concl != null} onClick={() => setConcl(i)}><span className="k">{"ABC"[i]}</span>{o}</button>)}</div>
        {concl != null && <div className={"feedback " + (concl === 1 ? "ok" : "ko")}><T as="span">À température constante, {"{Kc}"} ne dépend pas des concentrations initiales : tu viens de le montrer avec tes propres mesures.</T></div>}
        <button className="btn" style={{ alignSelf: "flex-start" }} onClick={() => { setRes([]); setConcl(null); reset(); }}><Icon n="reset" />Tout recommencer</button></>}
    </div>
  </>;
}

// ================= Onglet 2 : générateur de problèmes =================
const pick = a => a[Math.floor(Math.random() * a.length)]; const rd = (x, d = 3) => +x.toFixed(d);
const fx = (x, d) => x.toFixed(d).replace(".", ",").replace("-", "−");
function genKc() {
  const id = pick(["hi", "so3", "n2o4", "nh3", "pcl5", "meoh", "nocl", "no2"]); const r = RX[id]; const V = pick([2, 4, 5, 10]);
  const xi = pick([.1, .15, .2, .25, .3, .4]); const R = r.R.map(([c, s]) => { const nr = rd(c * xi); const ne = pick([.2, .3, .4, .5, .6, .8]); return { s, c, ni: rd(nr + ne), nr: -nr, ne }; });
  const P = r.P.map(([c, s]) => ({ s, c, ni: 0, nr: rd(c * xi), ne: rd(c * xi) })); const all = [...R, ...P].map(o => ({ ...o, x: o.ne / V }));
  const k = P.reduce((a, o) => a * (o.ne / V) ** o.c, 1) / R.reduce((a, o) => a * (o.ne / V) ** o.c, 1);
  const donne = pick(["r", "p"]) === "r" ? { s: R[0].s, t: "il reste " + fx(R[0].ne, 2) + " mol de {" + R[0].s + "}" } : { s: P[0].s, t: "il s’est formé " + fx(P[0].ne, 2) + " mol de {" + P[0].s + "}" };
  return { type: "kc", r, V, all, k, donne };
}
function genConc() {
  const m = pick(["ab", "hi", "iso", "pcl5"]); const V = pick([1, 2, 5, 10]);
  if (m === "ab") { const r = pick([.5, .6, .8, 1.5, 2, 3, 4]); const c = pick([.1, .2, .4, .5, 1]); const x = c * r / (1 + r); return { type: "conc", V, K: rd(r * r, 4), c, eq: "{CO(g)} + {H2O(g)} ⇌ {CO2(g)} + {H2(g)}", ini: "{CO} et de {H2O}", chaque: 1, R: "[{CO}] = [{H2O}]", P: "[{CO2}] = [{H2}]", ar: c - x, ap: x, sol: ["{Kc} = <<y² // (" + fx(c, 2) + " − y)²>> : c’est un carré parfait.", "Je prends la racine carrée : " + fx(r, 1) + " = <<y // " + fx(c, 2) + " − y>>, donc y = <<" + fx(r, 1) + " · " + fx(c, 2) + " // 1 + " + fx(r, 1) + ">> = " + fmtSig(x) + " mol/L."] }; }
  if (m === "hi") { const r = pick([4, 5, 6, 7, 8]); const c = pick([.2, .4, .5, 1]); const x = c * r / (2 + r); return { type: "conc", V, K: r * r, c, eq: "{H2(g)} + {I2(g)} ⇌ 2 {HI(g)}", ini: "{H2} et de {I2}", chaque: 1, R: "[{H2}] = [{I2}]", P: "[{HI}]", ar: c - x, ap: 2 * x, sol: ["Coefficient 2 : il se forme 2y de {HI}. {Kc} = <<(2y)² // (" + fx(c, 2) + " − y)²>>, un carré parfait.", "Racine carrée : " + r + " = <<2y // " + fx(c, 2) + " − y>>, donc y = <<" + r + " · " + fx(c, 2) + " // " + (r + 2) + ">> = " + fmtSig(x) + " et [{HI}] = 2y = " + fmtSig(2 * x) + " mol/L."] }; }
  if (m === "iso") { const k = pick([.25, .5, 1.5, 3, 4, 7.94]); const c = pick([.1, .2, .4, .5, 1]); const x = c * k / (1 + k); return { type: "conc", V, K: k, c, eq: "A(g) ⇌ B(g)", ini: "A", R: "[A]", P: "[B]", ar: c - x, ap: x, sol: ["{Kc} = <<y // " + fx(c, 2) + " − y>> : équation du premier degré.", "y = <<{Kc} · " + fx(c, 2) + " // 1 + {Kc}>> = " + fmtSig(x) + " mol/L."] }; }
  const k = pick([.01, .02, .05, .1, .5, 1]); const c = pick([.2, .4, .5, 1]); const D = k * k + 4 * k * c; const x = (-k + Math.sqrt(D)) / 2;
  return { type: "conc", V, K: k, c, eq: eqTxt(RX.pcl5), ini: "{PCl5}", R: "[{PCl5}]", P: "[{PCl3}] = [{Cl2}]", ar: c - x, ap: x, sol: ["{Kc} = <<y² // " + fx(c, 2) + " − y>> : pas un carré parfait. J’obtiens y² + " + fx(k, 2) + "y − " + fmtSig(k * c) + " = 0.", "Δ = " + fmtSig(D) + " ; √Δ = " + fmtSig(Math.sqrt(D), 4) + ". Racines : " + fmtSig((-k - Math.sqrt(D)) / 2) + " (négative, à rejeter) et " + fmtSig(x) + "."] };
}
const LAB3 = [["nr", "{n_r} (mol)"], ["ne", "{n_éq} (mol)"], ["x", "[X] (mol/L)"]];
function ProbKc({ p, onOk }) {
  const [v, setV] = useState({}); const [chk, setChk] = useState(false);
  const ok = (row, j) => near(parseSci(v[row + j]), p.all[j][row], null, .012); const okK = near(parseSci(v.k), p.k, null, .04);
  const cells = LAB3.flatMap(([r]) => p.all.map((_, j) => [r, j])); const all = cells.every(([r, j]) => ok(r, j)) && okK; const can = v.k && cells.every(([r, j]) => v[r + j]);
  const S = (k, x) => { setV(o => ({ ...o, [k]: x })); setChk(false); };
  return <div className="stack">
    <T>{"Dans un récipient de " + fx(p.V, 1) + " L, on place " + p.all.filter(o => o.ni > 0).map(o => fx(o.ni, 2) + " mol de {" + o.s + "}").join(" et ") + ". À l’équilibre, " + p.donne.t + ". Complète le tableau (signes − et + dans la ligne {n_r}), puis calcule {Kc}."}</T>
    <div className="eqline big"><F>{eqTxt(p.r)}</F></div>
    <div className="tbl-wrap"><table className="adv"><thead><tr><th>V = {fx(p.V, 1)} L</th>{p.all.map((o, j) => <th key={j}><F>{(o.c > 1 ? o.c + " " : "") + "{" + o.s + "}"}</F></th>)}</tr></thead><tbody>
      <tr><td><F>{"{n_i} (mol)"}</F></td>{p.all.map((o, j) => <td key={j}>{fx(o.ni, 2)}</td>)}</tr>
      {LAB3.map(([r, l]) => <tr key={r}><td><F>{l}</F></td>{p.all.map((o, j) => <td key={j}><Num w="5.2rem" v={v[r + j]} set={x => S(r + j, x)} ok={ok(r, j)} checked={chk} lab={plain(l) + " " + o.s} />{chk && !ok(r, j) && <div className="small" style={{ color: "var(--pos-strong)" }}>{r === "nr" && o.nr > 0 ? "+" : ""}{fmtSig(o[r])}</div>}</td>)}</tr>)}</tbody></table></div>
    <div className="row"><b><F>{"{Kc} ="}</F></b><Num v={v.k} set={x => S("k", x)} ok={okK} checked={chk} lab="Kc" /><button className="btn primary" disabled={!can} onClick={() => { setChk(true); onOk(all); }}>Vérifier</button><span className="small muted">{HINT}</span></div>
    {chk && <div className="correction"><h4>{all ? "Parfait !" : "Correction"}</h4><T>{"La ligne {n_r} suit les coefficients. Ensuite {n_éq} = {n_i} + {n_r}, puis on divise par " + fx(p.V, 1) + " L."}</T><T as="div" className="formule">{"{Kc} = " + exprTxt(p.r) + " = " + fmtSig(p.k)}</T><T>{p.k > 1000 ? "{Kc} > 10³ : réaction considérée comme complète." : "{Kc} ≤ 10³ : réaction considérée comme incomplète."}</T></div>}
  </div>;
}
function ProbConc({ p, onOk }) {
  const [v, setV] = useState({}); const [chk, setChk] = useState(false); const g = { r: near(parseSci(v.r), p.ar, null, .03), p: near(parseSci(v.p), p.ap, null, .03) };
  const [aide, setAide] = useState(false); const S = (k, x) => { setV(o => ({ ...o, [k]: x })); setChk(false); };
  return <div className="stack">
    <T>{"Dans un récipient de " + fx(p.V, 1) + " L, on place " + fx(p.c * p.V, 2) + " mol " + (p.chaque ? "de chaque réactif, " : "de ") + p.ini.replace(/^(.*)$/, p.chaque ? "de $1" : "$1").replace(/^de \{CO\} et de/, "{CO} et").replace(/^de \{H2\} et de/, "{H2} et") + ". À la température de l’expérience, {Kc} = " + (p.K >= 1e-2 ? String(p.K).replace(".", ",") : fmtSig(p.K)) + ". Calcule les concentrations à l’équilibre."}</T>
    <div className="eqline big"><F>{p.eq}</F></div>
    <div className="stack" style={{ gap: ".4rem" }}>{[["r", p.R, p.ar], ["p", p.P, p.ap]].map(([k, l, a]) => <div key={k} className="row"><span style={{ minWidth: "10rem" }}><F>{l + " ="}</F></span><Num v={v[k]} set={x => S(k, x)} ok={g[k]} checked={chk} lab={plain(l)} /> mol/L{chk && !g[k] && <span className="small" style={{ color: "var(--pos-strong)" }}>{fmtSig(a)}</span>}</div>)}</div>
    <div className="row"><button className="btn primary" disabled={!v.r || !v.p} onClick={() => { setChk(true); onOk(g.r && g.p); }}>Vérifier</button><button className="btn" onClick={() => setAide(a => !a)}>{aide ? "Masquer l’aide" : "Un coup de pouce"}</button><span className="small muted">{HINT}</span></div>
    {aide && <Box kind="methode"><T>{"Commence par la concentration initiale : " + fx(p.c * p.V, 2) + " / " + fx(p.V, 1) + " = " + fx(p.c, 2) + " mol/L. Appelle y la concentration de réactif qui disparaît, puis écris {Kc} avec y."}</T></Box>}
    {chk && <div className="correction"><h4>{g.r && g.p ? "Parfait !" : "Correction"}</h4><T>{"Concentration initiale : " + fx(p.c * p.V, 2) + " / " + fx(p.V, 1) + " = " + fx(p.c, 2) + " mol/L. J’appelle y la concentration de réactif qui disparaît."}</T>{p.sol.map((s, i) => <T key={i}>{s}</T>)}<T>{"Donc " + p.R + " = " + fmtSig(p.ar) + " mol/L et " + p.P + " = " + fmtSig(p.ap) + " mol/L. Remets ces valeurs dans {Kc} pour vérifier."}</T></div>}
  </div>;
}
const EXPR_IDS = Object.keys(RX).filter(k => k !== "iode_cr");
function Atelier() {
  const [mode, setMode] = useState("kc"); const [seed, setSeed] = useState(0); const [score, setScore] = usePersist("atelier", { expr: [0, 0], kc: [0, 0], conc: [0, 0] }); const [counted, setCounted] = useState(false);
  const p = useMemo(() => mode === "kc" ? genKc() : mode === "conc" ? genConc() : { type: "expr", rx: pick(EXPR_IDS) }, [mode, seed]);
  const next = () => { setSeed(s => s + 1); setCounted(false); }; const onOk = ok => { if (counted) return; setCounted(true); setScore(s => ({ ...s, [mode]: [(s[mode] || [0, 0])[0] + (ok ? 1 : 0), (s[mode] || [0, 0])[1] + 1] })); };
  const sc = score[mode] || [0, 0];
  return <div className="card">
    <div className="seg wrap" role="group" aria-label="Type de problème">{[["expr", "1. Écrire l’expression"], ["kc", "2. Calculer Kc"], ["conc", "3. Calculer les concentrations"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setCounted(false); }}>{l}</button>)}</div>
    <div className="row between"><span className="tag">{sc[0]} / {sc[1]} réussi{sc[0] > 1 ? "s" : ""} du premier coup</span><button className="btn" onClick={next}><Icon n="shuffle" />Nouveau problème</button></div>
    {p.type === "expr" ? <Builder key={seed + "e"} rx={p.rx} onDone={onOk} /> : p.type === "kc" ? <ProbKc key={seed + "k"} p={p} onOk={onOk} /> : <ProbConc key={seed + "c"} p={p} onOk={onOk} />}
    <p className="small muted">Les nombres sont tirés au hasard : tu peux t’entraîner autant que tu veux. Ce sont des valeurs d’exercice, pas des constantes réelles.</p>
  </div>;
}

export default function Labo() {
  const [tab, setTab] = useState("mesure");
  return <>
    <div className="card"><h1>Labo virtuel</h1><T>Deux activités : mesurer toi-même une constante d’équilibre, puis t’entraîner au calcul avec des problèmes toujours nouveaux.</T>
      <div className="tabs" role="tablist"><button role="tab" aria-selected={tab === "mesure"} onClick={() => setTab("mesure")}>Mesurer Kc par la couleur</button><button role="tab" aria-selected={tab === "atelier"} onClick={() => setTab("atelier")}>Atelier de calcul</button></div></div>
    {tab === "mesure" ? <Mesure /> : <Atelier />}
  </>;
}
