// Ne met rien d'autre en cache que la page « hors connexion » : le site affiché est toujours celui du serveur.
const CACHE = 'hors-ligne-1', FICHIERS = ['/hors-ligne.html', '/marque/logo.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(n => Promise.all(n.filter(x => x !== CACHE).map(x => caches.delete(x))))));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('/hors-ligne.html')));
  else if (u.origin === location.origin && u.pathname === '/marque/logo.png') e.respondWith(fetch(e.request).catch(() => caches.match('/marque/logo.png')));
});
