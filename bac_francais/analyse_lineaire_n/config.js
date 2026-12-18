/* Réglages généraux de l'application.
   Pour réutiliser l'application (autre élève, autres textes) : copier le dossier,
   changer ces réglages, puis le catalogue (textes/catalogue.js). */
window.AL_CONFIG = {
  titre: "Analyses linéaires",
  version: "1",                       // à changer après une mise à jour des textes (vide le cache)
  prefixeStockage: "al-bac-n",          // différent pour chaque copie, sinon la progression est partagée
  retour: { href: "../index.html", label: "Bac de français" },

  // Onglet « L’épreuve » : commun à tous les textes
  epreuve: {
    titre: "L’épreuve orale, voie générale",
    intro: "30 minutes de préparation, puis 20 minutes d’oral, noté sur 20 (coefficient 5). La première partie dure 12 minutes et porte sur un texte de ton récapitulatif. La seconde dure 8 minutes et porte sur l’œuvre que tu as choisie.",
    bareme: [
      { partie: "Lecture", quoi: "Lecture à voix haute, expressive et fluide, du passage choisi par l’examinateur.", duree: "1 à 2 min", points: "2" },
      { partie: "Explication linéaire", quoi: "Introduction (situer, problématique, mouvements), explication qui suit le texte, conclusion.", duree: "8 à 9 min", points: "8" },
      { partie: "Question de grammaire", quoi: "Analyse d’une phrase courte ou d’une partie de phrase du texte.", duree: "1 à 2 min", points: "2" },
      { partie: "Œuvre choisie et entretien", quoi: "Présenter l’œuvre choisie et expliquer ce choix, puis dialoguer avec l’examinateur.", duree: "8 min", points: "8" }
    ],
    criteres: [
      "**Situer** le texte avec précision : auteur, œuvre, contexte, place du passage.",
      "**Suivre l’ordre du texte**, mouvement par mouvement, sans paraphraser.",
      "**Citer** le texte entre guillemets, **nommer** les procédés avec le bon vocabulaire, puis **interpréter** leur effet.",
      "Donner un **fil conducteur** : la problématique n’est pas obligatoire, mais elle aide beaucoup à construire l’explication.",
      "**Enchaîner** avec des connecteurs et des transitions, parler sans lire ses notes, regarder l’examinateur.",
      "**Conclure** en répondant à la question posée, puis ouvrir."
    ],
    checklist: [
      "Je sais situer le texte en trois ou quatre phrases.",
      "Je lis le texte sans erreur, en respectant les pauses et les syllabes.",
      "Je connais ma problématique par cœur.",
      "Je connais le titre et les limites de chaque mouvement.",
      "Pour chaque mouvement, je retiens au moins trois citations avec leur procédé et leur effet.",
      "Je sais dire mes transitions.",
      "Je sais dire ma conclusion et mon ouverture.",
      "J’ai réussi le quiz avec au moins 16/20.",
      "Je me suis entraîné(e) à voix haute, en me chronométrant."
    ],
    source: "D’après la note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026). Les durées de chaque étape sont des conseils, pas des règles officielles."
  }
};
