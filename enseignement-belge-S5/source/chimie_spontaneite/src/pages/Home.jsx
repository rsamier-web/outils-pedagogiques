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
      <h1>Chimie S5 · Spontanéité des réactions et prévision du caractère complet ou incomplet</h1>
      <T>Cette application t’aide à **comprendre**, **mémoriser** et **utiliser** les notions du chapitre 2 de l’UAA7 « Les équilibres chimiques » (5e secondaire, sciences générales) : réactions spontanées, facteur énergétique (ΔH, enthalpie, stabilité), facteur de désordre (entropie, Δn(g)), prévision du caractère complet ou incomplet d’une réaction, et le procédé Solvay. Il fait suite au chapitre 1 (réactions complètes et incomplètes, équilibre dynamique).</T>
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
          <T as="li">**Réalise les cinq expériences dans le labo virtuel** et remplis le tableau d’observations, puis entraîne-toi à prévoir des réactions dans l’atelier de prévision.</T>
          <T as="li">**Fais tes cartes mémoire chaque jour** (10 minutes suffisent) : l’application te repropose chaque carte juste avant que tu l’oublies.</T>
          <T as="li">**Fais les quiz**, d’abord par partie, puis mélangés.</T>
          <T as="li">**Fais les exercices** : lis d’abord l’exercice résolu, puis essaie seul avant d’ouvrir la correction.</T>
          <T as="li">**Termine par une évaluation corrigée**, dans les conditions d’un vrai contrôle.</T>
        </ol>
        <p className="small muted">Le bouton « Lire la page » (en haut) lit le texte à voix haute. Les réglages de la voix sont dans l’engrenage.</p>
      </div>
      <div className="card">
        <h2>Ce que tu dois savoir faire</h2>
        <Box kind="retenir" label="Savoirs">
          <T>{"Définir une réaction spontanée ; citer les deux facteurs de spontanéité d’une réaction chimique ; écrire la formule qui permet de déterminer la variation de désordre ({Δn(g)} = Σ coef(P) − Σ coef(R)) ; citer les deux facteurs qui permettent de déterminer le caractère complet ou incomplet d’une réaction."}</T>
        </Box>
        <Box kind="info" label="Savoir-faire">
          <T>{"Expliquer l’influence du facteur énergétique sur la spontanéité ; expliquer ce que signifie « désordre » en chimie ; déterminer si le désordre augmente en calculant {Δn(g)} ; prévoir la spontanéité d’une réaction connaissant son équation et son ΔH ; utiliser les facteurs d’énergie et de désordre pour déterminer si une réaction est spontanée, et si elle aboutit ou non à un état d’équilibre dynamique."}</T>
        </Box>
        <Box kind="attention" label="Processus">
          <T>Expliquer pourquoi certaines réactions chimiques sont réversibles et d’autres pas (A) : la partie 4 du cours, les familles d’exercices 6 et 7 et l’examen blanc t’y préparent.</T>
        </Box>
      </div>
    </div>

    <div className="card">
      <h2>Aperçu : les quatre cas possibles</h2>
      <Diagram id="quatre_cas" />
    </div>
  </>;
}
