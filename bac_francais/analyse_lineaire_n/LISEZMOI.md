# Analyses linéaires (série 2) : application réutilisable

Adresse : https://rsamier-web.github.io/outils-pedagogiques/bac_francais/analyse_lineaire_n/

Copie de `analyse_lineaire/` (même moteur, même interface), avec six autres textes : Rimbaud (« Le Mal », « Vénus Anadyomène », « Le Forgeron »), Corbière (« Le Crapaud »), Molière (*Dom Juan*, II, 2) et Musset (*On ne badine pas avec l’amour*, I, 2). Progression séparée (`prefixeStockage: "al-bac-n"`).

Règle d’écriture de cette série : phrases courtes et explicites, sans sous-entendu ni expression imagée dans le commentaire. Pour chaque procédé : citer, nommer, définir, puis « Cela montre que… ».

Une application pour préparer l’explication linéaire de l’oral du bac de français (voie générale).
Le texte et les outils sont affichés côte à côte, dans deux volets redimensionnables.
Pour redimensionner, on glisse la barre centrale, on utilise les flèches du clavier ou on double-clique pour revenir à la taille d’origine.

- **Analyse** : en mode « Pas à pas » (introduction, lecture, chaque mouvement, conclusion, entretien, arts), ou en mode « Texte à dire » (toute l’explication d’un seul tenant). Les citations s’allument dans le texte, et les mots soulignés en pointillés ouvrent leur définition.
- **Procédés** : le tableau récapitulatif. Un clic sur une ligne surligne les vers.
- **Glossaire** : recherche et filtres par catégorie.
- **Quiz** : 20 QCM, une question à la fois, avec la correction justifiée.
- **Exercices** : des familles rangées par critère de l’oral. Chaque famille commence par un exemple résolu, présenté étape par étape, puis propose trois niveaux : repérer, appliquer, produire. Chaque exercice a une correction détaillée.
- **L’épreuve** : le barème, les attentes et une liste à cocher avant de passer.
- **Exporter** : un texte ou tous les textes, avec les parties choisies (texte numéroté, analyse, entretien, procédés, glossaire, quiz, corrigé), au format Word (.doc, modifiable dans Word, LibreOffice ou Google Docs), en PDF (fenêtre d’impression du navigateur) ou en texte brut (.txt).

Conception : théorie de la charge cognitive et principes de l’apprentissage multimédia.
- Une étape à la fois (segmentation).
- Le texte toujours visible à côté de l’analyse (contiguïté).
- Le surlignage montre où chercher (signalement).
- Un exemple résolu avant les exercices, puis des exercices dont la difficulté augmente.
- Aucune image décorative.

Affichage : thème clair, sombre ou auto. Trois polices au choix : Noto, Atkinson Hyperlegible ou Lexend. Taille du texte de 13 à 24 px, et espacement élargi possible.

## Organisation des fichiers

```
analyse_lineaire_n/
  index.html          page d’entrée (ne pas modifier)
  app.js, app.css     moteur commun (aucun contenu propre à un texte)
  config.js           titre, lien de retour, barème de l’épreuve
  textes/catalogue.js liste des textes par parcours
  textes/01_….js      les données d’un texte (texte, analyse, glossaire, quiz, exercices)
  textes/_modele.js   modèle vide à copier
  fiches/01_….md      fiche Markdown générée à partir des données
  outils/generer_fiche.mjs
```

## Textes en prose

Pour un texte en prose, mettre `forme: "prose"` et une entrée par ligne. L’application parle alors de « lignes » (l.) au lieu de « vers » (v.). Les numéros sont ceux de l’application : pour l’oral, vérifier qu’ils correspondent au texte distribué par le professeur, ou couper les lignes comme sur la photocopie.

## Ajouter un texte

1. Copier `textes/_modele.js`, par exemple sous le nom `textes/02_les_effares.js`, puis le remplir. `01_dormeur_du_val.js` sert d’exemple complet.
2. Dans `textes/catalogue.js`, indiquer le nom du fichier dans `fichier` (la valeur `null` affiche « à venir »).
3. Générer la fiche Markdown depuis ce dossier :
   `node outils/generer_fiche.mjs textes/02_les_effares.js fiches/02_les_effares.md`
   Ajouter ensuite `fiche: "fiches/02_les_effares.md"` dans le catalogue.
4. Augmenter `version` dans `config.js` pour que les navigateurs rechargent les données.

## Faire une application pour un autre élève ou d’autres œuvres

Copier tout le dossier `analyse_lineaire/` sous un autre nom, puis :
- changer `titre` et surtout `prefixeStockage` dans `config.js`, sinon les deux copies partagent la même progression dans le navigateur ;
- vider et remplir `textes/catalogue.js` et le dossier `textes/`.

La progression (quiz, exercices, brouillons, cases cochées) est gardée dans le navigateur de l’élève.
