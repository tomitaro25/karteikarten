// prefixul conteaza: pe tomitaro25.github.io stau si alte aplicatii, cu cache-urile lor
const CACHE_PREFIX = 'karteikarten-';
const CACHE_NAME = CACHE_PREFIX + 'v146'; // aceeasi versiune ca APP_VERSION din index.html
// cache:'reload' = direct de pe server; altfel instalarea putea lua fisierele vechi din cache-ul HTTP
const fresh = (f) => new Request(f, { cache: 'reload' });
const APP_SHELL = [
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
  './vocab-data.js'
];
// Biblioteci opționale (ex. importul Excel): salvate la instalare, ca să meargă offline din prima,
// dar separat de APP_SHELL, ca lipsa lor să nu blocheze actualizarea.
const OPTIONAL_FILES = ['./lib/xlsx.full.min.js'];
// Fonturile se salvează separat, fiecare pe cont propriu: dacă vreunul lipsește de pe server,
// instalarea versiunii noi NU eșuează (cache.addAll e "totul sau nimic") - textul cade doar
// pe fonturile de rezervă, iar aplicația continuă să se actualizeze normal.
const FONT_FILES = [
  './fonts/literata-latin-opsz-normal.woff2',
  './fonts/literata-latin-ext-opsz-normal.woff2',
  './fonts/literata-latin-opsz-italic.woff2',
  './fonts/literata-latin-ext-opsz-italic.woff2',
  './fonts/ibm-plex-mono-latin-400-normal.woff2',
  './fonts/ibm-plex-mono-latin-ext-400-normal.woff2',
  './fonts/ibm-plex-mono-latin-600-normal.woff2',
  './fonts/ibm-plex-mono-latin-ext-600-normal.woff2',
  './fonts/special-elite-latin-400-normal.woff2',
  './fonts/special-elite-latin-ext-400-normal.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL.map(fresh));
      await Promise.allSettled(FONT_FILES.concat(OPTIONAL_FILES).map((f) => cache.add(fresh(f))));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Aplicatia se deschide la /karteikarten/, la index.html sau cu ?mod=...: toate sunt aceeasi pagina,
  // deci toate folosesc aceeasi copie salvata (altfel, offline mergea doar index.html exact)
  const scopePath = new URL('./', self.location.href).pathname;
  const isApp = req.mode === 'navigate' && (url.pathname === scopePath || url.pathname === scopePath + 'index.html');
  const cacheKey = isApp ? './index.html' : req;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(cacheKey);
    const network = fetch(req).then((response) => {
      if (response.ok && response.type === 'basic') return cache.put(cacheKey, response.clone()).then(() => response, () => response);
      return response;
    });
    if (cached) {
      event.waitUntil(network.catch(() => {})); // improspatare in fundal
      return cached;
    }
    return network;
  })());
});
