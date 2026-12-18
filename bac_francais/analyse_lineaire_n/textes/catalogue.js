/* Liste des textes, par parcours.
   fichier : nom du fichier de données dans ce dossier (null = texte pas encore prêt, affiché « à venir »).
   fiche   : lien vers la fiche Markdown (facultatif). */
window.AL_CATALOGUE = {
  parcours: [
    {
      id: "emancipations",
      titre: "Émancipations créatrices",
      oeuvre: "Rimbaud, Cahier de Douai",
      textes: [
        { id: "le-mal", numero: 1, titre: "Le Mal", auteur: "Rimbaud", fichier: "01_le_mal.js", fiche: "fiches/01_le_mal.md" },
        { id: "venus-anadyomene", numero: 2, titre: "Vénus Anadyomène", auteur: "Rimbaud", fichier: "02_venus_anadyomene.js", fiche: "fiches/02_venus_anadyomene.md" },
        { id: "le-forgeron", numero: 3, titre: "Le Forgeron (extrait)", auteur: "Rimbaud", fichier: "03_le_forgeron.js", fiche: "fiches/03_le_forgeron.md" },
        { id: "le-crapaud", numero: 4, titre: "Le Crapaud", auteur: "Corbière", fichier: "04_le_crapaud.js", fiche: "fiches/04_le_crapaud.md" }
      ]
    },
    {
      id: "jeux-coeur-parole",
      titre: "Les jeux du cœur et de la parole",
      oeuvre: "Musset, On ne badine pas avec l’amour",
      textes: [
        { id: "dom-juan-charlotte", numero: 5, titre: "Dom Juan, acte II, scène 2", auteur: "Molière", fichier: "05_dom_juan.js", fiche: "fiches/05_dom_juan.md" },
        { id: "badine-retrouvailles", numero: 6, titre: "On ne badine pas avec l’amour, acte I, scène 2", auteur: "Musset", fichier: "06_badine_retrouvailles.js", fiche: "fiches/06_badine_retrouvailles.md" }
      ]
    }
  ]
};
