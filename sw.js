// Offline support is optional: a failing cache must never block an online visit.
const urls = ["art/penbound/backpack/empty-inventory.png","art/penbound/backpack/gear.png","art/penbound/backpack/journal.png","art/penbound/backpack/lantern.png","art/penbound/backpack/map.png","art/penbound/backpack/mirror.png","art/penbound/backpack/open-0.png","art/penbound/backpack/open-1.png","art/penbound/backpack/open-2.png","art/penbound/backpack/open-3.png","art/penbound/backpack/open-inventory.png","art/penbound/backpack/parchment.png","art/penbound/base-camp/backdrop.png","art/penbound/base-camp/campfire.png","art/penbound/base-camp/crate-stack.png","art/penbound/base-camp/fence.png","art/penbound/base-camp/flag.png","art/penbound/base-camp/forest.png","art/penbound/base-camp/lamp-post.png","art/penbound/base-camp/tent.png","art/penbound/base-camp/terrain.png","art/penbound/base-camp/trail-sign.png","art/penbound/character/atlas.png","art/penbound/character/backpack-0-mask.png","art/penbound/character/backpack-0.png","art/penbound/character/backpack-1-mask.png","art/penbound/character/backpack-1.png","art/penbound/character/backpack-2-mask.png","art/penbound/character/backpack-2.png","art/penbound/character/backpack-3-mask.png","art/penbound/character/backpack-3.png","art/penbound/character/cast-0-mask.png","art/penbound/character/cast-0.png","art/penbound/character/cast-1-mask.png","art/penbound/character/cast-1.png","art/penbound/character/cast-2-mask.png","art/penbound/character/cast-2.png","art/penbound/character/cast-3-mask.png","art/penbound/character/cast-3.png","art/penbound/character/celebrate-0-mask.png","art/penbound/character/celebrate-0.png","art/penbound/character/celebrate-1-mask.png","art/penbound/character/celebrate-1.png","art/penbound/character/celebrate-2-mask.png","art/penbound/character/celebrate-2.png","art/penbound/character/celebrate-3-mask.png","art/penbound/character/celebrate-3.png","art/penbound/character/climb-0-mask.png","art/penbound/character/climb-0.png","art/penbound/character/climb-1-mask.png","art/penbound/character/climb-1.png","art/penbound/character/climb-2-mask.png","art/penbound/character/climb-2.png","art/penbound/character/climb-3-mask.png","art/penbound/character/climb-3.png","art/penbound/character/idle-0-mask.png","art/penbound/character/idle-0.png","art/penbound/character/idle-1-mask.png","art/penbound/character/idle-1.png","art/penbound/character/idle-2-mask.png","art/penbound/character/idle-2.png","art/penbound/character/idle-3-mask.png","art/penbound/character/idle-3.png","art/penbound/character/inspect-0-mask.png","art/penbound/character/inspect-0.png","art/penbound/character/inspect-1-mask.png","art/penbound/character/inspect-1.png","art/penbound/character/inspect-2-mask.png","art/penbound/character/inspect-2.png","art/penbound/character/inspect-3-mask.png","art/penbound/character/inspect-3.png","art/penbound/character/palette-mask-atlas.png","art/penbound/character/think-0-mask.png","art/penbound/character/think-0.png","art/penbound/character/think-1-mask.png","art/penbound/character/think-1.png","art/penbound/character/think-2-mask.png","art/penbound/character/think-2.png","art/penbound/character/think-3-mask.png","art/penbound/character/think-3.png","art/penbound/character/walk-0-mask.png","art/penbound/character/walk-0.png","art/penbound/character/walk-1-mask.png","art/penbound/character/walk-1.png","art/penbound/character/walk-2-mask.png","art/penbound/character/walk-2.png","art/penbound/character/walk-3-mask.png","art/penbound/character/walk-3.png","art/penbound/character/write-0-mask.png","art/penbound/character/write-0.png","art/penbound/character/write-1-mask.png","art/penbound/character/write-1.png","art/penbound/character/write-2-mask.png","art/penbound/character/write-2.png","art/penbound/character/write-3-mask.png","art/penbound/character/write-3.png","art/penbound/manifest.json","art/penbound/objects/bird-distressed.png","art/penbound/objects/bird-normal.png","art/penbound/objects/bird-sheltered.png","art/penbound/objects/bottle.png","art/penbound/objects/bush.png","art/penbound/objects/can.png","art/penbound/objects/flowers.png","art/penbound/objects/grass.png","art/penbound/objects/guardian-awake.png","art/penbound/objects/guardian-inactive.png","art/penbound/objects/guardian-resolved.png","art/penbound/objects/leaf.png","art/penbound/objects/log.png","art/penbound/objects/mushroom.png","art/penbound/objects/recycle-bin.png","art/penbound/objects/rock.png","art/penbound/objects/rubbish.png","art/penbound/objects/seedling-large.png","art/penbound/objects/seedling-medium.png","art/penbound/objects/seedling-small.png","art/penbound/objects/water-clean.png","art/penbound/objects/water-polluted.png","art/penbound/objects/water-restored.png","art/penbound/ui/dialogue.png","art/penbound/ui/parchment.png","assets/index-eFxciM1x.js","assets/index-f3wyZXJe.css","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"].map(file => new URL(file, self.registration.scope).href);
const assets = new Set(urls);
const prefix = 'penbound:' + self.registration.scope + ':';
const version = prefix + 'ce3fc0c7b5ee6776';
const indexUrl = new URL('index.html', self.registration.scope).href;
const readyUrl = new URL('__penbound_offline_ready__', self.registration.scope).href;

// Replace older workers even if this device cannot write to Cache Storage.
// Downloading offline assets is initiated by the running page, not installation.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

let preparing;
async function prepareOffline() {
  try {
    const cache = await caches.open(version);
    if (!(await cache.match(readyUrl))) {
      await cache.addAll(urls.map(url => new Request(url, { cache: 'reload' })));
      await cache.put(readyUrl, new Response('ready'));
    }
  } catch {
    return false;
  }
  // Only remove old Penbound caches after the replacement is ready. Other site
  // caches and IndexedDB learner data are not touched.
  try {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
  } catch { /* Cleanup failure is not a loading failure. */ }
  return true;
}

self.addEventListener('message', event => {
  if (event.data !== 'PREPARE_OFFLINE') return;
  if (!preparing) preparing = prepareOffline().finally(() => { preparing = undefined; });
  event.waitUntil(preparing.then(ready => event.ports[0]?.postMessage({ ready })));
});

async function cachedResponse(key) {
  // A cache lookup can reject on devices with limited or disabled storage.
  try { return await caches.match(key, { cacheName: version }); }
  catch { return undefined; }
}

function offlineNotice() {
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Penbound</title><body style="font:18px system-ui,sans-serif;margin:2rem;line-height:1.5"><h1>Let's reconnect</h1><p>Penbound needs an internet connection to finish preparing for offline play.</p><p>İnternet bağlantınızı kontrol edin ve sayfayı yenileyin.</p><p><a href=".">Try again / Tekrar dene</a></p></body></html>`, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

async function navigate(request) {
  // Always try the live site first. Never depend on Cache Storage being healthy
  // to load a page while online, or serve a stale HTML shell by default.
  let response;
  try {
    response = await fetch(request, { cache: 'no-cache' });
    if (response.status < 500) return response;
  } catch { /* Offline or transient network failure: try the complete local build. */ }
  return (await cachedResponse(indexUrl)) || response || offlineNotice();
}

async function loadAsset(request) {
  let response;
  try {
    response = await fetch(request);
    if (response.ok || (response.status < 500 && response.status !== 404)) return response;
  } catch { /* Offline: use the same version of the bundled asset. */ }
  return (await cachedResponse(request)) || response || Response.error();
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') event.respondWith(navigate(request));
  else if (assets.has(request.url)) event.respondWith(loadAsset(request));
});
