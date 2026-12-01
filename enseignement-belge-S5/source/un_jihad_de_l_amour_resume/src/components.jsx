import React, { useState, useMemo, Fragment } from "react";
import { T, Icon, ListenBtn, shuffle } from "./ui.jsx";
import { TEXTES, ROLES } from "./content/textes.js";
import { SCHEMA_LIVRE } from "./content/livre.js";
import { buildPrompt, copyText, countW } from "./content/prompts.js";
import { GRILLE_SCHEMA, GRILLE_RESUME } from "./content/grilles.js";
import { usePersist } from "./store.js";

export const getText = id => TEXTES.find(t => t.id === id);
export const getSchema = id => (id === "livre" ? SCHEMA_LIVRE : getText(id).schema);

// ---------- Test de la phrase ----------
// « Thèse, car argument, parce que explication, par exemple exemple. »
const PROPRES = new Set(["Mohamed", "El", "Loubna", "Molenbeek", "Bagdad", "Damas", "Raphaël", "Averroès", "Luther", "Mère", "Dieu", "Prophète", "Belgique", "Maroc", "Bruxelles", "Inès", "Rana", "Desproges", "Kaboul", "Coran", "IA"]);
const strip = x => String(x || "").trim().replace(/\s*[.;]+$/, "");
const low = x => { const w = x.split(/[\s’']/)[0]; return PROPRES.has(w) || /^[A-ZÀ-Ý]{2,}/.test(w) ? x : x.charAt(0).toLowerCase() + x.slice(1); };
const que = x => (/^[aeiouyhàâéèêëîïôûœ]/i.test(x) ? "parce qu’" : "parce que ") + x;
export function phraseLigne(these, arg, expl, ex) {
  let p = strip(these) || "[thèse]";
  p += ", car " + (strip(arg) ? low(strip(arg)) : "[argument]");
  if (strip(expl)) p += ", " + que(low(strip(expl)));
  if (strip(ex)) p += ", par exemple " + low(strip(ex)).replace(/\?$/, "");
  return p + ".";
}
// toutes les lignes d'un schéma : une par explication (avec son exemple)
export function lignesDe(s) {
  return s.args.flatMap((a, i) => {
    const L = normLignes(a);
    return (L.length ? L : [{ expl: "", ex: "" }]).map((l, j) => ({ i, j, arg: a.arg, expl: l.expl, ex: l.ex, phrase: phraseLigne(s.these, a.arg, l.expl, l.ex) }));
  });
}
// un argument du corrigé (expl[], ex[]) ou de l'élève (lignes[]) → [{expl, ex}]
export function normLignes(a) {
  if (Array.isArray(a.lignes)) return a.lignes;
  if (Array.isArray(a.expl)) return a.expl.map((e, j) => ({ expl: e, ex: (a.ex || [])[j] || "" }));
  return [{ expl: a.expl || "", ex: a.ex || "" }];
}

export function PhraseTest({ s, title = "Le test de la phrase", open = false }) {
  const L = lignesDe(s).filter(l => strip(l.arg) || strip(l.expl));
  const [show, setShow] = useState(open);
  return <div className="phrasetest">
    <button className="btn small" onClick={() => setShow(x => !x)} aria-expanded={show}><Icon n="check" />{show ? "Masquer" : "Faire"} {title.toLowerCase()}</button>
    {show && <>
      <p className="small muted">Chaque ligne du schéma doit former une phrase complète à partir de la thèse. Lis (ou écoute) chaque phrase : si elle ne veut rien dire, reformule la case qui coince.</p>
      {L.length ? <ol className="clean phrases">{L.map((l, k) => <li key={k}><span className="ph-tag">Argument {l.i + 1}{normLignes(s.args[l.i]).length > 1 ? " · ligne " + (l.j + 1) : ""}</span><T as="span">{l.phrase}</T><ListenBtn text={l.phrase} /></li>)}</ol> : <p className="small muted">Remplis d’abord la thèse et au moins un argument.</p>}
    </>}
  </div>;
}

// ---------- Schéma argumentatif (lecture), structure de la feuille de matière ----------
// clés de case : theme, these, contre, argI, explI ou explI_J, exI ou exI_J
export function cellValue(s, key) {
  if (key === "theme") return s.theme; if (key === "these") return s.these; if (key === "contre") return s.contre || "";
  const m = key.match(/^(arg|expl|ex)(\d+)(?:_(\d+))?$/); if (!m) return "";
  const a = s.args[+m[2]]; if (!a) return "";
  if (m[1] === "arg") return a.arg;
  const l = normLignes(a)[+(m[3] || 0)] || {};
  return l[m[1]] || "";
}
const isHole = (hidden, k) => hidden && (hidden.includes(k) || hidden.includes(k.replace(/_0$/, "")));

function Cell({ s, k, label, hidden, values, setValue, showCorr, cls }) {
  const v = cellValue(s, k);
  if (!isHole(hidden, k)) return <div className={"sc-cell " + (cls || "") + (v ? "" : " empty")}>{label && <span className="sc-lab">{label}</span>}{v ? <T>{v}</T> : <span className="muted small">—</span>}</div>;
  return <div className={"sc-cell hole " + (cls || "")}>{label && <span className="sc-lab">{label}</span>}
    <textarea rows={2} value={values[k] || ""} onChange={e => setValue(k, e.target.value)} placeholder="À compléter…" aria-label={"À compléter : " + (label || k)} />
    {showCorr && <div className="sc-corr"><b>Corrigé :</b> {v || "—"}</div>}
  </div>;
}

const CONN = { arg: "car", expl: "parce que", ex: "par exemple" };
export function SchemaView({ s, hidden, values = {}, setValue = () => { }, showCorr, title, phrases = true }) {
  const rows = s.args.map(a => Math.max(1, normLignes(a).length));
  const n = rows.reduce((x, y) => x + y, 0);
  const start = rows.map((_, i) => 2 + rows.slice(0, i).reduce((x, y) => x + y, 0));
  const p = { s, hidden, values, setValue, showCorr };
  return <div className="schema" role="group" aria-label={title || "Schéma argumentatif"}>
    <div className="sc-grid" style={{ gridTemplateRows: `auto repeat(${n}, auto)` }}>
      <div className="sc-head" style={{ gridColumn: 1 }}>Thème<small>sujet du texte</small></div>
      <div className="sc-head" style={{ gridColumn: 2 }}>Thèse<small>avis de l’auteur</small></div>
      <div className="sc-head" style={{ gridColumn: 3 }}><em>car</em>Arguments</div>
      <div className="sc-head" style={{ gridColumn: 4 }}><em>parce que</em>Explications</div>
      <div className="sc-head" style={{ gridColumn: 5 }}><em>par exemple</em>Exemples</div>
      <div style={{ gridColumn: 1, gridRow: `2 / span ${n}` }} className="sc-span"><Cell {...p} k="theme" cls="c-theme" label="Thème" /></div>
      <div style={{ gridColumn: 2, gridRow: `2 / span ${n}` }} className="sc-span"><Cell {...p} k="these" cls="c-these" label="Thèse" /></div>
      {s.args.map((a, i) => <Fragment key={i}>
        <div style={{ gridColumn: 3, gridRow: `${start[i]} / span ${rows[i]}` }} className="sc-argbox"><Cell {...p} k={"arg" + i} cls="c-arg" label={"car · Argument " + (i + 1)} /></div>
        {Array.from({ length: rows[i] }, (_, j) => <Fragment key={j}>
          <div style={{ gridColumn: 4, gridRow: start[i] + j }}><Cell {...p} k={"expl" + i + "_" + j} cls="c-expl" label="parce que · Explication" /></div>
          <div style={{ gridColumn: 5, gridRow: start[i] + j }}><Cell {...p} k={"ex" + i + "_" + j} cls="c-ex" label="par exemple · Exemple" /></div>
        </Fragment>)}
      </Fragment>)}
    </div>
    {(s.contre || (hidden && hidden.includes("contre"))) && <Cell {...p} k="contre" cls="c-contre" label="Contre-argument / concession et réfutation (hors lignes)" />}
    {s.autres && <div className="sc-cell c-autre"><span className="sc-lab">Autres fonctions (hors schéma)</span><ul className="clean">{s.autres.map((x, i) => <T as="li" key={i}>{x}</T>)}</ul></div>}
    {phrases && !hidden && <PhraseTest s={s} />}
  </div>;
}

// ---------- Schéma éditable (trame vide) ----------
const newArg = () => ({ arg: "", lignes: [{ expl: "", ex: "" }] });
export const emptySchema = (n = 3) => ({ theme: "", these: "", contre: "", args: Array.from({ length: n }, newArg) });
// accepte l'ancien format {arg, expl, ex} enregistré dans le navigateur
export const normSchema = v => { const x = v || emptySchema(); return { theme: x.theme || "", these: x.these || "", contre: x.contre || "", args: (x.args && x.args.length ? x.args : emptySchema().args).map(a => ({ arg: a.arg || "", lignes: normLignes(a).map(l => ({ expl: l.expl || "", ex: l.ex || "" })) })) }; };

export function SchemaEditor({ value, onChange, hints }) {
  const v = normSchema(value);
  const set = patch => onChange({ ...v, ...patch });
  const setArg = (i, patch) => set({ args: v.args.map((a, j) => (j === i ? { ...a, ...patch } : a)) });
  const setL = (i, j, k, x) => setArg(i, { lignes: v.args[i].lignes.map((l, m) => (m === j ? { ...l, [k]: x } : l)) });
  const H = hints || {};
  return <div className="schema edit" role="group" aria-label="Mon schéma">
    <div className="sc-top">
      <label className="sc-cell c-theme"><span className="sc-lab">Thème <small>(sujet du texte, sans avis)</small></span><textarea rows={2} value={v.theme} onChange={e => set({ theme: e.target.value })} placeholder={H.theme || "De quoi parle le texte ?"} /></label>
      <label className="sc-cell c-these"><span className="sc-lab">Thèse <small>(avis de l’auteur, une phrase)</small></span><textarea rows={2} value={v.these} onChange={e => set({ these: e.target.value })} placeholder={H.these || "Que pense l’auteur de ce sujet ?"} /></label>
    </div>
    {v.args.map((a, i) => <div className="sc-argblock" key={i}>
      <div className="sc-row">
        <span className="sc-conn" aria-hidden="true">car</span>
        <label className="sc-cell c-arg"><span className="sc-lab">Argument {i + 1}</span><textarea rows={2} value={a.arg} onChange={e => setArg(i, { arg: e.target.value })} placeholder="Une raison, lisible après « car »" /></label>
        <div className="sc-lines">
          {a.lignes.map((l, j) => <div className="sc-line" key={j}>
            <span className="sc-conn" aria-hidden="true">parce que</span>
            <label className="sc-cell c-expl"><span className="sc-lab">Explication {a.lignes.length > 1 ? j + 1 : ""}</span><textarea rows={2} value={l.expl} onChange={e => setL(i, j, "expl", e.target.value)} placeholder="Lisible après « parce que »" /></label>
            <span className="sc-conn" aria-hidden="true">par ex.</span>
            <label className="sc-cell c-ex"><span className="sc-lab">Exemple</span><textarea rows={2} value={l.ex} onChange={e => setL(i, j, "ex", e.target.value)} placeholder="Un cas précis (s’il y en a un)" /></label>
          </div>)}
          <div className="row">
            <button className="btn small ghost" onClick={() => setArg(i, { lignes: [...a.lignes, { expl: "", ex: "" }] })}><Icon n="plus" />Explication</button>
            {a.lignes.length > 1 && <button className="btn small ghost" onClick={() => setArg(i, { lignes: a.lignes.slice(0, -1) })}><Icon n="minus" />Explication</button>}
          </div>
        </div>
      </div>
    </div>)}
    <div className="row">
      <button className="btn small" onClick={() => set({ args: [...v.args, newArg()] })}><Icon n="plus" />Ajouter un argument</button>
      {v.args.length > 1 && <button className="btn small" onClick={() => set({ args: v.args.slice(0, -1) })}><Icon n="minus" />Retirer le dernier argument</button>}
    </div>
    <label className="sc-cell c-contre"><span className="sc-lab">Contre-argument / concession et réfutation <small>(s’il y en a)</small></span><textarea rows={2} value={v.contre} onChange={e => set({ contre: e.target.value })} placeholder="Certes… / On objecte que… → Pourtant…" /></label>
    <PhraseTest s={v} title="Le test de la phrase sur mon schéma" />
  </div>;
}
export const schemaToText = raw => { const v = normSchema(raw); return ["Thème : " + (v.theme || "…"), "Thèse : " + (v.these || "…"), ...v.args.flatMap((a, i) => ["Argument " + (i + 1) + " : " + (a.arg || "…"), ...a.lignes.map(l => "   parce que (explication) : " + (l.expl || "…") + " | par exemple : " + (l.ex || "—"))]), v.contre ? "Contre-argument et réfutation : " + v.contre : null, "Test de la phrase :", ...lignesDe(v).map(l => "   " + l.phrase)].filter(Boolean).join("\n"); };
export const schemaRef = s => ["Thème : " + s.theme, "Thèse : " + s.these, ...s.args.map((a, i) => `Argument ${i + 1} : ${a.arg} ` + normLignes(a).map(l => `[explication : ${l.expl}${l.ex ? " → exemple : " + l.ex : ""}]`).join(" ")), ...(s.contre ? [s.contre] : [])];

// ---------- Texte coloré par rôles ----------
export function RoleLegend({ roles }) {
  return <div className="legend-roles">{roles.map(r => <span key={r} className={"rl r-" + r}><i />{ROLES[r].t}</span>)}</div>;
}
export function TextRoles({ id, colored = true, title = true }) {
  const t = getText(id);
  const used = [...new Set(t.paras.flat().map(s => s[0]))];
  return <div className="doc textroles">
    {title && <span className="dlab">« {t.titre} » · {t.auteur}</span>}
    {t.paras.map((p, i) => <p key={i}>{p.map(([r, s], j) => <Fragment key={j}><T as="span" className={colored ? "seg r-" + r : "seg"}>{s}</T>{" "}</Fragment>)}</p>)}
    <span className="src">{t.auteur}, {t.source}. Texte d’entraînement écrit pour cette application.</span>
    {colored && <RoleLegend roles={used} />}
  </div>;
}
export function PlainText({ id, open: o = false }) {
  const [open, setOpen] = useState(o);
  const t = getText(id);
  return <details className="doc" open={open} onToggle={e => setOpen(e.target.open)}>
    <summary><b>Texte : « {t.titre} »</b> <span className="muted small">({t.auteur} · niveau {t.niveau})</span></summary>
    {t.paras.map((p, i) => <T key={i}>{p.map(s => s[1]).join(" ")}</T>)}
    <span className="src">{t.auteur}, {t.source}. Texte d’entraînement écrit pour cette application.</span>
  </details>;
}

// ---------- Compteur de mots ----------
export function WordCount({ text, max }) {
  const n = countW(text);
  const over = max && n > max;
  return <span className={"tag " + (over ? "ko" : n ? "ok" : "")} role="status">{n} mot{n > 1 ? "s" : ""}{max ? " / " + max + " max" : ""}{over ? " : trop long" : ""}</span>;
}

// ---------- Copier pour l'IA ----------
export function CopyAI({ text, prompt, label = "mon texte" }) {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const p = useMemo(() => buildPrompt({ ...prompt, production: text }), [text, prompt]);
  const go = async (t, m) => { const ok = await copyText(t); setMsg(ok ? m : "La copie a échoué : sélectionne le texte et copie-le à la main."); setTimeout(() => setMsg(""), 4000); };
  return <div className="copyai">
    <div className="row">
      <button className="btn" disabled={!text.trim()} onClick={() => go(text, "Texte copié.")}><Icon n="copy" />Copier {label}</button>
      <button className="btn primary" disabled={!text.trim()} onClick={() => go(p, "Consigne et texte copiés : colle-les dans ton assistant IA.")}><Icon n="spark" />Copier pour un retour de l’IA</button>
      <button className="btn ghost small" onClick={() => setShow(s => !s)}><Icon n="eye" />{show ? "Masquer" : "Voir"} la consigne envoyée</button>
    </div>
    {msg && <p className="small" role="status" style={{ color: "var(--pos-strong)" }}>{msg}</p>}
    <p className="small muted">Le bouton bleu copie ton texte avec une consigne qui explique la tâche, la méthode et les critères à l’IA. Colle le tout dans l’assistant de ton choix : il te donnera un retour constructif, sans faire le travail à ta place.</p>
    {show && <pre className="prompt-view">{p}</pre>}
  </div>;
}

// ---------- Trame (champs guidés qui s'assemblent) ----------
// fields : [[clé, étiquette, début de phrase, aide?]]
export function Trame({ fields, value, onChange, side }) {
  const v = value || {};
  return <div className="trame">
    {fields.map(([k, lab, start, help], i) => <div key={k} className="trame-row">
      <label className="field"><span><span className="step-n">{i + 1}</span>{lab}</span>
        {help && <small>{help}</small>}
        <textarea rows={3} value={v[k] != null ? v[k] : start} onChange={e => onChange({ ...v, [k]: e.target.value })} /></label>
      {side && side[k] && <div className="trame-side">{side[k]}</div>}
    </div>)}
  </div>;
}
export const assemble = (fields, v) => fields.map(([k, , start]) => (v && v[k] != null ? v[k] : start)).map(x => String(x || "").trim()).filter(x => x && !fields.some(f => f[2].trim() === x)).join("\n\n");

// ---------- Exercice de marquage dans le texte ----------
export function MarkText({ id, roles, onResult }) {
  const t = getText(id);
  const flat = t.paras.flatMap((p, pi) => p.map((s, si) => ({ key: pi + "-" + si, role: s[0], text: s[1], pi })));
  const [cur, setCur] = useState(roles[1] || roles[0]);
  const [marks, setMarks] = useState({});
  const [checked, setChecked] = useState(false);
  const ok = flat.filter(s => marks[s.key] === s.role).length;
  const all = flat.every(s => marks[s.key]);
  return <div className="stack">
    <div className="palette" role="radiogroup" aria-label="Choisis un rôle, puis clique sur les phrases">
      {roles.map(r => <button key={r} role="radio" aria-checked={cur === r} className={"btn small rb r-" + r + (cur === r ? " on" : "")} onClick={() => setCur(r)}><i />{ROLES[r].t}</button>)}
    </div>
    <p className="small muted">Choisis un rôle ci-dessus, puis clique sur chaque phrase du texte. Clique à nouveau pour changer.</p>
    <div className="doc marktext">
      {t.paras.map((p, pi) => <p key={pi}>{flat.filter(s => s.pi === pi).map(s => {
        const m = marks[s.key]; const bad = checked && m !== s.role;
        return <Fragment key={s.key}><button type="button" className={"mk " + (m ? "r-" + m : "") + (checked ? (bad ? " bad" : " good") : "")} onClick={() => { if (!checked) setMarks(x => ({ ...x, [s.key]: cur })); }} aria-label={s.text + (m ? " : " + ROLES[m].t : "")}>{s.text}</button>
          {checked && bad && <span className="mk-fix">→ {ROLES[s.role].t}</span>}{" "}</Fragment>;
      })}</p>)}
    </div>
    <div className="row">
      {!checked ? <button className="btn primary" disabled={!all} onClick={() => { setChecked(true); onResult && onResult(ok === flat.length); }}>Vérifier</button>
        : <button className="btn" onClick={() => { setMarks({}); setChecked(false); }}><Icon n="reset" />Recommencer</button>}
      {!all && !checked && <span className="small muted">{Object.keys(marks).length} / {flat.length} phrases marquées</span>}
      {checked && <span className={"tag " + (ok === flat.length ? "ok" : "ko")}>{ok} / {flat.length} correctes</span>}
    </div>
    {checked && <div className="correction"><h4>Correction</h4><TextRoles id={id} title={false} /></div>}
  </div>;
}

// ---------- Remettre dans l'ordre ----------
export function OrderEx({ items, conclusion, onResult }) {
  const [order, setOrder] = useState(() => { let s = shuffle(items.map((_, i) => i)); if (s.every((x, i) => x === i)) s = s.reverse(); return s; });
  const [checked, setChecked] = useState(false);
  const move = (i, d) => setOrder(o => { const n = [...o]; const j = i + d; if (j < 0 || j >= n.length) return o; [n[i], n[j]] = [n[j], n[i]]; return n; });
  const ok = order.every((x, i) => x === i);
  return <div className="stack">
    <ol className="order">{order.map((x, i) => <li key={x} className={checked ? (x === i ? "good" : "bad") : ""}>
      <span className="row" style={{ flexWrap: "nowrap" }}><span className="ord-btns"><button className="btn small ghost" disabled={checked || i === 0} onClick={() => move(i, -1)} aria-label="Monter"><Icon n="up" /></button><button className="btn small ghost" disabled={checked || i === order.length - 1} onClick={() => move(i, 1)} aria-label="Descendre"><Icon n="down" /></button></span><T as="span">{items[x]}</T></span></li>)}</ol>
    <div className="row">{!checked ? <button className="btn primary" onClick={() => { setChecked(true); onResult && onResult(ok); }}>Vérifier</button> : <button className="btn" onClick={() => setChecked(false)}>Modifier</button>}</div>
    {checked && <div className={"feedback " + (ok ? "ok" : "ko")}><b>{ok ? "Bon ordre ! " : "Pas encore : les phrases en rouge sont mal placées. "}</b><T as="span">{conclusion}</T></div>}
  </div>;
}

// ---------- Carte d'argument du livre : lignes explication → exemple ----------
export function ArgCard({ id }) {
  const a = SCHEMA_LIVRE.args.find(x => x.id === id);
  return <div className="argcard">
    <div className="ac-head"><span className="tag acc">{a.id}</span><span className="sc-conn">car</span><T as="b">{a.arg}</T><ListenBtn text={a.arg} /></div>
    {normLignes(a).map((l, j) => <div className="ac-line" key={j}>
      <div className="ac-col c-expl"><span className="sc-lab">parce que · Explication</span><T>{l.expl}</T></div>
      {l.ex ? <div className="ac-col c-ex"><span className="sc-lab">par exemple · Exemple</span><T>{l.ex}</T></div> : <div className="ac-col empty"><span className="small muted">pas d’exemple</span></div>}
    </div>)}
    <p className="small muted">Fragments concernés : {a.fragments.join(" · ")}</p>
  </div>;
}

// ---------- Grilles d'évaluation de l'examen ----------
export function Grille({ kind, id, expected, onDone }) {
  const G = kind === "schema" ? [{ g: GRILLE_SCHEMA.titre, criteres: GRILLE_SCHEMA.criteres }] : GRILLE_RESUME.groupes;
  const [v, setV] = usePersist("gr_" + kind + "_" + id, {});
  const [checked, setChecked] = useState(false);
  const all = G.flatMap(g => g.criteres);
  const exp = expected || null;
  const nExp = exp ? Object.keys(exp).length : 0;
  const nOk = exp ? Object.entries(exp).filter(([k, x]) => v[k] === x[0]).length : 0;
  return <div className="grille">
    {G.map(g => <div key={g.g} className="gr-group">
      <b className="gr-g">{g.g}</b>
      {g.criteres.map(c => { const e = exp && exp[c.id]; return <div key={c.id} className={"gr-row" + (checked && e ? (v[c.id] === e[0] ? " good" : " bad") : "")}>
        <div className="gr-c"><span>{c.t}</span><details><summary className="small">Comment vérifier ?</summary><span className="small muted">{c.aide}</span></details></div>
        <div className="gr-lv" role="radiogroup" aria-label={c.t}>{c.niveaux.map((n, k) => <button key={k} role="radio" aria-checked={v[c.id] === k} className={"lv lv" + Math.min(k, 3) + (v[c.id] === k ? " on" : "")} onClick={() => !checked && setV(x => ({ ...x, [c.id]: k }))}>{n}</button>)}</div>
        {checked && e && <div className="gr-exp small"><b>Attendu : {c.niveaux[e[0]]}.</b> {e[1]}</div>}
      </div>; })}
    </div>)}
    {g_recev(kind)}
    <div className="row">
      {exp && !checked && <button className="btn primary" disabled={Object.keys(exp).some(k => v[k] == null)} onClick={() => { setChecked(true); onDone && onDone(nOk === nExp); }}>Comparer avec la correction</button>}
      {exp && checked && <><span className={"tag " + (nOk === nExp ? "ok" : "ko")}>{nOk} / {nExp} niveaux identiques</span><button className="btn small" onClick={() => setChecked(false)}>Modifier</button></>}
      {!exp && <span className="small muted">{all.filter(c => v[c.id] != null).length} / {all.length} critères évalués · enregistré dans ce navigateur</span>}
      <button className="btn small ghost" onClick={() => { setV({}); setChecked(false); }}><Icon n="reset" />Effacer</button>
    </div>
  </div>;
}
const g_recev = kind => kind === "resume" ? <p className="small muted">Recevabilité : la feuille de matière l’évalue « en fonction du nombre de mots » ; les niveaux affichés ici sont indicatifs.</p> : <p className="small muted">Langue : niveaux indicatifs (non détaillés sur la feuille de matière).</p>;

// ---------- Construire une ligne de schéma qui forme une phrase ----------
export function LigneEx({ it, onResult }) {
  const [sel, setSel] = useState({ arg: "", expl: "", ex: "" });
  const [checked, setChecked] = useState(false);
  const opts = useMemo(() => ({ arg: shuffle(it.arg), expl: shuffle(it.expl), ex: shuffle(it.ex) }), [it.id]);
  const ok = ["arg", "expl", "ex"].every(k => sel[k] === it[k][0]);
  const ph = phraseLigne(it.these, sel.arg, sel.expl, sel.ex);
  const Sel = ({ k, lab, conn, cls }) => <label key={k} className={"sc-cell " + cls}><span className="sc-lab">{conn} · {lab}</span>
    <select value={sel[k]} disabled={checked} onChange={e => setSel(x => ({ ...x, [k]: e.target.value }))}><option value="">Choisis…</option>{opts[k].map((o, i) => <option key={i} value={o}>{o}</option>)}</select>
    {checked && sel[k] !== it[k][0] && <span className="small" style={{ color: "var(--neg-strong)" }}>→ {it[k][0]}</span>}</label>;
  return <div className="stack">
    <div className="sc-cell c-these"><span className="sc-lab">Thèse</span><T>{it.these}</T></div>
    <div className="ligne-sel">{Sel({ k: "arg", lab: "Argument", conn: "car", cls: "c-arg" })}{Sel({ k: "expl", lab: "Explication", conn: "parce que", cls: "c-expl" })}{Sel({ k: "ex", lab: "Exemple", conn: "par exemple", cls: "c-ex" })}</div>
    <div className="doc"><span className="dlab">La phrase obtenue</span><T>{ph}</T><ListenBtn text={ph} label="Écouter la phrase" small={false} /></div>
    <div className="row">{!checked ? <button className="btn primary" disabled={!sel.arg || !sel.expl || !sel.ex} onClick={() => { setChecked(true); onResult && onResult(ok); }}>Vérifier</button> : <button className="btn" onClick={() => { setChecked(false); setSel({ arg: "", expl: "", ex: "" }); }}><Icon n="reset" />Recommencer</button>}</div>
    {checked && <div className={"feedback " + (ok ? "ok" : "ko")}><b>{ok ? "La ligne est cohérente ! " : "Cette ligne ne tient pas encore. "}</b><T as="span">{it.e}</T></div>}
  </div>;
}
