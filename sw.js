// Explored Karnataka service worker: app shell offline + map data cached as you use it.
// Bump these names whenever you want every phone to throw away what it cached before.
// Major update: raise FORCE here AND APPF in index.html together. Apps older than FORCE show an "Update required" screen that cannot be dismissed.
// WHATSNEW is an optional one-line note shown on that screen.
const FORCE = 1, WHATSNEW = '';
const SHELL = 'ka-shell-v153', DATA = 'ka-data-v8', FONTS = 'ka-fonts-v1', DOCS = 'ka-docs-v1';
const SHELL_FILES = ['./', './index.html', './styles.css?v=153', './app.js?v=153', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './ka.json', './ward_migrate.json', './base.json', './rivers.json', './mountains.json', './privacy.html', './terms.html'];
const SHELL_PATHS = new Set(SHELL_FILES.map(f => new URL(f, self.location).pathname));

self.addEventListener('install', e => {
  e.waitUntil(Promise.all([caches.open(SHELL).then(c => c.addAll(SHELL_FILES)), docsPrecache()]).then(() => self.skipWaiting()));
});
// The user guide (docs/) is saved too, so it opens with no signal. docs/files.json lists its files.
const docsKey = u => { const p = new URL(u).pathname; return new URL(p.endsWith('/') ? p + 'index.html' : p, self.location).href; };
// The guide's screenshots (about 3 MB) are not downloaded during install: they come with the background download
// (background = true), which skips slow and data-saving connections. After an update, saved ones are refreshed.
async function docsPrecache(background) {
  try {
    const list = await (await fetch('./docs/files.json', { cache: 'no-cache' })).json();
    const c = await caches.open(DOCS);
    await Promise.all(list.concat(['files.json']).map(async f => {
      const u = new URL('./docs/' + f, self.location).href, have = await c.match(docsKey(u));
      if (f.startsWith('img/') ? (background ? have : !have) : background) return;
      try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) await c.put(docsKey(u), r); } catch (e) { /* offline now */ }
    }));
  } catch (e) { /* the guide is saved the first time it is opened instead */ }
}
self.addEventListener('activate', e => {
  const keep = [SHELL, DATA, FONTS, DOCS];
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !keep.includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// The offline pack is fetched when the page asks for it, once the app is idle and the connection is not a slow or data-saving one,
// so it never competes with the first load. It runs at every start, and skips what is already saved.
self.addEventListener('message', e => { if (e.data && e.data.type === 'precache') e.waitUntil(corePrecache()); });

// Everything except the village tiles is saved in the background after the first visit, so every feature
// (search, rivers, history eras, Taste of Karnataka, terrain, hills, guide) works with no signal.
const CORE = ['hobli.json', 'gindex.json', 'vindex.json', 'forests.json', 'protected.json', 'roads.json', 'eras.json', 'food.json',
  'riverdb.json', 'riverfeat.json', 'rivervil.json', 'badgedata.json', 'elevation.json', 'terrain.png', 'terrnrm.jpg', 'hillh.json', 'districts.json', 'taluks.json', 'osm.json', 'south.json'];
async function corePrecache() {
  const c = await caches.open(DATA);
  let n = 0;
  for (const f of CORE) {
    const u = new URL('./' + f, self.location).href;
    try { if (await c.match(u)) { n++; continue; } const r = await fetch(u); if (r.ok) { await c.put(u, r); n++; } } catch (e) { /* offline now: try again next start */ }
  }
  const cs = await self.clients.matchAll();
  cs.forEach(x => x.postMessage({ type: 'core-ready', n, of: CORE.length }));
  await docsPrecache(true); // after the map data, which matters more
}

// Tapping a notification brings the app back to the front
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});

// A cheap fingerprint of a response, so we can tell when the server has newer data
const sig = r => r.headers.get('etag') || r.headers.get('last-modified') || r.headers.get('content-length') || '';
let told = 0;
function tellPages() {
  if (Date.now() - told < 60000) return;
  told = Date.now();
  self.clients.matchAll().then(cs => cs.forEach(c => c.postMessage({ type: 'data-updated' })));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache, refresh in background
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // The page asks the server for this file to learn whether a newer version exists, so never answer it from a saved copy
  if (url.pathname.endsWith('/sw.js')) return;

  // The user guide: show the saved copy at once (works offline) and refresh it in the background
  if (url.pathname.includes('/docs/')) {
    e.respondWith(caches.open(DOCS).then(async c => {
      const key = docsKey(req.url), hit = await c.match(key);
      const net = fetch(url.origin + url.pathname.replace(/\/$/, '/index.html'), { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || Response.error();
    }));
    return;
  }

  // Privacy policy and terms: their own pages, so they must not be answered with the app
  if (/\/(privacy|terms)\.html$/.test(url.pathname)) {
    e.respondWith(fetch(req).catch(() => caches.match(url.origin + url.pathname).then(r => r || caches.match('./index.html'))));
    return;
  }

  // The page itself: network first so updates arrive, cache when offline
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    // Keep one saved copy of the page, always the newest one, whatever address it was opened with
    e.respondWith(fetch(req).then(r => {
      if (r.ok && SHELL_PATHS.has(url.pathname)) { const a = r.clone(), b = r.clone(); e.waitUntil(caches.open(SHELL).then(x => Promise.all([x.put('./index.html', a), x.put('./', b)]))); }
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }

  // Map data: show the saved copy straight away (fast, works offline), and in the background ask the
  // server whether it changed. A changed file replaces the saved copy and the page is told to reload.
  e.respondWith((async () => {
    const cache = await caches.open(SHELL_PATHS.has(url.pathname) ? SHELL : DATA);
    const hit = await cache.match(req);
    const net = fetch(req, { cache: 'no-cache' }).then(async r => {
      if (r.ok) {
        if (hit && sig(hit) && sig(r) && sig(hit) !== sig(r)) tellPages();
        await cache.put(req, r.clone());
      }
      return r;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || Response.error();
  })());
});
