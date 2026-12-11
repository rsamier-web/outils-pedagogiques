# Symbole commun · Halloween, Noël et Harry Potter (sons « ch » et « j »)

Adresses :
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/ (dernier thème choisi)
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/?theme=halloween
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/?theme=noel
  (raccourci : https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/noel/)
- https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/halloween/?theme=harry-potter
  (raccourci : https://rsamier-web.github.io/outils-pedagogiques/symbole-commun/harry-potter/)

Jeu du symbole commun (principe du Dobble) : deux cartes rondes, une seule image commune.
Le joueur clique sur l'image commune sur chacune des deux cartes. Trois thèmes au choix sur l'écran d'accueil :
- Halloween et Noël : 57 pictogrammes ARASAAC, 8 images par carte (19 mots avec le son [ʃ] « ch »,
  19 mots avec le son [ʒ] « j / g », 19 mots sans ces sons) ;
- Harry Potter : 31 icônes, 6 images par carte (plus facile) ; noms habituels de la traduction française
  (Choixpeau, Poudlard, Vif d'or…) ; peu de mots avec « ch » (chaudron, Choixpeau) ou « j » (Hedwige,
  baguette magique, Hermione Granger).

- Halloween : images dans `img/`, mots dans `source/src/data-halloween.json`.
- Noël : images dans `img/noel/`, mots dans `source/src/data-noel.json`.
- Harry Potter : images dans `img/harry-potter/`, mots dans `source/src/data-harry-potter.json`
  (champ facultatif `dit` : prononciation pour la synthèse vocale, par ex. « Mac Gonagall »).
- Application installable (PWA) avec Chrome sur ordinateur et téléphone, fonctionne hors ligne après la première visite
  (les trois thèmes sont mis en cache).
- Génération des cartes : plan projectif d'ordre 7 (57 symboles, 57 cartes, 8 symboles par carte)
  ou d'ordre 5 pour Harry Potter (31 symboles, 31 cartes, 6 symboles par carte).
- Options : lecture du mot à voix haute, coloration des graphèmes ch / j / g, images inclinées.
  Le thème et les options sont mémorisés sur l'appareil.
- Imagier de tous les mots du thème choisi, bilan de fin de partie (réussites, erreurs, mots trouvés par son).

Modifier le code : `source/src/` puis, dans `source/`, `npm install` et `node build.mjs`
(régénère `index.html` et `sw.js`).

Pictogrammes Halloween et Noël : Sergio Palao, ARASAAC (https://arasaac.org), Gouvernement d'Aragon, licence CC BY-NC-SA.

Icônes Harry Potter : The Noun Project (https://thenounproject.com), licence CC BY 3.0, recadrées sans la mention
« Created by » (créditée ici et dans l'application) :
- Locad : chaudron, Hedwige, baguette magique, Dobby, loup-garou, Poudlard, Poudlard Express, Nimbus 2000, Vif d'or,
  potion, boule de cristal, clé ailée, Reliques de la Mort, œuf de dragon, coupe de Poufsouffle, carte du Maraudeur,
  pierre philosophale, épée de Gryffondor, Retourneur de temps, Saule cogneur, cape d'invisibilité, plume,
  croc de basilic ;
- SoyGalem : Choixpeau, Hermione Granger, Harry Potter, Dumbledore, McGonagall, Voldemort, baguette de sureau ;
- Made x Made : lunettes.
