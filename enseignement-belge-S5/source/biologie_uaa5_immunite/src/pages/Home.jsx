import React from "react";
import { useApp, T, Box, Icon, Progress } from "../ui.jsx";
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
      <h1>Biologie S5 · L’organisme humain se protège</h1>
      <T>Cette application t’aide à **comprendre**, **mémoriser** et **utiliser** les notions des chapitres 1 à 4 et 7 de l’UAA5 (sciences générales, 5e secondaire) : les micro-organismes, les composants du système immunitaire, le soi et le non-soi, la réponse immunitaire innée, puis la vaccination et la sérothérapie.</T>
      <div className="grid3">
        <div className="stat"><b>{nSeen}/{ALL_LESSONS.length}</b><span>leçons parcourues</span></div>
        <div className="stat"><b>{due}</b><span>cartes mémoire à revoir aujourd’hui</span></div>
        <div className="stat"><b>{Object.values(exs).filter(v => v === "ok").length}</b><span>exercices réussis</span></div>
        <div className="stat"><b>{Object.keys(quiz).length}</b><span>quiz terminés</span></div>
      </div>
      <Progress value={nSeen / ALL_LESSONS.length} />
      <div className="row">
        {next ? <button className="btn primary" onClick={() => go("cours", next.id)}><Icon n="book" />{nSeen ? "Continuer : " : "Commencer : "}{next.titre}</button> : <button className="btn primary" onClick={() => go("evaluations")}><Icon n="doc" />Tout est lu : passe aux évaluations</button>}
        {due > 0 && <button className="btn" onClick={() => go("memo")}><Icon n="cards" />Réviser mes {due} cartes</button>}
      </div>
    </div>

    <div className="toc">{COURS.map(c => { const n = c.lecons.filter(l => seen[l.id]).length; return <button key={c.id} onClick={() => go("cours", c.lecons[0].id)}><b>Chapitre {c.n} · {c.titre}</b><span>{c.sous}</span><span>{n}/{c.lecons.length} leçons lues</span></button>; })}</div>

    <div className="grid2">
      <div className="card">
        <h2>Comment bien apprendre avec cette application</h2>
        <ol className="clean">
          <T as="li">**Lis une leçon courte** : le texte et le schéma sont côte à côte. Manipule le schéma (étapes, curseurs) et clique sur les mots soulignés pour voir leur définition.</T>
          <T as="li">**Réponds à la question de fin de leçon** sans relire : c’est en allant chercher dans ta mémoire que tu retiens le mieux.</T>
          <T as="li">**Légende les schémas de mémoire** avec le bouton « Je m’entraîne », puis joue à « Où est… ? ».</T>
          <T as="li">**Fais tes cartes mémoire chaque jour** (10 minutes suffisent) : l’application te repropose chaque carte juste avant que tu l’oublies.</T>
          <T as="li">**Fais les quiz**, d’abord par chapitre, puis mélangés.</T>
          <T as="li">**Fais les exercices** : lis d’abord l’exercice résolu, puis essaie seul avant d’ouvrir la correction.</T>
          <T as="li">**Termine par une évaluation corrigée**, dans les conditions d’un vrai contrôle.</T>
        </ol>
        <p className="small muted">Le bouton « Lire la page » (en haut) lit le texte à voix haute. Les réglages de la voix sont dans l’engrenage.</p>
      </div>
      <div className="card">
        <h2>Ce que tu dois savoir faire</h2>
        <Box kind="retenir" label="Connaître">
          <T>Décrire comment l’organisme est sans cesse exposé aux micro-organismes, les barrières naturelles et le mécanisme de la réaction inflammatoire ; expliquer le rôle de la fièvre ; connaître le vocabulaire (système lymphatique, leucocytes, soi, non-soi, antigène, phagocytose, anticorps, mémoire immunitaire, sérum…) ; décrire le principe de la vaccination et de la sérothérapie.</T>
        </Box>
        <Box kind="info" label="Appliquer">
          <T>Comparer antalgique, anti-inflammatoire et antibiotique ; comparer les analyses de sang d’une personne saine et d’une personne malade ; identifier les modes de transmission de maladies courantes ; expliquer le rejet d’une greffe ; exploiter le graphique d’une sérovaccination ; légender et réaliser des schémas.</T>
        </Box>
        <Box kind="attention" label="Transférer">
          <T>Expliquer comment l’organisme se protège après une agression (bactérie du tétanos, virus de la grippe…) ; expliquer les risques de l’abus d’antibiotiques pour l’individu, la collectivité et l’environnement ; choisir entre vaccin, sérum ou sérovaccination dans une situation concrète.</T>
        </Box>
      </div>
    </div>

    <div className="card">
      <h2>Aperçu : les lignes de défense de l’organisme</h2>
      <Diagram id="defense" />
    </div>
  </>;
}
