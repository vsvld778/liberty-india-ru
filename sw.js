/* Teamwise cabinet service worker.
   Template: pwa/plugin.js fills in VERSION and FILES (every file of the build) and writes dist/sw.js.
   The whole cabinet is precached, so it opens and works without network; a new build waits
   until the person taps "Reload" (the page sends 'skip-waiting'). */
const VERSION = '7d619275e4c9';
const FILES = ["./assets/Academy-DvRcjnDX.js","./assets/Leaderboard-DglXmTMq.js","./assets/Materials-79IiJnRH.js","./assets/Messages-pnk1z2WW.js","./assets/Profile-BOixCG1y.js","./assets/Team-BK5Wx26x.js","./assets/Wallet-Daq9OqxU.js","./assets/academy-DXK9hAsg.js","./assets/concept-language.js","./assets/gems-4OlbFnM0.js","./assets/history-DzvB0W_3.js","./assets/index-B0H4RZLn.css","./assets/index-zMvrdYuF.js","./assets/language.js","./assets/model-CFMVfxIi.js","./assets/model-CpqFNRh0.js","./assets/moments-9lXfDi3E.js","./assets/moments-VHR1sEhD.css","./assets/moments-jIdtn2f8.js","./assets/moti-home.css","./assets/moti-home.js","./assets/moti-marathon.css","./assets/moti-marathon.js","./assets/navaratna-BN1F7DJy.js","./assets/stoneOf-BLTMdsdM.js","./assets/vocab-DzBcatuv.js","./assets/vocab-ie4O9DLH.css","./icons/apple-touch-icon.png","./icons/favicon-64.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest","./moments.html","./navaratna.html","./vocab.html"];
const PREFIX = 'liberty-india-ru:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const INDEX = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', (event) => {
  /* cache: 'reload' skips the browser's HTTP cache, so a new version never mixes with old files */
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  /* HTML navigation: network first so updates show immediately, fallback to cache offline */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match(INDEX))),
    );
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});

