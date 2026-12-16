// Pip's Shelf Shot offline support.
// The game page is served from the cache right away so it works with no
// connection. A fresh copy is fetched in the background; if it differs, the
// cache is updated and the page is told a new version is ready.
const CACHE = 'pip-shelf-shot';
const CORE = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const PAGE = new URL('index.html', self.registration.scope).href;
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const wait = ms => new Promise(r => setTimeout(r, ms));

async function tellPage(clientId) {
  // The new page may still be starting up, so give it a moment to appear.
  for (let i = 0; i < 10; i++) {
    const c = clientId && await self.clients.get(clientId);
    if (c) { c.postMessage('pip-update'); return; }
    await wait(500);
  }
  (await self.clients.matchAll({ type: 'window' })).forEach(c => c.postMessage('pip-update'));
}

async function page(e) {
  const c = await caches.open(CACHE);
  const hit = await c.match(PAGE);
  const oldText = hit ? hit.clone().text() : null;
  const fresh = fetch(PAGE, { cache: 'no-cache' }).then(async r => {
    if (!r.ok) return r;
    const text = await r.clone().text();
    await c.put(PAGE, r.clone());
    if (oldText && (await oldText) !== text) await tellPage(e.resultingClientId || e.clientId);
    return r;
  }).catch(() => null);
  if (hit) { e.waitUntil(fresh); return hit; }
  return (await fresh) || Response.error();
}

// Use the cached copy when there is one. Files from the game's own site are
// also refreshed in the background so icons and the manifest stay current.
async function cached(e, refresh) {
  const c = await caches.open(CACHE);
  const hit = await c.match(e.request);
  const net = () => fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') return c.put(e.request, r.clone()).then(() => r);
    return r;
  });
  if (hit) { if (refresh) e.waitUntil(net().catch(() => {})); return hit; }
  return net();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  if (req.mode === 'navigate' && url.origin === scope.origin) { e.respondWith(page(e)); return; }
  if (url.origin === scope.origin) e.respondWith(cached(e, true));
  else if (FONT_HOSTS.includes(url.hostname)) e.respondWith(cached(e, false));
});
