/* Guarda solo la cáscara (sin datos de nadie) para abrir sin internet. La App cifrada la guarda index.html. */
const CAJA = 'cmi-cascara-1-' + self.registration.scope;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(['./', 'manifest.webmanifest', 'version.json'])).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope) || /cifrad[ao]$/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CAJA);
    try {
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      else if (r.status === 404) return (await c.match(e.request, { ignoreSearch: true })) || r;   // la liga ya venció
      return r;
    } catch (err) { return (await c.match(e.request, { ignoreSearch: true })) || Response.error(); }
  })());
});
