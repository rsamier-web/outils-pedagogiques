# Chimie S5 · UAA7, chapitre 2 « Spontanéité des réactions et prévision du caractère complet ou incomplet d’une réaction chimique »

Sources de l’application `enseignement-belge-S5/chimie/uaa7_spontaneite_reactions.html`
(React, un seul fichier HTML autonome, utilisable hors ligne sauf les photographies).
Même moteur que le chapitre 1 (`../chimie_equilibre_dynamique`).

## Reconstruire

```bash
npm install
node build.mjs            # écrit ../../chimie/uaa7_spontaneite_reactions.html
```

## Contenu

- `src/content/cours.js` : 5 parties, 17 leçons en 41 pages courtes (texte + schéma, « À retenir », question de vérification)
  1. Les réactions spontanées (prérequis, les 5 expériences de la mise en situation, définition)
  2. Premier facteur : l’énergie (diagramme d’enthalpie, stabilité)
  3. Second facteur : le désordre (entropie, Δn(g), synthèse de la spontanéité)
  4. Prévoir le caractère complet ou incomplet (compétition des facteurs, quatre cas, méthode, lien avec le chapitre 1)
  5. Pour en savoir plus : synthèse impossible du carbonate de sodium, procédé Solvay, pièges et limites du modèle
- `src/content/reactions.js` : banque de 24 réactions du manuel (états, coefficients, signe de ΔH) ; calcul de Δn(g) et verdict selon le modèle du cours
- `src/content/glossaire.js` : 85 termes (définition simple + exemple)
- `src/content/flashcards.js` : cartes mémoire (vocabulaire dans les deux sens, notions par partie, schémas à légender), répétition espacée inspirée d’Anki (`src/srs.js`)
- `src/content/quiz.js` : 109 questions en 10 thèmes, avec explication
- `src/content/exercices.js` : 8 familles, 40 exercices de complexité croissante + 8 exercices résolus pas à pas ;
  toutes les activités du manuel (A.1 à A.3, B.1, B.2) sont corrigées
- `src/content/evaluations.js` : 7 évaluations corrigées avec barème (3 interrogations, une évaluation de laboratoire, une formative, une évaluation-bilan, un examen blanc)
- `src/pages/Labo.jsx` : labo virtuel (les cinq expériences avec thermomètre et tableau d’observations à compléter ; atelier de prévision avec réactions tirées au hasard)
- `src/diagrams/` : schémas et simulations interactifs (expériences pas à pas, tableau récapitulatif, diagramme d’enthalpie à curseur,
  modèle particulaire des trois états, détente d’un gaz, calcul de Δn(g), arbre de décision, quatre cas, eau en flacon fermé,
  compétition des facteurs, procédé Solvay et son bilan, schémas à légender)
- `src/tts.js` : lecture à voix haute (Web Speech API), phrase par phrase avec surlignage, lecture d’un mot ou d’une phrase au clic,
  formules chimiques et symboles prononcés (« delta H », « delta n g »)

## Illustrations et sources

- Schémas, graphiques et simulations : dessinés pour l’application d’après les documents du manuel (UAA7 « Les équilibres chimiques », chapitre 2, p. 140-150).
- Photographies (Wikimedia Commons, chargées depuis Internet, licences vérifiées en décembre 2026) : voir `src/art.js` et la page « Ressources libres ».
- Ressources libres proposées : simulations PhET (CC BY 4.0), OpenStax/LibreTexts en français (CC BY 4.0), fiches de démonstration de la RSC et de l’université du Wisconsin.

## Remarques sur le modèle du cours

- Le modèle (signe de ΔH et de Δn(g)) est simplifié : il ne tient pas compte de la température et suppose un récipient fermé pour les prévisions « incomplète ».
  Pour quelques réactions de la banque (rouille, carbonate de cuivre, oxydation du sodium, bicarbonate en berlin ouvert), l’application ne demande que la spontanéité.
- Le manuel écrit Δn(g) = +1 pour l’expérience 5 à la page 146 ; le calcul correct (p. 144) donne +2 : l’application le signale.

## Principes pédagogiques

Théorie de la charge cognitive et apprentissage multimédia (Mayer) : segmentation en pages courtes, contiguïté texte-schéma,
signalement (termes cliquables, surlignage, couleurs constantes : rouge = énergie, violet = désordre), cohérence (pas d’éléments décoratifs),
modalité (lecture à voix haute), pré-entraînement (prérequis et glossaire), exemples résolus puis exercices de complexité croissante,
rappel actif (questions, quiz), répétition espacée (cartes mémoire), pratique entrelacée (quiz mélangé, atelier de prévision), travail explicite des idées fausses.
