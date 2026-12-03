// Service worker de « Symbole commun · Halloween et Noël » : l'application fonctionne hors ligne
// après la première visite. Fichier généré par source/build.mjs (ne pas modifier à la main).
const VERSION = 'sc-halloween-mx7w6ptd';
const FICHIERS = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png',
  './logo-halloween.png', './logo-noel.png',
  './img/ange.webp',
  './img/araignee.webp',
  './img/aubergine.webp',
  './img/balai.webp',
  './img/bonbons.webp',
  './img/bouche.webp',
  './img/bougie.webp',
  './img/cachette.webp',
  './img/cage.webp',
  './img/cauchemar.webp',
  './img/champignon.webp',
  './img/chapeau.webp',
  './img/chat.webp',
  './img/chateau.webp',
  './img/chaudron.webp',
  './img/chauve-souris.webp',
  './img/chemin.webp',
  './img/cheminee.webp',
  './img/chocolat.webp',
  './img/chouette.webp',
  './img/chuchoter.webp',
  './img/citrouille.webp',
  './img/cloche.webp',
  './img/corbeau.webp',
  './img/courgette.webp',
  './img/crane.webp',
  './img/crochet.webp',
  './img/danger.webp',
  './img/epouvantail.webp',
  './img/fantome.webp',
  './img/geant.webp',
  './img/hache.webp',
  './img/jupe.webp',
  './img/loup-garou.webp',
  './img/lune.webp',
  './img/magicien.webp',
  './img/maquillage.webp',
  './img/masque.webp',
  './img/melanger.webp',
  './img/momie.webp',
  './img/monstre.webp',
  './img/mouche.webp',
  './img/moustache.webp',
  './img/noel/ange.webp',
  './img/noel/bijou.webp',
  './img/noel/bonhomme-de-neige.webp',
  './img/noel/bougie.webp',
  './img/noel/boule.webp',
  './img/noel/bucheron.webp',
  './img/noel/cacher.webp',
  './img/noel/cadeau.webp',
  './img/noel/chameau.webp',
  './img/noel/chandelier.webp',
  './img/noel/chanter.webp',
  './img/noel/chapeau-de-fete.webp',
  './img/noel/chaussette.webp',
  './img/noel/chausson.webp',
  './img/noel/chef-cuisinier.webp',
  './img/noel/cheminee.webp',
  './img/noel/cheval-a-bascule.webp',
  './img/noel/chocolats.webp',
  './img/noel/cloche.webp',
  './img/noel/couronne.webp',
  './img/noel/dechirer.webp',
  './img/noel/dinde.webp',
  './img/noel/echarpe.webp',
  './img/noel/echecs.webp',
  './img/noel/etoile.webp',
  './img/noel/feu-de-joie.webp',
  './img/noel/fourchette.webp',
  './img/noel/fromage.webp',
  './img/noel/gilet.webp',
  './img/noel/gui.webp',
  './img/noel/guirlande.webp',
  './img/noel/houx.webp',
  './img/noel/jambon.webp',
  './img/noel/jeu-video.webp',
  './img/noel/jongleur.webp',
  './img/noel/jumelles.webp',
  './img/noel/luge.webp',
  './img/noel/lutin.webp',
  './img/noel/manege.webp',
  './img/noel/manger.webp',
  './img/noel/mouchoir.webp',
  './img/noel/neige.webp',
  './img/noel/orange.webp',
  './img/noel/ours-polaire.webp',
  './img/noel/patins.webp',
  './img/noel/peluche.webp',
  './img/noel/pere-noel.webp',
  './img/noel/pingouin.webp',
  './img/noel/poupee.webp',
  './img/noel/pyjama.webp',
  './img/noel/renne.webp',
  './img/noel/rouge.webp',
  './img/noel/sac-de-jouets.webp',
  './img/noel/sapin.webp',
  './img/noel/toupie.webp',
  './img/noel/train.webp',
  './img/noel/traineau.webp',
  './img/nuage.webp',
  './img/orage.webp',
  './img/orange.webp',
  './img/page.webp',
  './img/pyjama.webp',
  './img/rat.webp',
  './img/rouge.webp',
  './img/rugir.webp',
  './img/sorciere.webp',
  './img/squelette.webp',
  './img/toile.webp',
  './img/tombe.webp',
  './img/vampire.webp',
  './img/visage.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((k) => k.startsWith('sc-halloween-') && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Page : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      const copie = res.clone(); caches.open(VERSION).then((c) => c.put('./index.html', copie)); return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Images et icônes : cache d'abord.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    const copie = res.clone(); caches.open(VERSION).then((c) => c.put(req, copie)); return res;
  })));
});
