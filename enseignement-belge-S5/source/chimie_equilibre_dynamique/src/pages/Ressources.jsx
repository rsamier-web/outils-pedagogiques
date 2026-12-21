import React from "react";
import { T, F } from "../ui.jsx";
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
        <a href={r.url} target="_blank" rel="noopener noreferrer"><F>{r.t}</F></a>
        <T as="span">{r.d}</T>
        <span className="small muted">{r.lic}</span>
      </div>)}</div>
    </section>)}
    <section className="card">
      <h2>Crédits des photographies utilisées dans l’application</h2>
      <ul className="clean">{Object.values(PHOTOS).map(p => <li key={p.f}><a href={photoPage(p.f)} target="_blank" rel="noopener noreferrer"><F>{p.t}</F></a><span className="small muted"> · {p.a} · {p.l}</span></li>)}</ul>
      <p className="small muted">Tous les schémas, graphiques, simulations et le labo virtuel ont été dessinés pour cette application d’après les documents du manuel (UAA7, chapitre 1). Les photographies sont chargées depuis Wikimedia Commons et remplacées par un texte hors connexion.</p>
    </section>
  </>;
}
