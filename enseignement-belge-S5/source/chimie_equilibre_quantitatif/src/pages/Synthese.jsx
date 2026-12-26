import React from "react";
import { useApp, T, F, Icon } from "../ui.jsx";
import { COURS } from "../content/cours.js";

// Fiche de synthèse : tous les « À retenir » du cours, par chapitre (imprimable).
export default function Synthese() {
  const { go } = useApp();
  return <>
    <div className="card">
      <h1>Fiche de synthèse</h1>
      <T>Tous les « À retenir » du cours, rassemblés par partie. Pour bien l’utiliser : cache une ligne, essaie de la redire avec tes mots, puis vérifie. Tu peux aussi l’imprimer.</T>
      <div className="row noprint"><button className="btn" onClick={() => { try { window.print(); } catch (e) { /* rien */ } }}><Icon n="print" />Imprimer</button><button className="btn" onClick={() => go("memo")}><Icon n="cards" />Mémoriser avec les cartes</button></div>
    </div>
    {COURS.map(c => <section key={c.id} className="card synth">
      <h2><F>{"Partie " + c.n + " · " + c.titre}</F></h2>
      {c.lecons.map((l, i) => <div key={l.id} className="synth-l">
        <h3><button className="linkbtn" onClick={() => go("cours", l.id)}><F>{c.n + "." + (i + 1) + " " + l.titre}</F></button></h3>
        <ul className="clean">{l.pages.flatMap(p => p.retenir || []).map((r, k) => <T as="li" key={k}>{r}</T>)}</ul>
      </div>)}
    </section>)}
  </>;
}
