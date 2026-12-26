import React, { useState, useMemo } from "react";
import { useApp, T, F, Icon, Box, shuffle, norm } from "../ui.jsx";
import { FAMILLES } from "../content/exercices.js";
import { usePersist } from "../store.js";
import { Visual, LabelView, LABELDEFS, AdvTable } from "../diagrams/index.jsx";
import { Builder } from "../diagrams/e2.jsx";
import { parseSci, near, fmtSig, plain } from "../chem.js";

const HINT = "Virgule ou point ; pour une puissance de dix, écris 6,1·10^-3 ou 6,1e-3.";
const fmtA = q => q.s ?? (q.a !== 0 && (Math.abs(q.a) < .001 || Math.abs(q.a) >= 1e5) ? fmtSig(q.a) : String(Math.round(q.a * 1e4) / 1e4).replace(".", ",").replace("-", "−"));
const okNum = (v, q, d = {}) => near(parseSci(v), q.a, q.tol ?? (q.rt == null ? d.tol : undefined), q.rt ?? d.rt);
// Bloc de correction : texte, tableau d’avancement { adv } ou formule { f }
export function Blk({ b }) {
  if (b && b.adv) return <AdvTable t={b.adv} />;
  if (b && b.diagram) return <Visual v={b} />;
  if (b && b.f) return <T as="div" className="formule">{b.f}</T>;
  return <T>{b}</T>;
}

const LV = { 1: ["lv1", "Niveau 1 · restituer"], 2: ["lv2", "Niveau 2 · appliquer"], 3: ["lv3", "Niveau 3 · transférer"] };

export function DocTable({ table }) {
  return <div className="tbl-wrap"><table className="tbl"><thead><tr>{table.head.map((h, i) => <th key={i}><F>{h}</F></th>)}</tr></thead><tbody>{table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><T as="span">{c}</T></td>)}</tr>)}</tbody></table></div>;
}
export function Doc({ d }) {
  if (!d) return null;
  if (d.diagram || d.photos) return <Visual v={d} />;
  return <div className="doc">{d.lab && <span className="dlab">{d.lab}</span>}{d.t && <T>{d.t}</T>}{d.table && <DocTable table={d.table} />}{d.src && <span className="src">{d.src}</span>}</div>;
}

function Criteria({ list, id }) {
  const [ck, setCk] = usePersist("crit_" + id, {});
  return <div className="critere"><b className="small">Auto-évaluation : coche ce qui est présent dans ta réponse</b>
    {list.map((c, i) => <label key={i} className="chk"><input type="checkbox" checked={!!ck[i]} onChange={e => setCk(x => ({ ...x, [i]: e.target.checked }))} /><span><F>{c}</F></span></label>)}
    <span className="small muted">{Object.values(ck).filter(Boolean).length} / {list.length} critères</span></div>;
}
function Status({ status, setStatus }) {
  return <div className="row"><span className="small">Bilan :</span>
    <button className={"btn small" + (status === "ok" ? " on" : "")} onClick={() => setStatus("ok")}><Icon n="check" />Réussi</button>
    <button className={"btn small" + (status === "revoir" ? " on" : "")} onClick={() => setStatus("revoir")}>À revoir</button></div>;
}

function TexteEx({ it, status, setStatus }) {
  const [txt, setTxt] = usePersist("rep_" + it.id, "");
  const [show, setShow] = useState(false);
  return <>
    <textarea value={txt} onChange={e => setTxt(e.target.value)} placeholder="Écris ta réponse ici (elle est enregistrée dans ce navigateur)…" aria-label="Ta réponse" />
    <div className="row"><button className="btn" onClick={() => setShow(s => !s)}><Icon n="eye" />{show ? "Masquer la correction" : "Voir la correction"}</button></div>
    {show && <div className="correction"><h4>Correction détaillée</h4>{it.correction.texte.map((t, i) => <Blk key={i} b={t} />)}
      <Criteria list={it.correction.criteres} id={it.id} />
      <Status status={status} setStatus={setStatus} /></div>}
  </>;
}

function TableauEx({ it, status, setStatus }) {
  const [vals, setVals] = usePersist("tab_" + it.id, {});
  const [show, setShow] = useState(false);
  return <>
    <div className="tbl-wrap"><table className="tbl"><thead><tr><th>{it.col1 || "Question"}</th><th>Ta réponse</th>{show && <th>Correction</th>}</tr></thead>
      <tbody>{it.lignes.map(([q, a], i) => <tr key={i}><td><T as="span">{q}</T></td><td><textarea value={vals[i] || ""} onChange={e => setVals(v => ({ ...v, [i]: e.target.value }))} style={{ width: "100%", minHeight: "3.2rem" }} aria-label={plain(q)} /></td>{show && <td style={{ background: "var(--pos-bg)" }}><T as="span">{a}</T></td>}</tr>)}</tbody></table></div>
    <div className="row"><button className="btn" onClick={() => setShow(s => !s)}><Icon n="eye" />{show ? "Masquer la correction" : "Voir la correction"}</button></div>
    {show && <div className="correction">{it.conclusion && <T>{it.conclusion}</T>}{it.criteres && <Criteria list={it.criteres} id={it.id} />}<Status status={status} setStatus={setStatus} /></div>}
  </>;
}

function TriEx({ it, setStatus }) {
  const [rep, setRep] = useState({});
  const [checked, setChecked] = useState(false);
  const tags = useMemo(() => shuffle(it.etiquettes.map((e, i) => [...e, i])), [it.id]);
  const nOk = it.etiquettes.filter((e, i) => rep[i] === e[1]).length;
  return <>
    <div className="stack" style={{ gap: ".4rem" }}>
      {tags.map(([t, c, i]) => <div key={i} className="row tri-row" style={{ background: checked ? (rep[i] === c ? "var(--pos-bg)" : "var(--neg-bg)") : "var(--view)" }}>
        <span style={{ flex: "1 1 12rem" }}><F>{t}</F></span>
        <span className="row" style={{ gap: ".3rem" }}>{it.cats.map((cat, k) => <button key={k} className={"btn small" + (rep[i] === k ? " on" : "")} onClick={() => { if (!checked) setRep(r => ({ ...r, [i]: k })); }} aria-pressed={rep[i] === k}><span><F>{cat}</F></span></button>)}</span>
        {checked && rep[i] !== c && <span className="small" style={{ color: "var(--neg-strong)" }}>→ <F>{it.cats[c]}</F></span>}
      </div>)}
    </div>
    <div className="row">
      {!checked ? <button className="btn primary" disabled={Object.keys(rep).length < it.etiquettes.length} onClick={() => { setChecked(true); setStatus(nOk === it.etiquettes.length ? "ok" : "revoir"); }}>Vérifier</button>
        : <button className="btn" onClick={() => { setRep({}); setChecked(false); }}>Recommencer</button>}
      {!checked && <span className="small muted">Classe toutes les étiquettes, puis vérifie.</span>}
    </div>
    {checked && <div className="correction"><h4>Résultat : {nOk} / {it.etiquettes.length}</h4><T>{it.conclusion}</T></div>}
  </>;
}

function OrdreEx({ it, setStatus }) {
  const init = useMemo(() => { let s; do { s = shuffle(it.etapes.map((e, i) => i)); } while (s.every((v, i) => v === i) && it.etapes.length > 1); return s; }, [it.id]);
  const [ord, setOrd] = useState(init);
  const [checked, setChecked] = useState(false);
  const mv = (k, d) => { if (checked) return; const o = [...ord]; const j = k + d; if (j < 0 || j >= o.length) return; [o[k], o[j]] = [o[j], o[k]]; setOrd(o); };
  const nOk = ord.filter((v, i) => v === i).length;
  return <>
    <ol className="ordre">{ord.map((v, k) => <li key={v} className={checked ? (v === k ? "good" : "bad") : ""}>
      <span className="onum">{k + 1}</span><T as="span" className="otxt">{it.etapes[v]}</T>
      <span className="row" style={{ gap: ".2rem" }}><button className="btn small ghost" onClick={() => mv(k, -1)} disabled={checked || k === 0} aria-label="Monter"><Icon n="up" /></button><button className="btn small ghost" onClick={() => mv(k, 1)} disabled={checked || k === ord.length - 1} aria-label="Descendre"><Icon n="down" /></button></span>
    </li>)}</ol>
    <div className="row">{!checked ? <button className="btn primary" onClick={() => { setChecked(true); setStatus(nOk === ord.length ? "ok" : "revoir"); }}>Vérifier l’ordre</button> : <button className="btn" onClick={() => { setOrd(init); setChecked(false); }}>Recommencer</button>}</div>
    {checked && <div className="correction"><h4>{nOk === ord.length ? "Parfait !" : `${nOk} / ${ord.length} étapes bien placées`}</h4><ol className="clean">{it.etapes.map((e, i) => <T as="li" key={i}>{e}</T>)}</ol>{it.conclusion && <T>{it.conclusion}</T>}</div>}
  </>;
}

function LegendeEx({ it, setStatus }) {
  const L = LABELDEFS[it.fig];
  const items = useMemo(() => it.items ? L.def.items.filter(x => it.items.includes(x.id)) : L.def.items, [it.id]);
  const numbers = useMemo(() => Object.fromEntries(items.map((x, i) => [x.id, i + 1])), [items]);
  const options = useMemo(() => shuffle(items.map(x => x.name)), [items]);
  const [rep, setRep] = useState({});
  const [checked, setChecked] = useState(false);
  const nOk = items.filter(x => rep[x.id] === x.name).length;
  return <>
    <LabelView fig={it.fig} numbers={numbers} />
    <div className="legrid">{items.map((x, i) => <label key={x.id} className={"legrow" + (checked ? (rep[x.id] === x.name ? " good" : " bad") : "")}>
      <b>{i + 1}.</b>
      <select value={rep[x.id] || ""} onChange={e => !checked && setRep(r => ({ ...r, [x.id]: e.target.value }))} disabled={checked} aria-label={"Légende " + (i + 1)}><option value="">— choisis —</option>{options.map(o => <option key={o}>{o}</option>)}</select>
      {checked && rep[x.id] !== x.name && <span className="small" style={{ color: "var(--pos-strong)" }}>{x.name}</span>}
    </label>)}</div>
    <div className="row">{!checked ? <button className="btn primary" disabled={Object.keys(rep).length < items.length} onClick={() => { setChecked(true); setStatus(nOk === items.length ? "ok" : "revoir"); }}>Vérifier</button> : <button className="btn" onClick={() => { setRep({}); setChecked(false); }}>Recommencer</button>}</div>
    {checked && <div className="correction"><h4>Résultat : {nOk} / {items.length}</h4>{it.conclusion && <T>{it.conclusion}</T>}</div>}
  </>;
}

function CalculEx({ it, status, setStatus }) {
  const [v, setV] = usePersist("calc_" + it.id, "");
  const [res, setRes] = useState(null);
  const check = () => { const x = parseFloat(String(v).replace(/\s| /g, "").replace("−", "-").replace(",", ".")); const ok = Math.abs(x - it.reponse) <= (it.tol || 0); setRes(ok); setStatus(ok ? "ok" : "revoir"); };
  return <>
    <div className="row"><label className="row">Ta réponse : <input type="text" value={v} onChange={e => { setV(e.target.value); setRes(null); }} style={{ width: "9rem" }} aria-label="Ta réponse" />{it.unite && <span>{it.unite}</span>}</label><button className="btn primary" onClick={check} disabled={!v}>Vérifier</button></div>
    <span className="small muted">{HINT}</span>
    {res != null && <div className={"feedback " + (res ? "ok" : "ko")}>{res ? "Exact !" : "Ce n’est pas le bon résultat. Relis la méthode, puis regarde la correction."}</div>}
    {res != null && <div className="correction"><h4>Correction</h4>{it.correction.map((t, i) => <Blk key={i} b={t} />)}</div>}
  </>;
}



// Tableau d'évolution à compléter : cellules données ou à remplir ({ a: valeur }), vérification automatique.
function TabNumEx({ it, setStatus }) {
  const [vals, setVals] = usePersist("tn_" + it.id, {});
  const [checked, setChecked] = useState(false);
  const blanks = []; it.rows.forEach((r, i) => r.forEach((c, j) => { if (c && typeof c === "object") blanks.push(i + "-" + j); }));
  const ok = k => { const [i, j] = k.split("-").map(Number); const c = it.rows[i][j]; return c.ch ? String(vals[k]) === String(c.a) : okNum(vals[k], c, { tol: it.tol, rt: it.rt }); };
  const nOk = blanks.filter(ok).length;
  return <>
    <div className="tbl-wrap"><table className="tbl tabnum"><thead><tr>{it.head.map((h, i) => <th key={i}><F>{h}</F></th>)}</tr></thead>
      <tbody>{it.rows.map((r, i) => <tr key={i}>{r.map((c, j) => { const k = i + "-" + j; if (c && typeof c === "object") return <td key={j} className={checked ? (ok(k) ? "good" : "bad") : ""}>{c.ch ? <select value={vals[k] ?? ""} onChange={e => { setVals(v => ({ ...v, [k]: e.target.value })); setChecked(false); }} aria-label={"Case ligne " + (i + 1) + ", colonne " + (j + 1)}><option value="">?</option>{c.ch.map((o, n) => <option key={n} value={n}>{plain(o)}</option>)}</select> : <input type="text" value={vals[k] || ""} onChange={e => { setVals(v => ({ ...v, [k]: e.target.value })); setChecked(false); }} aria-label={"Case ligne " + (i + 1) + ", colonne " + (j + 1)} style={{ width: "5.2rem" }} />}{checked && !ok(k) && <span className="small" style={{ color: "var(--pos-strong)", marginLeft: ".3rem" }}><F>{c.ch ? c.ch[c.a] : fmtA(c)}</F></span>}</td>; return <td key={j}><F>{String(c)}</F></td>; })}</tr>)}</tbody></table></div>
    <div className="row"><button className="btn primary" disabled={blanks.some(k => vals[k] == null || vals[k] === "")} onClick={() => { setChecked(true); setStatus(nOk === blanks.length ? "ok" : "revoir"); }}>Vérifier</button>
      {checked && <span className={"tag " + (nOk === blanks.length ? "ok" : "ko")}>{nOk} / {blanks.length} cases correctes</span>}
      {!checked && <span className="small muted">{it.rows.some(r => r.some(c => c && c.ch)) ? "Choisis la bonne expression dans chaque liste." : HINT}</span>}</div>
    {checked && <div className="correction"><h4>Correction détaillée</h4>{it.correction.map((t, i) => <Blk key={i} b={t} />)}</div>}
  </>;
}

// Plusieurs questions courtes (nombre ou choix) sur un même document, corrigées ensemble.
function MultiEx({ it, setStatus }) {
  const [rep, setRep] = usePersist("mu_" + it.id, {});
  const [checked, setChecked] = useState(false);
  const good = (q, k) => q.choix ? rep[k] === q.a : okNum(rep[k], q);
  const nOk = it.qs.filter((q, k) => good(q, k)).length;
  return <>
    <div className="stack" style={{ gap: ".5rem" }}>{it.qs.map((q, k) => <div key={k} className={"mq" + (checked ? (good(q, k) ? " good" : " bad") : "")}>
      <T as="div">{(it.qs.length > 1 ? "abcdefgh"[k] + ") " : "") + q.q}</T>
      {q.choix ? <div className="row" style={{ gap: ".3rem" }}>{q.choix.map((c, j) => <button key={j} className={"btn small" + (rep[k] === j ? " on" : "")} aria-pressed={rep[k] === j} onClick={() => { setRep(r => ({ ...r, [k]: j })); setChecked(false); }}><span><F>{c}</F></span></button>)}</div>
        : <label className="row">Ta réponse : <input type="text" value={rep[k] || ""} onChange={e => { setRep(r => ({ ...r, [k]: e.target.value })); setChecked(false); }} style={{ width: "7rem" }} aria-label={"Réponse " + (k + 1)} />{q.unite && <span>{q.unite}</span>}</label>}
      {checked && !good(q, k) && <span className="small" style={{ color: "var(--pos-strong)" }}>Réponse attendue : <F>{q.choix ? q.choix[q.a] : fmtA(q) + (q.unite ? " " + q.unite : "")}</F></span>}
    </div>)}</div>
    <div className="row"><button className="btn primary" disabled={it.qs.some((q, k) => rep[k] == null || rep[k] === "")} onClick={() => { setChecked(true); setStatus(nOk === it.qs.length ? "ok" : "revoir"); }}>Vérifier</button>
      {checked && <span className={"tag " + (nOk === it.qs.length ? "ok" : "ko")}>{nOk} / {it.qs.length}</span>}{!checked && it.qs.some(q => !q.choix) && <span className="small muted">{HINT}</span>}</div>
    {checked && <div className="correction"><h4>Correction détaillée</h4>{it.correction.map((t, i) => <Blk key={i} b={t} />)}</div>}
  </>;
}

function ExprEx({ it, setStatus }) { return <Builder rx={it.rx} p={it.p} onDone={ok => setStatus(ok ? "ok" : "revoir")} />; }

function Item({ it, n }) {
  const [st, setSt] = usePersist("exs", {});
  const status = st[it.id];
  const setStatus = v => setSt(s => ({ ...s, [it.id]: v }));
  const [cls, lab] = LV[it.niveau];
  return <div className="ex-item" id={"ex-" + it.id}>
    <div className="row between"><span className={"level " + cls}>Exercice {n} · {lab}</span>{status && <span className={"tag " + (status === "ok" ? "ok" : "ko")}>{status === "ok" ? "réussi" : "à revoir"}</span>}</div>
    <T as="h4">{it.consigne}</T>
    {(it.docs || (it.doc ? [it.doc] : [])).map((d, i) => <Doc key={i} d={d} />)}
    {it.type === "texte" && <TexteEx it={it} status={status} setStatus={setStatus} />}
    {it.type === "tableau" && <TableauEx it={it} status={status} setStatus={setStatus} />}
    {it.type === "tri" && <TriEx it={it} setStatus={setStatus} />}
    {it.type === "ordre" && <OrdreEx it={it} setStatus={setStatus} />}
    {it.type === "legende" && <LegendeEx it={it} setStatus={setStatus} />}
    {it.type === "calcul" && <CalculEx it={it} status={status} setStatus={setStatus} />}
    {it.type === "tabnum" && <TabNumEx it={it} setStatus={setStatus} />}
    {it.type === "expr" && <ExprEx it={it} setStatus={setStatus} />}
    {it.type === "multi" && <MultiEx it={it} setStatus={setStatus} />}
  </div>;
}

function Solved({ r }) {
  const [k, setK] = useState(1);
  return <div className="ex-item solved">
    <span className="level" style={{ color: "#8e44ad" }}>Exercice résolu · lis-le avant de t’entraîner</span>
    <T as="h4">{r.consigne}</T>
    {(r.docs || []).map((d, i) => <Doc key={i} d={d} />)}
    <ol className="clean" style={{ listStyle: "none", paddingLeft: 0, gap: ".5rem" }}>
      {r.etapes.slice(0, k).map((e, i) => <li key={i} className="box methode"><span className="steplab"><F>{e.t}</F></span><T>{e.d}</T></li>)}
    </ol>
    <div className="row">
      {k < r.etapes.length ? <><button className="btn" onClick={() => setK(x => x + 1)}>Étape suivante<Icon n="right" /></button><button className="btn ghost" onClick={() => setK(r.etapes.length)}>Tout afficher</button></> : null}
    </div>
    {k >= r.etapes.length && <Box kind="retenir" label="Réponse rédigée"><T>{r.reponse}</T></Box>}
  </div>;
}

export default function Exercises() {
  const { route, go } = useApp();
  const [st] = usePersist("exs", {});
  const fam = FAMILLES.find(f => f.id === route.sub[0]);
  if (!fam) return <>
    <div className="card"><h1>Exercices par famille</h1>
      <T>Les exercices sont rangés par famille, du plus simple (restituer) au plus complexe (transférer à une situation nouvelle). Chaque famille commence par un **exercice résolu** étape par étape : lis-le attentivement, puis entraîne-toi seul avant d’ouvrir la correction détaillée.</T></div>
    <div className="toc">{FAMILLES.map((f, i) => { const done = f.items.filter(it => st[it.id] === "ok").length; return <button key={f.id} onClick={() => go("exercices", f.id)}>
      <b><F>{(i + 1) + ". " + f.titre}</F></b><span>{f.comp} · partie{f.chap.length > 1 ? "s" : ""} {f.chap.join(", ")} · {f.items.length} exercices · {done} réussi{done > 1 ? "s" : ""}</span><span><F>{f.but}</F></span></button>; })}</div>
  </>;
  const idx = FAMILLES.indexOf(fam);
  return <>
    <div className="row between noprint"><button className="btn small ghost" onClick={() => go("exercices")}><Icon n="left" />Toutes les familles</button>
      {idx < FAMILLES.length - 1 && <button className="btn small ghost" onClick={() => go("exercices", FAMILLES[idx + 1].id)}>Famille suivante<Icon n="right" /></button>}</div>
    <div className="fam">
      <header><h3><F>{(idx + 1) + ". " + fam.titre}</F></h3><span className="tag acc">{fam.comp}</span></header>
      <div className="body">
        <T>{fam.but}</T>
        <Box kind="methode"><ol className="clean">{fam.methode.map((m, i) => <T as="li" key={i}>{m}</T>)}</ol></Box>
        <Solved key={fam.id} r={fam.resolu} />
        {fam.items.map((it, i) => <Item key={it.id} it={it} n={i + 1} />)}
      </div>
    </div>
  </>;
}
