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
      <h1>Biologie S5 · Fonctions et organisation du système nerveux</h1>
      <T>Cette application t’aide à **comprendre**, **mémoriser** et **utiliser** les notions du chapitre 3 du cours de biologie (5e secondaire, sciences générales, manuel p. 60 à 84) : les fonctions du système nerveux, son organisation, les neurones et les nerfs, la gaine de myéline, les cellules gliales, les protections du système nerveux central, l’homéostasie, le système nerveux autonome et les organes des sens, dont l’ouïe.</T>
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

    <div className="toc">{COURS.map(c => { const n = c.lecons.filter(l => seen[l.id]).length; return <button key={c.id} onClick={() => go("cours", c.lecons[0].id)}><b>Partie {c.n} · {c.titre}</b><span>{c.sous}</span><span>{n}/{c.lecons.length} leçons lues</span></button>; })}</div>

    <div className="grid2">
      <div className="card">
        <h2>Comment bien apprendre avec cette application</h2>
        <ol className="clean">
          <T as="li">**Lis une leçon courte** : le texte et le schéma sont côte à côte. Manipule le schéma (étapes, curseurs, boutons) et clique sur les mots soulignés pour voir leur définition.</T>
          <T as="li">**Réponds à la question de fin de leçon** sans relire : c’est en allant chercher dans ta mémoire que tu retiens le mieux.</T>
          <T as="li">**Légende les schémas de mémoire** avec « Je m’entraîne », puis joue à « Où est… ? ».</T>
          <T as="li">**Fais tes cartes mémoire chaque jour** (10 minutes suffisent) : l’application te repropose chaque carte juste avant que tu l’oublies.</T>
          <T as="li">**Fais les quiz**, d’abord par partie, puis mélangés.</T>
          <T as="li">**Fais les exercices** : lis d’abord l’exercice résolu, puis essaie seul avant d’ouvrir la correction.</T>
          <T as="li">**Termine par une évaluation corrigée**, dans les conditions d’un vrai contrôle.</T>
        </ol>
        <p className="small muted">Le bouton « Lire la page » (en haut) lit le texte à voix haute. Les réglages de la voix sont dans l’engrenage.</p>
      </div>
      <div className="card">
        <h2>Ce que tu dois savoir faire</h2>
        <Box kind="retenir" label="Connaître">
          <T>Citer les trois fonctions du système nerveux ; décrire son organisation anatomique (SNC, SNP) et fonctionnelle (voies sensorielles, motrices somatique et autonome) ; décrire un neurone, un nerf, la gaine de myéline et les cellules gliales ; citer les protections du SNC ; définir l’homéostasie ; légender les schémas (neurone, nerf, méninges, œil, oreille…).</T>
        </Box>
        <Box kind="info" label="Appliquer">
          <T>Exploiter des micrographies (myéline, nerf, neurones) ; classer des récepteurs, des effecteurs et des voies nerveuses ; construire une boucle de régulation ; analyser les expériences sur le contrôle nerveux du cœur ; calculer une durée d’exposition au bruit avec la règle des 3 dB.</T>
        </Box>
        <Box kind="attention" label="Transférer">
          <T>Expliquer une situation de la vie courante (réflexe, stress, coup de chaleur, accident, concert) ; justifier les comportements qui protègent le système nerveux (casque, ceinture, bouchons d’oreilles) ; expliquer les conséquences d’une maladie (sclérose en plaques, méningite, surdité).</T>
        </Box>
      </div>
    </div>

    <div className="card">
      <h2>Aperçu : l’organisation du système nerveux</h2>
      <Diagram id="organisation" />
    </div>
  </>;
}
