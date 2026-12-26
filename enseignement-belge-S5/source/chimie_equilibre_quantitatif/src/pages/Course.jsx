import React, { useState, useEffect, useMemo } from "react";
import { useApp, T, F, Box, Icon, shuffle } from "../ui.jsx";
import { COURS, ALL_LESSONS } from "../content/cours.js";
import { usePersist } from "../store.js";
import { Visual } from "../diagrams/index.jsx";

function Check({ c, id }) {
  const [ans, setAns] = useState(null);
  const order = useMemo(() => shuffle(c.o.map((_, i) => i)), [id]);
  useEffect(() => setAns(null), [id]);
  return <div className="card">
    <span className="tag acc" style={{ alignSelf: "flex-start" }}>Vérifie ce que tu as retenu (sans relire)</span>
    <T as="h3">{c.q}</T>
    <div className="opts" role="list">
      {order.map((i, n) => <button key={i} className={"opt" + (ans != null ? (i === c.a ? " good" : i === ans ? " bad" : "") : "")} disabled={ans != null} onClick={() => setAns(i)}><span className="k">{"ABCD"[n]}</span><T as="span">{c.o[i]}</T></button>)}
    </div>
    {ans != null && <div className={"feedback " + (ans === c.a ? "ok" : "ko")} role="status"><b>{ans === c.a ? "Bravo ! " : "Pas tout à fait. "}</b><T as="span">{c.e}</T></div>}
  </div>;
}

export default function Course() {
  const { route, go, setNextPage } = useApp();
  const [seen, setSeen] = usePersist("seen", {});
  const lid = route.sub[0];
  const [rev, setRev] = useState(false);
  useEffect(() => setRev(false), [route.sub.join("/")]);
  const lesson = ALL_LESSONS.find(l => l.id === lid);
  const pi = Math.max(0, Math.min(+(route.sub[1] || 0), lesson ? lesson.pages.length - 1 : 0));

  useEffect(() => {
    if (!lesson) { setNextPage(null); return; }
    const idx = ALL_LESSONS.indexOf(lesson);
    if (pi === lesson.pages.length - 1 && !seen[lesson.id]) setSeen(s => ({ ...s, [lesson.id]: Date.now() }));
    setNextPage(pi < lesson.pages.length - 1 ? () => go("cours", lesson.id, String(pi + 1)) : idx < ALL_LESSONS.length - 1 ? () => go("cours", ALL_LESSONS[idx + 1].id) : null);
    return () => setNextPage(null);
  }, [lid, pi]);

  if (!lesson) return <>
    <div className="card"><h1>Le cours</h1><T>Chaque leçon est découpée en pages courtes. Le texte et le schéma sont côte à côte : regarde le schéma pendant que tu lis, et manipule-le (étapes, curseurs, légendes à masquer). Clique sur un mot souligné pour voir sa définition.</T></div>
    {COURS.map(p => <section key={p.id} className="stack">
      <div><h2><F>{"Partie " + p.n + " · " + p.titre}</F></h2><p className="muted small"><F>{p.sous}</F></p></div>
      <div className="toc">{p.lecons.map((l, i) => <button key={l.id} className={seen[l.id] ? "seen" : ""} onClick={() => go("cours", l.id)}><b><F>{p.n + "." + (i + 1) + " " + l.titre}</F></b><span><F>{l.resume}</F></span><span>{l.pages.length} page{l.pages.length > 1 ? "s" : ""}{seen[l.id] ? " · lue ✓" : ""}</span></button>)}</div>
    </section>)}
  </>;

  const page = lesson.pages[pi];
  const idx = ALL_LESSONS.indexOf(lesson);
  const prev = pi > 0 ? () => go("cours", lesson.id, String(pi - 1)) : idx > 0 ? () => go("cours", ALL_LESSONS[idx - 1].id, String(ALL_LESSONS[idx - 1].pages.length - 1)) : null;
  const next = pi < lesson.pages.length - 1 ? () => go("cours", lesson.id, String(pi + 1)) : idx < ALL_LESSONS.length - 1 ? () => go("cours", ALL_LESSONS[idx + 1].id) : null;
  const last = pi === lesson.pages.length - 1;
  const num = lesson.partN + "." + (ALL_LESSONS.filter(l => l.part === lesson.part).indexOf(lesson) + 1);
  const chap = COURS.find(p => p.id === lesson.part);

  return <>
    <div className="row between noprint">
      <button className="btn small ghost" onClick={() => go("cours")}><Icon n="left" />Sommaire du cours</button>
      <span className="small muted">Page {pi + 1} / {lesson.pages.length}</span>
    </div>
    <div className="steps" aria-hidden="true">{lesson.pages.map((_, i) => <span key={i} className={i <= pi ? "done" : ""} />)}</div>
    <div>
      <p className="small muted"><F>{"Partie " + chap.n + " · " + num + " " + lesson.titre}</F></p>
      <h1><F>{page.titre}</F></h1>
    </div>
    <div className={"lesson" + (page.visuel && !page.full ? "" : " textonly")}>
      <div className="text">
        {page.blocs.map((b, i) => <T key={i}>{b}</T>)}
        {(page.formule || []).map((x, i) => <T as="div" className="formule hl" key={"f" + i}>{x}</T>)}
        {page.table && <div className="tbl-wrap"><table className="tbl"><thead><tr>{page.table.head.map((h, i) => <th key={i}><F>{h}</F></th>)}</tr></thead>
          <tbody>{page.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><T as="span">{c}</T></td>)}</tr>)}</tbody></table></div>}
        {page.retenir && page.cherche && !rev && <div className="box retenir" style={{ alignItems: "flex-start" }}><span className="lab">À retenir</span><T className="small">Cherche d’abord avec le schéma, puis affiche la conclusion.</T><button className="btn small" onClick={() => setRev(true)}><Icon n="eye" />J’ai cherché : afficher la conclusion</button></div>}
        {page.retenir && (!page.cherche || rev) && <Box kind="retenir"><ul className="clean">{page.retenir.map((r, i) => <T as="li" key={i}>{r}</T>)}</ul></Box>}
        {page.note && <T className="small muted">{page.note}</T>}
      </div>
      {page.visuel && <div className="visual"><Visual key={lesson.id + "-" + pi} v={page.visuel} /></div>}
    </div>
    {last && lesson.check && <Check c={lesson.check} id={lesson.id} />}
    <div className="row between noprint">
      <button className="btn" onClick={prev} disabled={!prev}><Icon n="left" />Précédent</button>
      <button className="btn primary" onClick={next || (() => go("memo"))}>{next ? (last ? "Leçon suivante" : "Page suivante") : "Réviser avec les cartes mémoire"}<Icon n="right" /></button>
    </div>
  </>;
}
