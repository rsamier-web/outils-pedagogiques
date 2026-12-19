# Biologie S5 · Fonctions et organisation du système nerveux (chapitre 3)

Sources de l’application `enseignement-belge-S5/biologie_systeme_nerveux.html` (React, un seul fichier HTML autonome, utilisable hors ligne sauf les photographies).
Architecture reprise de l’application `biologie_uaa5_immunite.html` (même moteur de lecture à voix haute, mêmes cartes mémoire, même thème KDE Breeze).

## Reconstruire

```bash
npm install
node build.mjs            # écrit ../../biologie_systeme_nerveux.html
```

## Contenu

- `src/content/cours.js` : 7 parties, 27 leçons en 57 pages courtes (texte + schéma, « À retenir », question de vérification)
- `src/content/glossaire.js` : 164 termes (définition simple + exemple), en 7 thèmes
- `src/content/flashcards.js` : cartes mémoire (vocabulaire dans les deux sens, 89 notions par partie, 14 schémas à légender)
- `src/content/quiz.js` (146 questions en 13 thèmes), `exercices.js` (10 familles, 56 exercices + 10 exercices résolus), `evaluations.js` (7 évaluations corrigées avec barème)
- `src/content/ressources.js` : ressources libres et gratuites (liens vérifiés)
- `src/diagrams/` : 42 schémas interactifs (pas-à-pas, curseurs, simulations, légendes à masquer, jeu « Où est… ? »)
  - p1 : trois fonctions (Elsa), schéma-bilan de l’organisation, encéphale, SNC/SNP dans le corps, 12 nerfs crâniens
  - p2 : stimulus → récepteur, peau, test du compas (densité), fuseau neuromusculaire, plaque motrice
  - p3 : neurone (message animé), formes de neurones, nerf (et câble électrique), synapse
  - p4 : fibre myélinisée, enroulement de la cellule de Schwann, Schwann/oligodendrocytes/amyélinisées, moelle épinière, sclérose en plaques, rôles des cellules gliales, plasticité
  - p5 : crâne et colonne vertébrale, trajet du LCR, choc avec ou sans LCR, méninges
  - p6 : homéostasie, boucle de régulation de la température (coup de chaleur), sympathique/parasympathique, simulateur du contrôle nerveux du cœur, arc réflexe
  - p7 : œil, rétine (cônes, bâtonnets), expérience de Mariotte, goût, odorat, oreille, trajet du son, équilibre, son (fréquence, intensité), décibels et durée d’exposition, destruction des cellules ciliées

## Illustrations et sources

- Œil, oreille, peau, encéphale, cellules de la rétine : **Servier Medical Art** (https://smart.servier.com), licence CC BY, récupérés via le dépôt libre Bioicons
  (https://github.com/duerrsimon/bioicons), convertis en WebP. Neurone en T : Marnie Maddock (CC BY 4.0) ; neurone pyramidal : Fabian Mikulasch (CC0).
- Photographies : Wikimedia Commons (auteurs et licences affichés sous chaque photo, liste dans `src/art.js`) ; elles sont chargées depuis Internet et remplacées par un texte hors connexion.
- Autres schémas : dessinés pour l’application d’après les documents du manuel.
- Contenu scientifique : manuel Biologie 5 (De Boeck, 2 périodes, sciences générales), chapitre 3, p. 60 à 84 et page 84 « L’ouïe des jeunes de plus en plus menacée ».
  Compléments : Ligue nationale belge de la sclérose en plaques (près de 13 000 patients en Belgique, 2025) ; OMS, initiative « Écouter sans risque » ;
  Bruxelles Environnement et arrêté du Gouvernement wallon du 13 décembre 2018 sur le son amplifié (85, 95 et 100 dB(A)).

## Principes pédagogiques

Théorie de la charge cognitive et apprentissage multimédia (Mayer) : segmentation en pages courtes, contiguïté texte-schéma,
signalement (termes cliquables, surlignage), cohérence (pas d’éléments décoratifs), modalité (lecture à voix haute),
pré-entraînement (glossaire), exemples résolus puis exercices de complexité croissante, rappel actif (questions, quiz),
répétition espacée (cartes mémoire inspirées d’Anki), pratique entrelacée (quiz mélangé).
