# Vocabulaire encyclopédique : application installable

Adresse : https://rsamier-web.github.io/outils-pedagogiques/vocabulaire-encyclopedique/

Comprendre et mémoriser 300 mots essentiels des disciplines (fin du primaire à la 3e),
rangés en 3 niveaux de 100 mots : niveau 1 (très fréquents, CM-6e), niveau 2 (fréquents, 6e-5e),
niveau 3 (moins fréquents ou plus abstraits, 5e-3e).
Matières : histoire 60, géographie 40, EMC 20, français 55, mathématiques 45, SVT 45,
physique-chimie 25, technologie 10.

Même fonctionnement que l'application *Expressions imagées*.

## Trois activités, par niveau
1. **Découvrir** : quelques mots tirés au hasard (4 par défaut), avec la matière, la classe,
   la définition et un exemple, puis un petit quiz sur ces mots (d'abord mot → définition, puis définition → mot).
2. **Quiz** : questions à 4 choix. Mot → définition (un des choix est le « piège » : une définition
   plausible mais fausse, souvent celle d'un mot voisin) ou définition → mot (avec l'exemple à trous).
   Les mauvaises réponses sont prises dans le même niveau, de préférence dans la même matière.
   Retour immédiat : la bonne réponse est affichée.
3. **Flashcards** : rappel libre, dans un sens, dans l'autre ou dans les deux.
   Dans le sens « définition → mot », l'exemple est à trous pour ne pas donner la réponse.
   Auto-évaluation en 3 boutons : À revoir (10 min), Difficile, Je savais.

## Révisions espacées (type Anki)
Chaque mot a deux cartes (mot → définition, définition → mot). Les réponses au quiz et
aux flashcards fixent la date de la prochaine révision. Un quiz réussi fait moins avancer la carte
qu'un rappel réussi en flashcard. Un mot jamais vu et trouvé au quiz est considéré comme connu ;
manqué, il est proposé en priorité dans la découverte.
Un mot est « bien retenu » quand ses deux cartes reviennent dans 3 semaines ou plus.

## Synthèse vocale
Lire la page (phrase par phrase, phrase surlignée), Pause/Reprendre, Arrêter ; toucher un mot
(ou une phrase) le lit ; bouton d'écoute pour chaque réponse du quiz. Réglages : voix (meilleures
voix françaises en premier), vitesse (0,5 à 1,5 ; 0,9 par défaut), hauteur, volume, lecture
automatique, passage automatique au mot suivant.

## Un profil par appareil
La progression est enregistrée sur l'appareil. Réglages › Mes cartes : exporter le fichier de
cartes (.json) puis l'importer sur un autre appareil.

## Installation dans Chrome ou Edge
- Ordinateur : Réglages › Installer, ou icône « Installer » à droite de la barre d'adresse.
- Android : menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- iPhone (Safari) : Partager → « Sur l'écran d'accueil ».

## Mise à jour
Le code est dans `source/` (React, construit avec esbuild : `bash source/build.sh` produit `dist/index.html`).
La liste de travail est `source/data/vocabulaire-essentiel-300.md`. Après l'avoir modifiée,
lancer `python3 source/build_data.py source/data/vocabulaire-essentiel-300.md source/data/vocabulaire.json`
(e : mot, k : classe, n : niveau, t : matière, g : forme n/a/v, d : définition, x : exemple complet,
c : exemple à trous, l : piège). Si un mot apparaît au pluriel ou avec une majuscule dans l'exemple,
l'ajouter au tableau F en haut de `build_data.py`.
Les mots à ne jamais proposer ensemble (le losange est un parallélogramme, la Shoah est un génocide…)
sont dans la liste GROUPS de `source/src/learn.js`.
Après avoir remplacé index.html, changer la valeur VERSION en haut de sw-vocabulaire-encyclopedique.js
(par exemple vocabulaire-encyclopedique-v2) pour que les appareils installés reçoivent la nouvelle version.
