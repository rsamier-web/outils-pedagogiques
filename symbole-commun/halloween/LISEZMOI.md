# Symbole commun · Halloween et Noël (sons « ch » et « j »)

Adresses :
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/ (dernier thème choisi)
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/?theme=halloween
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/?theme=noel
  (raccourci : https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/noel/)

Jeu du symbole commun (principe du Dobble) : deux cartes rondes de 8 images, une seule image commune.
Le joueur clique sur l'image commune sur chacune des deux cartes. Deux thèmes au choix sur l'écran d'accueil,
chacun avec 57 pictogrammes ARASAAC : 19 mots avec le son [ʃ] « ch », 19 mots avec le son [ʒ] « j / g »,
19 mots sans ces sons.

- Halloween : images dans `img/`, mots dans `source/src/data-halloween.json`.
- Noël : images dans `img/noel/`, mots dans `source/src/data-noel.json`.
- Application installable (PWA) avec Chrome sur ordinateur et téléphone, fonctionne hors ligne après la première visite
  (les deux thèmes sont mis en cache).
- Génération des cartes : plan projectif d'ordre 7 (57 symboles, 57 cartes, 8 symboles par carte).
- Options : lecture du mot à voix haute, coloration des graphèmes ch / j / g, images inclinées.
  Le thème et les options sont mémorisés sur l'appareil.
- Imagier des 57 mots du thème choisi, bilan de fin de partie (réussites, erreurs, mots trouvés par son).

Modifier le code : `source/src/` puis, dans `source/`, `npm install` et `node build.mjs`
(régénère `index.html` et `sw.js`).

Pictogrammes : Sergio Palao, ARASAAC (https://arasaac.org), Gouvernement d'Aragon, licence CC BY-NC-SA.
