// Cambia questo numero ogni volta che aggiorni un file del gioco.
const VERSIONE = 'belmora-1';
const FILE = [
  './', './index.html', './manifest.webmanifest', './lib/three.min.js',
  './fonts/limelight-latin-400-normal.woff2',
  './fonts/alegreya-sans-latin-400-normal.woff2',
  './fonts/alegreya-sans-latin-700-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE)
    .then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('belmora-') && n !== VERSIONE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // Pagina: prima la rete, così arrivano gli aggiornamenti; offline usa la copia salvata.
    e.respondWith(fetch(r).catch(() => caches.open(VERSIONE).then(c => c.match('./index.html'))));
    return;
  }
  e.respondWith(caches.open(VERSIONE).then(c => c.match(r)).then(x => x || fetch(r)));
});
