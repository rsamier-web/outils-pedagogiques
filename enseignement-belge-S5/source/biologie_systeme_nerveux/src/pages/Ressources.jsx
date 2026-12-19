import React from "react";
import { T } from "../ui.jsx";
import { RESSOURCES } from "../content/ressources.js";
import { PHOTOS, photoPage } from "../art.js";

export default function Ressources() {
  return <>
    <div className="card">
      <h1>Ressources libres</h1>
      <T>Des schémas réutilisables, des sites et des vidéos gratuits pour illustrer et approfondir le chapitre. Les sites s’ouvrent dans un nouvel onglet.</T>
    </div>
    {RESSOURCES.map(c => <section key={c.cat} className="stack">
      <h2>{c.cat}</h2>
      <div className="reslist">{c.items.map(r => <div key={r.url} className="resitem">
        <a href={r.url} target="_blank" rel="noopener noreferrer">{r.t}</a>
        <span>{r.d}</span>
        <span className="small muted">{r.lic}</span>
      </div>)}</div>
    </section>)}
    <section className="card">
      <h2>Crédits des photographies utilisées dans l’application</h2>
      <ul className="clean">{Object.values(PHOTOS).map(p => <li key={p.f}><a href={photoPage(p.f)} target="_blank" rel="noopener noreferrer">{p.t}</a><span className="small muted"> · {p.a} · {p.l}</span></li>)}</ul>
      <p className="small muted">Dessins de l’œil, de l’oreille, de la peau et de l’encéphale : Servier Medical Art (smart.servier.com), licence CC BY, via Bioicons. Neurone en T : Marnie Maddock (CC BY 4.0). Neurone pyramidal : Fabian Mikulasch (CC0). Les autres schémas ont été dessinés pour cette application d’après les documents du manuel.</p>
    </section>
  </>;
}
