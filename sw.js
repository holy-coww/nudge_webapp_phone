// Offline + updates. The browser re-checks this small file when the app opens; when the version changes,
// it downloads the new app files once (about 150 KB) and the app offers “Restart to update”.
const VERSION = '1.14.1-d732c64e';
const CACHE = 'nudge-phone-' + VERSION;
const FILES = ["./","index.html","app.js","phone.css","skins.css","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/OFL.txt","fonts/fell.woff2","fonts/fraktur.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nudge-phone-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;          // GitHub sync etc. goes straight to the network
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
