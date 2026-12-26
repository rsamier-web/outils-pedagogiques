import React from "react";
import { useApp, T, F, Box, Icon, Progress } from "../ui.jsx";
import { load } from "../store.js";
import { ALL_LESSONS, COURS } from "../content/cours.js";
import { dueCount } from "./Flash.jsx";
import { Diagram } from "../diagrams/index.jsx";

export default function Home() {
  const { go } = useApp();
  const seen = load("seen", {});
  const nSeen = ALL_LESSONS.filter(l => seen[l.id]).length;
  const quiz = load("quizBest", {});
  const exs = load("exs", {});
  const due = dueCount();
  const next = ALL_LESSONS.find(l => !seen[l.id]);
  return <>
    <div className="card">
      <h1>Chimie S5 · Équilibre chimique, approche quantitative</h1>
      <T>{"Cette application t’aide à **comprendre**, **mémoriser** et **utiliser** les notions du chapitre 3 de l’UAA7 « Les équilibres chimiques » (5e secondaire, sciences générales) : la loi de Guldberg et Waage, la constante d’équilibre {Kc}, la table des constantes, les calculs avec le tableau d’avancement et, en option, {Kp}. Elle fait suite au chapitre 1 (équilibre dynamique) et au chapitre 2 (spontanéité)."}</T>
      <div className="grid3">
        <div className="stat"><b>{nSeen}/{ALL_LESSONS.length}</b><span>leçons parcourues</span></div>
        <div className="stat"><b>{due}</b><span>cartes mémoire à revoir aujourd’hui</span></div>
        <div className="stat"><b>{Object.values(exs).filter(v => v === "ok").length}</b><span>exercices réussis</span></div>
        <div className="stat"><b>{Object.keys(quiz).length}</b><span>quiz terminés</span></div>
      </div>
      <Progress value={nSeen / ALL_LESSONS.length} />
      <div className="row">
        {next ? <button className="btn primary" onClick={() => go("cours", next.id)}><Icon n="book" /><F>{(nSeen ? "Continuer : " : "Commencer : ") + next.titre}</F></button> : <button className="btn primary" onClick={() => go("evaluations")}><Icon n="doc" />Tout est lu : passe aux évaluations</button>}
        {due > 0 && <button className="btn" onClick={() => go("memo")}><Icon n="cards" />Réviser mes {due} cartes</button>}
        <button className="btn" onClick={() => go("labo")}><Icon n="flask" />Labo virtuel</button>
      </div>
    </div>

    <div className="toc">{COURS.map(c => { const n = c.lecons.filter(l => seen[l.id]).length; return <button key={c.id} onClick={() => go("cours", c.lecons[0].id)}><b><F>{"Partie " + c.n + " · " + c.titre}</F></b><span><F>{c.sous}</F></span><span>{n}/{c.lecons.length} leçons lues</span></button>; })}</div>

    <div className="grid2">
      <div className="card">
        <h2>Comment bien apprendre avec cette application</h2>
        <ol className="clean">
          <T as="li">**Commence par les mots** : parcours le glossaire de la partie que tu vas étudier. Connaître les mots avant la leçon allège le travail de ta mémoire.</T>
          <T as="li">**Lis une leçon courte** : le texte et le schéma sont côte à côte. Manipule le schéma et clique sur les mots soulignés pour voir leur définition.</T>
          <T as="li">**Réponds à la question de fin de leçon** sans relire : c’est en allant chercher dans ta mémoire que tu retiens le mieux.</T>
          <T as="li">**Mesure Kc toi-même** dans le labo virtuel.</T>
          <T as="li">**Fais tes cartes mémoire chaque jour** (10 minutes suffisent) : l’application te repropose chaque carte juste avant que tu l’oublies.</T>
          <T as="li">**Fais les quiz**, d’abord par thème, puis mélangés.</T>
          <T as="li">**Pour les calculs** : étudie d’abord l’exercice résolu, puis fais les exercices, puis l’atelier de calcul (problèmes illimités).</T>
          <T as="li">**Termine par une évaluation corrigée**, dans les conditions d’un vrai contrôle.</T>
        </ol>
        <p className="small muted">Le bouton « Lire la page » (en haut) lit le texte à voix haute. Les réglages de la voix sont dans l’engrenage.</p>
      </div>
      <div className="card">
        <h2>Ce que tu dois savoir faire</h2>
        <Box kind="retenir" label="Savoirs"><T>Énoncer la loi reliant les concentrations d’un système à l’état d’équilibre dynamique (loi de Guldberg et Waage) ; citer les facteurs qui influencent ou non la valeur de la constante d’équilibre.</T></Box>
        <Box kind="info" label="Savoir-faire"><T>{"Utiliser les symboles {C_X} (avant réaction) et [X] (à l’équilibre) ; écrire l’expression de {Kc} (ou {Kp}) à partir de l’équation ; calculer {Kc} à partir des quantités de matière ; calculer les concentrations à l’équilibre à partir de {Kc}."}</T></Box>
        <Box kind="attention" label="Processus"><T>{"Utiliser une table des constantes pour distinguer une réaction complète d’une réaction limitée à un équilibre ; calculer {Kc} associée à une transformation ; prévoir la concentration d’une espèce à l’équilibre à partir de {Kc}."}</T></Box>
      </div>
    </div>

    <div className="card">
      <h2>Aperçu : que dit la valeur de K<sub>c</sub> ?</h2>
      <Diagram id="avancement" />
    </div>
  </>;
}
