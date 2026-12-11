// Génération des cartes du jeu « Symbole commun » (principe du Dobble).
// Plan projectif fini d'ordre n (n premier) : n² + n + 1 symboles et autant de cartes,
// n + 1 symboles par carte, et deux cartes quelconques partagent exactement un symbole.
// n = 7 : 57 symboles, 57 cartes de 8 symboles (Halloween, Noël).
// n = 5 : 31 symboles, 31 cartes de 6 symboles (Harry Potter).

export function genererCartes(n = 7) {
  const cartes = [];
  // n + 1 cartes qui contiennent toutes le symbole 0
  for (let i = 0; i <= n; i++) {
    const c = [0];
    for (let j = 0; j < n; j++) c.push(1 + i * n + j);
    cartes.push(c);
  }
  // n² cartes : une par couple (i, j)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const c = [i + 1];
      for (let k = 0; k < n; k++) c.push(n + 1 + n * k + ((i * k + j) % n));
      cartes.push(c);
    }
  }
  return cartes;
}

export function symboleCommun(a, b) {
  const s = new Set(a);
  const communs = b.filter((x) => s.has(x));
  return communs.length === 1 ? communs[0] : null;
}

// Vérification (utilisée au démarrage en développement et dans les tests)
export function verifierCartes(cartes) {
  for (let i = 0; i < cartes.length; i++)
    for (let j = i + 1; j < cartes.length; j++)
      if (symboleCommun(cartes[i], cartes[j]) === null) return false;
  return true;
}

export function melanger(tab) {
  const t = tab.slice();
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

// Disposition des images sur une carte : une au centre, les autres en couronne
// (8 images = 1 + 7 pour les thèmes de 57 images ; 6 images = 1 + 5 pour les thèmes de 31 images).
// Les coordonnées sont exprimées en fraction du rayon de la carte.
export function disposer(symboles, rotation) {
  const ordre = melanger(symboles);
  const couronne = ordre.length - 1;
  const grand = couronne <= 5; // moins d'images par carte : images plus grandes
  const decalage = Math.random() * Math.PI * 2;
  return ordre.map((id, k) => {
    let x = 0, y = 0;
    let taille = grand ? 0.52 + Math.random() * 0.06 : 0.42 + Math.random() * 0.06;
    if (k > 0) {
      const a = decalage + ((k - 1) * 2 * Math.PI) / couronne + (Math.random() - 0.5) * 0.12;
      const r = (grand ? 0.62 : 0.6) + (Math.random() - 0.5) * 0.05;
      x = Math.cos(a) * r;
      y = Math.sin(a) * r;
      taille = grand ? 0.48 + Math.random() * 0.08 : 0.36 + Math.random() * 0.08;
    }
    const angle = rotation ? Math.round((Math.random() - 0.5) * 120) : 0;
    return { id, x, y, taille, angle };
  });
}
