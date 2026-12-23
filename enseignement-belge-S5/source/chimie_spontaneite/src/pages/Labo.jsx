import React, { useState, useMemo } from "react";
import { useApp, T, F, Icon, Box } from "../ui.jsx";
import { Fig } from "../diagrams/common.jsx";
import { Bench, EXPS, Recap } from "../diagrams/d1.jsx";
import { usePersist } from "../store.js";
import { REACTIONS, sumGas, dng, eqTxt, verdict, fmtN } from "../content/reactions.js";
import { plain } from "../chem.js";

const toNum = v => parseFloat(String(v ?? "").replace(/\s|\u00a0/g, "").replace("−", "-").replace(",", "."));
const GAZ = [["", "aucun gaz"], ["H2", "dihydrogène {H2}"], ["CO2", "dioxyde de carbone {CO2}"], ["NH3", "ammoniac {NH3}"], ["O2", "dioxygène {O2}"]];

// ================= Onglet 1 : les cinq expériences =================
function Experiences() {
  const [ex, setEx] = useState(1);
  const [k, setK] = useState(0);
  const [done, setDone] = usePersist("labo_ok", {});
  const [rep, setRep] = useState({});
  const [checked, setChecked] = useState(false);
  const E = EXPS[ex];
  const ST = E.steps.slice(0, -1); // la dernière étape du cours (« Ce que l’on note ») est la conclusion : c’est à l’élève de la trouver
  const last = k === ST.length - 1;
  const choose = n => { setEx(n); setK(0); setRep({}); setChecked(false); };
  const good = {
    ti: Math.abs(toNum(rep.ti) - E.Ti) < .51, tf: Math.abs(toNum(rep.tf) - E.Tf) < .51,
    dh: rep.dh === E.dH, gaz: (rep.gaz ?? null) === (E.gaz || ""), sp: rep.sp === "oui",
  };
  const all = Object.values(good).every(Boolean);
  const can = rep.ti != null && rep.tf != null && rep.dh && rep.gaz != null && rep.sp;
  const nDone = Object.keys(done).length;
  return <>
    <div className="seg wrap" role="group" aria-label="Choix de l’expérience">{[1, 2, 3, 4, 5].map(n => <button key={n} className={ex === n ? "on" : ""} onClick={() => choose(n)}>Exp. {n}{done[n] ? " ✓" : ""}</button>)}</div>
    <div className="lesson">
      <div className="text">
        <h2><F>{"Expérience n° " + ex + " : " + E.titre}</F></h2>
        <div className="eqline"><F>{E.eq}</F></div>
        <Box kind="methode" label="Mode opératoire">
          <ol className="clean">{ST.map((s, i) => <li key={i} style={{ opacity: i <= k ? 1 : .5 }}><T as="span">{i <= k ? s.t + " : " + s.d : s.t + " (à venir)"}</T></li>)}</ol>
        </Box>
        <div className="row">
          {!last ? <button className="btn primary" onClick={() => setK(x => x + 1)}><Icon n="play" /><F>{"Étape suivante : " + ST[k + 1].t}</F></button>
            : <span className="tag ok">Expérience terminée : remplis ta ligne du tableau</span>}
          <button className="btn ghost" onClick={() => { setK(0); setRep({}); setChecked(false); }}><Icon n="reset" />Recommencer</button>
        </div>
      </div>
      <div className="visual">
        <Fig caption="Lis le thermomètre à chaque étape : tu devras noter la température initiale et la température finale.">
          <Bench ex={ex} st={ST[k].st} />
          <div className="feedback info"><T as="span">{ST[k].d}</T></div>
        </Fig>
      </div>
    </div>

    {last && <div className="card">
      <h2>Ma ligne du tableau d’observations</h2>
      <div className="stack" style={{ gap: ".55rem" }}>
        <div className={"mq" + (checked ? (good.ti && good.tf ? " good" : " bad") : "")}>
          <span>Températures relevées</span>
          <div className="row"><label className="row">initiale <input type="text" inputMode="decimal" value={rep.ti ?? ""} onChange={e => { setRep(r => ({ ...r, ti: e.target.value })); setChecked(false); }} style={{ width: "5rem" }} aria-label="Température initiale" /> °C</label>
            <label className="row">finale <input type="text" inputMode="decimal" value={rep.tf ?? ""} onChange={e => { setRep(r => ({ ...r, tf: e.target.value })); setChecked(false); }} style={{ width: "5rem" }} aria-label="Température finale" /> °C</label></div>
          {checked && !(good.ti && good.tf) && <span className="small" style={{ color: "var(--pos-strong)" }}>Attendu : {E.Ti} °C → {E.Tf} °C (relis le thermomètre à la première et à la dernière étape).</span>}
        </div>
        {[["dh", "Signe de ΔH", [["<0", "ΔH < 0 (exothermique)"], [">0", "ΔH > 0 (endothermique)"]]], ["sp", "La réaction est-elle spontanée ?", [["oui", "oui"], ["non", "non"]]]].map(([key, lab, opts]) => <div key={key} className={"mq" + (checked ? (good[key] ? " good" : " bad") : "")}>
          <span>{lab}</span>
          <div className="row" style={{ gap: ".3rem" }}>{opts.map(([v, t]) => <button key={v} className={"btn small" + (rep[key] === v ? " on" : "")} aria-pressed={rep[key] === v} onClick={() => { setRep(r => ({ ...r, [key]: v })); setChecked(false); }}>{t}</button>)}</div>
        </div>)}
        <div className={"mq" + (checked ? (good.gaz ? " good" : " bad") : "")}>
          <span>Formation d’un gaz ?</span>
          <div className="row" style={{ gap: ".3rem" }}>{GAZ.map(([v, t]) => <button key={v} className={"btn small" + (rep.gaz === v ? " on" : "")} aria-pressed={rep.gaz === v} onClick={() => { setRep(r => ({ ...r, gaz: v })); setChecked(false); }}><F>{t}</F></button>)}</div>
        </div>
      </div>
      <div className="row"><button className="btn primary" disabled={!can} onClick={() => { setChecked(true); if (all) setDone(d => ({ ...d, [ex]: true })); }}>Vérifier ma ligne</button>
        {checked && <span className={"tag " + (all ? "ok" : "ko")}>{all ? "Tout est juste !" : "Il y a des erreurs : corrige-les"}</span>}
        {checked && all && ex < 5 && <button className="btn" onClick={() => choose(ex + 1)}>Expérience suivante<Icon n="right" /></button>}</div>
      {checked && <div className="correction"><h4>Correction</h4><T>{E.obs}</T><T>{(E.dH === "<0" ? "La température monte : la réaction libère de l’énergie, elle est exothermique (ΔH < 0). " : "La température baisse : la réaction absorbe de l’énergie, elle est endothermique (ΔH > 0). ") + "Elle a lieu dès que les réactifs sont mis en présence : elle est spontanée."}</T></div>}
    </div>}

    <div className="card">
      <h2>Le bilan des expériences ({nDone}/5 réussies)</h2>
      {nDone < 5 ? <T>Réussis les cinq lignes du tableau pour débloquer le bilan. Tu peux les faire dans l’ordre que tu veux.</T> : <>
        <Recap />
        <Box kind="retenir"><ul className="clean">
          <T as="li">Une réaction est **spontanée** lorsque les réactifs réagissent dès qu’ils sont mis en présence.</T>
          <T as="li">Des réactions exothermiques **et** endothermiques sont spontanées.</T>
          <T as="li">Les réactions endothermiques spontanées produisent un **gaz** : il existe un second facteur, le **désordre**.</T>
        </ul></Box>
        <div className="row"><button className="btn" onClick={() => { setDone({}); choose(1); }}><Icon n="reset" />Tout recommencer</button></div>
      </>}
    </div>
  </>;
}

// ================= Onglet 2 : atelier de prévision =================
const pick = (excl) => { const pool = REACTIONS.filter(r => r.id !== excl); return pool[Math.floor(Math.random() * pool.length)]; };
function Atelier() {
  const [r, setR] = useState(() => pick());
  const [rep, setRep] = useState({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = usePersist("atelier", { ok: 0, n: 0 });
  const V = verdict(r); const sp = sumGas(r.P), sr = sumGas(r.R);
  const onlySpont = r.only === "spont" || V.type === "indet";
  const good = {
    sp: Math.abs(toNum(rep.sp) - sp) < .01, sr: Math.abs(toNum(rep.sr) - sr) < .01, d: Math.abs(toNum(rep.d) - V.d) < .01,
    s: rep.s === (V.spont ? "oui" : "non"), t: onlySpont ? true : rep.t === V.type,
  };
  const all = Object.values(good).every(Boolean);
  const can = ["sp", "sr", "d", "s"].every(k => rep[k] != null && rep[k] !== "") && (onlySpont || rep.t);
  const next = () => { setR(pick(r.id)); setRep({}); setChecked(false); };
  const set = (k, v) => { setRep(x => ({ ...x, [k]: v })); setChecked(false); };
  const num = (k, lab) => <label key={k} className={"mq row" + (checked ? (good[k] ? " good" : " bad") : "")} style={{ justifyContent: "space-between" }}><span><F>{lab}</F></span><input type="text" inputMode="decimal" value={rep[k] ?? ""} onChange={e => set(k, e.target.value)} style={{ width: "5.5rem" }} aria-label={plain(lab)} /></label>;
  return <>
    <div className="card">
      <div className="row between"><h2>Réaction à analyser</h2><span className="tag">{score.ok} / {score.n} réactions entièrement justes</span></div>
      <T>{r.nom + "."}</T>
      <div className="eqline big"><F>{eqTxt(r, "…")}</F></div>
      <p><b>Donnée :</b> <span style={{ color: V.exo ? "#c0392b" : "#2e86c1", fontWeight: 700 }}>ΔH {r.dH[0]} 0</span></p>
      <div className="stack" style={{ gap: ".45rem" }}>
        {num("sp", "Σ coef(produits gazeux) =")}
        {num("sr", "Σ coef(réactifs gazeux) =")}
        {num("d", "{Δn(g)} =")}
        <div className={"mq" + (checked ? (good.s ? " good" : " bad") : "")}><span>La réaction est-elle spontanée ?</span>
          <div className="row" style={{ gap: ".3rem" }}>{["oui", "non"].map(v => <button key={v} className={"btn small" + (rep.s === v ? " on" : "")} aria-pressed={rep.s === v} onClick={() => set("s", v)}>{v}</button>)}</div></div>
        {!onlySpont && <div className={"mq" + (checked ? (good.t ? " good" : " bad") : "")}><span>Type de réaction et symbole</span>
          <div className="row" style={{ gap: ".3rem" }}>{[["complete", "complète : →"], ["incomplete", "incomplète : ⇌"], ["nonlieu", "n’a pas lieu"]].map(([v, t]) => <button key={v} className={"btn small" + (rep.t === v ? " on" : "")} aria-pressed={rep.t === v} onClick={() => set("t", v)}>{t}</button>)}</div></div>}
        {onlySpont && <p className="small muted">Pour cette réaction, on te demande seulement la spontanéité.</p>}
      </div>
      <div className="row">
        <button className="btn primary" disabled={!can || checked} onClick={() => { setChecked(true); setScore(s => ({ ok: s.ok + (all ? 1 : 0), n: s.n + 1 })); }}>Vérifier</button>
        <button className="btn" onClick={next}><Icon n="shuffle" />Nouvelle réaction</button>
        {checked && <span className={"tag " + (all ? "ok" : "ko")}>{all ? "Parfait !" : "Regarde la correction"}</span>}
      </div>
      {checked && <div className="correction"><h4>Correction</h4>
        <T>{"Gaz : Σ coef(P) = " + fmtN(sp) + " ; Σ coef(R) = " + fmtN(sr) + " ; donc {Δn(g)} = " + fmtN(sp) + " − " + fmtN(sr) + " = " + fmtN(V.d) + (V.d > 0 ? " : le désordre augmente." : V.d < 0 ? " : le désordre diminue." : " : pas d’augmentation du désordre.")}</T>
        <T>{V.exo ? "ΔH < 0 : la réaction est exothermique, donc spontanée." : V.d > 0 ? "ΔH > 0 mais le désordre augmente : la réaction est spontanée." : "ΔH > 0 et le désordre n’augmente pas : la réaction n’est pas spontanée."}</T>
        {!onlySpont && <T>{V.type === "complete" ? "Les deux facteurs favorisent la réaction directe : réaction complète, " + eqTxt(r, "→") + "." : V.type === "incomplete" ? "Les deux facteurs s’opposent : réaction incomplète (équilibre dynamique), " + eqTxt(r, "⇌") + "." : "Les deux facteurs défavorisent la réaction directe : elle n’a pas lieu spontanément."}</T>}
        {r.only === "spont" && <p className="small muted">Le modèle simplifié du cours ne convient pas bien pour dire si cette réaction est complète : on se limite à la spontanéité.</p>}
      </div>}
    </div>
    <div className="card"><h2>Rappel de la méthode</h2>
      <ol className="clean">
        <T as="li">J’entoure les espèces (g) et j’additionne leurs coefficients de chaque côté.</T>
        <T as="li">{"{Δn(g)} = Σ coef(P) − Σ coef(R)."}</T>
        <T as="li">{"ΔH < 0 : spontanée. ΔH > 0 : spontanée seulement si {Δn(g)} > 0."}</T>
        <T as="li">{"ΔH < 0 et {Δn(g)} > 0 : complète ; facteurs opposés : incomplète ; ΔH > 0 et {Δn(g)} < 0 : n’a pas lieu."}</T>
      </ol>
    </div>
  </>;
}

export default function Labo() {
  const { go } = useApp();
  const [tab, setTab] = useState("exp");
  return <>
    <div className="card">
      <h1>Labo virtuel</h1>
      <T>Deux ateliers : **réalise les cinq expériences** de la mise en situation (lis le thermomètre, observe, puis complète ta ligne du tableau d’observations), puis **entraîne-toi à prévoir** le comportement de réactions tirées au hasard dans les exercices du manuel.</T>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "exp"} onClick={() => setTab("exp")}>Les cinq expériences</button>
        <button role="tab" aria-selected={tab === "prev"} onClick={() => setTab("prev")}>Atelier de prévision</button>
      </div>
    </div>
    {tab === "exp" ? <Experiences /> : <Atelier />}
    <div className="card">
      <h2>Sécurité au laboratoire</h2>
      <ul className="clean">
        <T as="li">Lunettes de protection en permanence : l’hydroxyde de sodium, l’acide sulfurique et l’hydroxyde de baryum sont corrosifs.</T>
        <T as="li">Le calcium : un très petit morceau seulement ; le dihydrogène est inflammable, garder la flamme loin du visage.</T>
        <T as="li">L’ammoniac : ne jamais respirer directement au-dessus du récipient ; ventiler prudemment avec la main, dans un local aéré.</T>
      </ul>
      <div className="row"><button className="btn" onClick={() => go("exercices", "f2")}><Icon n="pen" />Famille d’exercices 2</button><button className="btn" onClick={() => go("exercices", "f6")}><Icon n="pen" />Famille d’exercices 6</button></div>
    </div>
  </>;
}
