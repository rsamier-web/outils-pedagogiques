# Chimie S5 · UAA7, chapitre 3 « Équilibre chimique, approche quantitative »

Sources de l’application `enseignement-belge-S5/chimie/uaa7_equilibre_quantitatif.html`
(React, un seul fichier HTML autonome, utilisable hors ligne sauf les photographies).
Même moteur que les chapitres 1 (`../chimie_equilibre_dynamique`) et 2 (`../chimie_spontaneite`).

## Reconstruire

```bash
npm install
node build.mjs            # écrit ../../chimie/uaa7_equilibre_quantitatif.html
```

## Contenu

- `src/content/cours.js` : 6 parties, 16 leçons en 36 pages courtes (texte + schéma, « À retenir », question de vérification)
  1. Chercher une relation entre les concentrations (notations C(X) et [X], deux systèmes à l’équilibre)
  2. La loi de Guldberg et Waage (expression de Kc, solides et solvant, facteurs, signification)
  3. Complète ou incomplète ? La table des constantes et la limite 10³
  4. Calculer avec Kc (tableau d’avancement, calcul de Kc, calcul des concentrations, second degré, masses et solides)
  5. La constante Kp (facultatif, comme dans le manuel)
  6. L’acidification des océans ; dix idées fausses
- `src/content/glossaire.js` : 94 termes (définition simple + exemple)
- `src/content/flashcards.js` : cartes mémoire (vocabulaire dans les deux sens, notions, schémas à légender), répétition espacée (`src/srs.js`)
- `src/content/quiz.js` : 99 questions en 12 thèmes, avec explication
- `src/content/exercices.js` : 9 familles, 52 exercices + 9 exercices résolus pas à pas ; toutes les activités du manuel (A1-A5, B1-B9, C1-C6, D1-D5) sont corrigées
- `src/content/evaluations.js` : 7 évaluations corrigées avec barème
- `src/pages/Labo.jsx` : mesure virtuelle de Kc par colorimétrie ; atelier de calcul (problèmes tirés au hasard, correction détaillée)
- `src/diagrams/` : recherche de la relation, constructeur d’expressions, Kc et température, degré d’avancement, axe des constantes,
  méthodes pas à pas, second degré, pressions partielles, équilibre air-océan, ampoule à décanter, schémas à légender

## Écriture des contenus

`{Fe^3+(aq)}` formule · `{Kc}` `{Kp}` `{C_X}` `{n_éq}` `{p_NO2}` symboles · `<<a // b>>` fraction · `[[terme]]` lien vers le glossaire.
Les réponses numériques acceptent `0,0061`, `6,1·10^-3`, `6,1.10-3` ou `6,1e-3`.

## Remarques sur le manuel (à vérifier avec le professeur)

- Pages 156-157 (tableau II) absentes du document fourni : les valeurs du second système ont été recalculées avec Kc = 5,0 (p. 158).
- B8 (antimoine) : le manuel donne Kc = 1 ; les données conduisent à 0,43.
- C6 (diiode) : le manuel donne 0,101 mg pour a) et b) ; le calcul donne 0,098 mg pour a) et 0,049 mg pour b).
- Règle « l’eau solvant n’apparaît pas dans Kc » : ajoutée (le manuel ne l’énonce que pour les solides).
- Données sur le CO₂ mises à jour (environ 425 ppm en 2025 ; environ un quart des émissions absorbé par l’océan).

## Illustrations et sources

- Schémas, graphiques et simulations : dessinés pour l’application d’après les documents du manuel.
- Photographies : Wikimedia Commons, licences vérifiées en décembre 2026 (voir `src/art.js`).
- Formats d’évaluation : programme FESeC 2014 (UAA « Les équilibres chimiques »), remédiation ULiège, correctif HELMo 2025-2026.
  Les énoncés des évaluations sont originaux.

## Principes pédagogiques

Charge cognitive et apprentissage multimédia (Mayer) : pages courtes, texte et schéma côte à côte, signalement, pas de décor inutile,
lecture à voix haute, pré-entraînement (prérequis, glossaire), découverte guidée, exemples résolus puis estompage,
rappel actif, répétition espacée, pratique entrelacée, travail explicite des idées fausses.
