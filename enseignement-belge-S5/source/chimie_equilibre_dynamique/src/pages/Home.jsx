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
      <h1>Chimie S5 · Réactions complètes et incomplètes. Équilibre chimique dynamique</h1>
      <T>Cette application t’aide à **comprendre**, **mémoriser** et **utiliser** les notions du chapitre 1 de l’UAA7 « Les équilibres chimiques » (5e secondaire, sciences générales) : réactions complètes et incomplètes, lecture de graphiques et de tableaux d’évolution, état d’équilibre dynamique, réaction directe et inverse, équation avec la double flèche.</T>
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

    <div className="toc">{COURS.map(c => { const n = c.lecons.filter(l => seen[l.id]).length; return <button key={c.id} onClick={() => go("cours", c.lecons[0].id)}><b>Partie {c.n} · {c.titre}</b><span>{c.sous}</span><span>{n}/{c.lecons.length} leçons lues</span></button>; })}</div>

    <div className="grid2">
      <div className="card">
        <h2>Comment bien apprendre avec cette application</h2>
        <ol className="clean">
          <T as="li">**Commence par le glossaire** de la partie que tu vas étudier : connaître les mots avant la leçon allège le travail de ta mémoire.</T>
          <T as="li">**Lis une leçon courte** : le texte et le schéma sont côte à côte. Manipule le schéma (étapes, curseurs, boutons) et clique sur les mots soulignés pour voir leur définition.</T>
          <T as="li">**Réponds à la question de fin de leçon** sans relire : c’est en allant chercher dans ta mémoire que tu retiens le mieux.</T>
          <T as="li">**Fais l’expérience dans le labo virtuel**, puis remplis le rapport (observation, interprétation, conclusion).</T>
          <T as="li">**Fais tes cartes mémoire chaque jour** (10 minutes suffisent) : l’application te repropose chaque carte juste avant que tu l’oublies.</T>
          <T as="li">**Fais les quiz**, d’abord par partie, puis mélangés.</T>
          <T as="li">**Fais les exercices** : lis d’abord l’exercice résolu, puis essaie seul avant d’ouvrir la correction.</T>
          <T as="li">**Termine par une évaluation corrigée**, dans les conditions d’un vrai contrôle.</T>
        </ol>
        <p className="small muted">Le bouton « Lire la page » (en haut) lit le texte à voix haute. Les réglages de la voix sont dans l’engrenage.</p>
      </div>
      <div className="card">
        <h2>Ce que tu dois savoir faire</h2>
        <Box kind="retenir" label="Savoirs : définir">
          <T>Réaction complète (irréversible) et incomplète (réversible) ; système chimique à l’état d’équilibre dynamique ; réaction directe et réaction inverse.</T>
        </Box>
        <Box kind="info" label="Savoir-faire">
          <T>Analyser un graphique pour conclure sur le caractère complet ou incomplet d’une réaction ; analyser ou compléter un tableau d’évolution des quantités de matière ; identifier sur un graphique la courbe d’un réactif ou d’un produit ; reconnaître un système à l’état d’équilibre dynamique ; décrire, avec un exemple, le caractère dynamique d’un équilibre ; écrire l’équation d’une réaction qui aboutit à un équilibre dynamique.</T>
        </Box>
        <Box kind="attention" label="Processus">
          <T>Distinguer expérimentalement un phénomène chimique réversible d’un phénomène chimique irréversible (compétence C) : le labo virtuel, la famille d’exercices 2 et l’évaluation de laboratoire t’y préparent.</T>
        </Box>
      </div>
    </div>

    <div className="card">
      <h2>Aperçu : réaction complète ou incomplète ?</h2>
      <Diagram id="avant_apres" props={{ cas: "hi" }} />
    </div>
  </>;
}
