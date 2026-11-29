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
        { id: "dormeur-du-val", numero: 1, titre: "Le Dormeur du val", auteur: "Rimbaud", fichier: "01_dormeur_du_val.js", fiche: "fiches/01_dormeur_du_val.md" },
        { id: "les-effares", numero: 2, titre: "Les Effarés", auteur: "Rimbaud", fichier: "02_les_effares.js", fiche: "fiches/02_les_effares.md" },
        { id: "roman", numero: 3, titre: "Roman", auteur: "Rimbaud", fichier: "03_roman.js", fiche: "fiches/03_roman.md" },
        { id: "hareng-saur", numero: 4, titre: "Le Hareng saur", auteur: "Charles Cros", fichier: "04_hareng_saur.js", fiche: "fiches/04_hareng_saur.md" }
      ]
    },
    {
      id: "gout-science",
      titre: "Le goût de la science",
      oeuvre: "Fontenelle, Entretiens sur la pluralité des mondes",
      textes: [
        { id: "fontenelle-preface", numero: 5, titre: "Préface (début)", auteur: "Fontenelle", fichier: "05_fontenelle_preface.js", fiche: "fiches/05_fontenelle_preface.md" },
        { id: "fontenelle-premier-soir", numero: 6, titre: "Premier soir (début)", auteur: "Fontenelle", fichier: "06_fontenelle_premier_soir.js", fiche: "fiches/06_fontenelle_premier_soir.md" },
        { id: "fontenelle-second-soir", numero: 7, titre: "Second soir (début)", auteur: "Fontenelle", fichier: "07_fontenelle_second_soir.js", fiche: "fiches/07_fontenelle_second_soir.md" },
        { id: "fontenelle-sixieme-soir", numero: 8, titre: "Sixième soir (fin)", auteur: "Fontenelle", fichier: "08_fontenelle_sixieme_soir.js", fiche: "fiches/08_fontenelle_sixieme_soir.md" }
      ]
    }
  ]
};
