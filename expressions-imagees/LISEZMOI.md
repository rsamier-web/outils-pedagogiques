# Expressions imagées : application installable

Adresse : https://rsamier-web.github.io/outils-pedagogiques/expressions-imagees/

Comprendre et mémoriser 682 expressions imagées du français (fin du primaire et collège),
rangées en 3 niveaux de fréquence : niveau 1 (206 expressions très fréquentes),
niveau 2 (386 fréquentes), niveau 3 (90 moins fréquentes ou littéraires).

## Trois activités, par niveau
1. **Découvrir** : quelques expressions tirées au hasard (4 par défaut), avec leur sens et un exemple,
   puis un petit quiz sur ces expressions (d'abord expression → sens, puis sens → expression).
2. **Quiz** : questions à 4 choix. Expression → sens (un des choix est le sens au pied de la lettre)
   ou sens → expression (avec l'exemple à trous). Retour immédiat : la bonne réponse est affichée.
3. **Flashcards** : rappel libre, dans un sens, dans l'autre ou dans les deux.
   Dans le sens « sens → expression », l'exemple est à trous pour ne pas donner la réponse.
   Auto-évaluation en 3 boutons : À revoir (10 min), Difficile, Je savais.

## Révisions espacées (type Anki)
Chaque expression a deux cartes (expression → sens, sens → expression). Les réponses au quiz et
aux flashcards fixent la date de la prochaine révision. Un quiz réussi fait moins avancer la carte
qu'un rappel réussi en flashcard. Une expression jamais vue et trouvée au quiz est considérée
comme connue ; manquée, elle est proposée en priorité dans la découverte.
Une expression est « bien retenue » quand ses deux cartes reviennent dans 3 semaines ou plus.

## Synthèse vocale
Lire la page (phrase par phrase, phrase surlignée), Pause/Reprendre, Arrêter ; toucher un mot
(ou une phrase) le lit ; bouton d'écoute pour chaque réponse du quiz. Réglages : voix (meilleures
voix françaises en premier), vitesse (0,5 à 1,5 ; 0,9 par défaut), hauteur, volume, lecture
automatique, passage automatique à l'expression suivante.

## Un profil par appareil
La progression est enregistrée sur l'appareil. Réglages › Mes cartes : exporter le fichier de
cartes (.json) puis l'importer sur un autre appareil.

## Installation dans Chrome ou Edge
- Ordinateur : Réglages › Installer, ou icône « Installer » à droite de la barre d'adresse.
- Android : menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- iPhone (Safari) : Partager → « Sur l'écran d'accueil ».

## Mise à jour
Le code est dans `source/` (React, construit avec esbuild : `bash source/build.sh` produit `dist/index.html`).
Les expressions sont dans `source/data/expressions.json` (e : expression, d : définition, x : exemples,
c : exemple à trous, l : faux sens littéral, n : niveau, t : thème, r : registre).
Après avoir remplacé index.html, changer la valeur VERSION en haut de sw-expressions-imagees.js
(par exemple expressions-imagees-v2) pour que les appareils installés reçoivent la nouvelle version.
