# Biologie S5 · UAA5 « L’organisme humain se protège » (chapitres 1 à 4 et 7)

Sources de l’application `enseignement-belge-S5/biologie_uaa5_immunite.html` (React, un seul fichier HTML autonome, utilisable hors ligne sauf les photographies).

## Reconstruire

```bash
npm install
node build.mjs            # écrit ../../biologie_uaa5_immunite.html
```

## Contenu

- `src/content/cours.js` : 34 leçons en pages courtes (texte + schéma, « À retenir », question de vérification)
- `src/content/glossaire.js` : 181 termes (définition simple + exemple)
- `src/content/flashcards.js` : cartes mémoire (vocabulaire dans les deux sens, notions par chapitre, schémas à légender)
- `src/content/quiz.js` (172 questions), `exercices.js` (12 familles, 68 exercices + 12 exercices résolus), `evaluations.js` (8 évaluations corrigées)
- `src/diagrams/` : 37 schémas interactifs (dont, pour le chapitre 7, mémoire immunitaire, vaccin classique, ARN messager / vecteur viral, simulation d’immunité collective, sérovaccination antitétanique interactive) (pas-à-pas, curseurs, légendes à masquer, jeu « Où est… ? »)

## Illustrations et sources

- Cellules, microbes et souris : **Servier Medical Art** (https://smart.servier.com), licence CC BY 4.0, récupérées via le dépôt libre Bioicons
  (https://github.com/duerrsimon/bioicons, dossier `static/icons/cc-by-3.0/*/Servier`), optimisées avec svgo ;
  les plus lourdes ont été converties en WebP. Levure : Ewa Oz, CC0.
- Photographies : Wikimedia Commons (auteurs et licences affichés sous chaque photo, liste dans `src/art.js`) ;
  elles sont chargées depuis Internet et remplacées par un texte hors connexion.
- Contenu scientifique : cours de M. Haye (UAA5, 5e sciences générales), complété par les fiches de la SSMG (mongeneraliste.be)
  et, pour les formats d’évaluation formative, par le module Essentia 5 (Plantyn).
- Chapitre 7 : graphique de sérovaccination redessiné d’après le cours (p. 41) ; vaccin polio seul obligatoire en Belgique
  (Sécurité sociale, ONE) ; Programme national d’immunisation du Maroc ; essai RECOVERY (The Lancet, 2021) pour le plasma
  de convalescent ; mortalité du tétanos actualisée (GBD 2019 via le Manuel MSD ; OMS 2018 pour le tétanos néonatal).
- Chiffre Covid-19 : plus de 7 millions de décès déclarés à l’OMS ; environ 22,1 millions de décès en excès selon les
  Statistiques sanitaires mondiales 2026 de l’OMS.

## Principes pédagogiques

Théorie de la charge cognitive et apprentissage multimédia (Mayer) : segmentation en pages courtes, contiguïté texte-schéma,
signalement (termes cliquables, surlignage), cohérence (pas d’éléments décoratifs), modalité (lecture à voix haute),
pré-entraînement (glossaire), exemples résolus puis exercices de complexité croissante, rappel actif (questions, quiz),
répétition espacée (cartes mémoire inspirées d’Anki), pratique entrelacée (quiz mélangé).
