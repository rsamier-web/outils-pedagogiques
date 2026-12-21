# Chimie S5 · UAA7, chapitre 1 « Réactions complètes et incomplètes. Équilibre chimique dynamique »

Sources de l’application `enseignement-belge-S5/chimie/uaa7_equilibre_chimique_dynamique.html`
(React, un seul fichier HTML autonome, utilisable hors ligne sauf les photographies).

## Reconstruire

```bash
npm install
node build.mjs            # écrit ../../chimie/uaa7_equilibre_chimique_dynamique.html
```

## Contenu

- `src/content/cours.js` : 5 parties, 17 leçons en 32 pages courtes (texte + schéma, « À retenir », question de vérification)
- `src/content/glossaire.js` : 96 termes (définition simple + exemple)
- `src/content/flashcards.js` : cartes mémoire (vocabulaire dans les deux sens, notions par partie, schémas à légender), répétition espacée inspirée d’Anki (`src/srs.js`)
- `src/content/quiz.js` : 102 questions en 10 thèmes, avec explication
- `src/content/exercices.js` : 9 familles, 49 exercices de complexité croissante (restituer, appliquer, transférer) + 9 exercices résolus pas à pas ;
  tableaux d’évolution à compléter avec vérification automatique, graphiques à analyser, tris, mises en ordre, légendes, calculs, textes avec auto-évaluation par critères
- `src/content/evaluations.js` : 7 évaluations corrigées avec barème (3 interrogations, une évaluation-bilan, une formative, une évaluation de laboratoire pour le processus C, un examen blanc)
- `src/pages/Labo.jsx` : labo virtuel « Réversible ou irréversible ? » (Mg + HCl, craie + HCl, Fe³⁺ + SCN⁻, réaction mystère tirée au hasard) avec rapport à compléter
- `src/diagrams/` : schémas et simulations interactifs (expériences 1 et 2 pas à pas, modèle particulaire avant/après, graphiques avec curseur, méthode du tableau, calculateur stœchiométrique, dissolution du dichromate, cristal, système isolé, dissolution/cristallisation au niveau microscopique, double flèche, simulation particulaire Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺, canot, berlins, NO₂/N₂O₄ et température)
- `src/tts.js` : lecture à voix haute (Web Speech API), phrase par phrase avec surlignage, lecture d’un mot ou d’une phrase au clic, formules chimiques prononcées (« F E trois plus »)

## Illustrations et sources

- Schémas, graphiques et simulations : dessinés pour l’application d’après les documents du manuel (UAA7 « Les équilibres chimiques », chapitre 1).
- Photographies (Wikimedia Commons, chargées depuis Internet) : NO₂ à différentes températures (Eframgoldberg, CC BY-SA 3.0) ;
  tubes NO₂/N₂O₄ à 5, 20 et 85 °C (Gedep, CC BY-SA 4.0) ; cristal de dichromate de potassium (A13ean, CC BY-SA 3.0) ;
  solutions colorées (Ben Mills, domaine public) ; zinc dans l’acide chlorhydrique (Chemicalinterest, domaine public).
- Conceptions erronées des élèves (partie 5, quiz « Pièges ») : N. Hanssen, *Les équilibres chimiques dans l’enseignement secondaire
  francophone belge* (mémoire, ULiège, 2024) ; OpenStax Chimie, chapitre 13 (traduction LibreTexts, CC BY 4.0).
- Ressources libres proposées dans l’application : simulations PhET (CC BY 4.0), OpenStax/LibreTexts, CultureSciences-Chimie,
  démonstrations de Harvard et de la Royal Society of Chemistry.

## Principes pédagogiques

Théorie de la charge cognitive et apprentissage multimédia (Mayer) : segmentation en pages courtes, contiguïté texte-schéma,
signalement (termes cliquables, surlignage), cohérence (pas d’éléments décoratifs), modalité (lecture à voix haute),
pré-entraînement (glossaire), exemples résolus puis exercices de complexité croissante (estompage), rappel actif (questions, quiz),
répétition espacée (cartes mémoire inspirées d’Anki), pratique entrelacée (quiz mélangé), travail explicite des conceptions erronées.
