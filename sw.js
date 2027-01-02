/* Service Worker do Anjo Consolador — cache completo e verificado */
const CACHE_PREFIX = "anjo-consolador-";
const CACHE = CACHE_PREFIX + "20270102-jose-v24-1";
const ASSETS = [
  "./",
  "./desktop-layout.css",
  "./desterro-044.jpg",
  "./desterro-045.jpg",
  "./desterro-046.jpg",
  "./desterro-047.jpg",
  "./desterro-048.jpg",
  "./desterro-049.jpg",
  "./desterro-050.jpg",
  "./desterro-051.jpg",
  "./desterro-052.jpg",
  "./desterro-053.jpg",
  "./desterro-054.jpg",
  "./desterro-055.jpg",
  "./desterro-056.jpg",
  "./desterro-057.jpg",
  "./desterro-058.jpg",
  "./desterro-059.jpg",
  "./desterro-060.jpg",
  "./desterro-061.jpg",
  "./desterro-062.jpg",
  "./desterro-063.jpg",
  "./desterro-064.jpg",
  "./desterro-065.jpg",
  "./desterro-066.jpg",
  "./desterro-067.jpg",
  "./desterro-068.jpg",
  "./desterro-069.jpg",
  "./desterro-070.jpg",
  "./desterro-071.jpg",
  "./desterro-072.jpg",
  "./desterro-073.jpg",
  "./desterro-074.jpg",
  "./desterro-075.jpg",
  "./desterro-076.jpg",
  "./desterro-077.jpg",
  "./desterro-078.jpg",
  "./desterro-079.jpg",
  "./desterro-080.jpg",
  "./desterro-081.jpg",
  "./desterro-082.jpg",
  "./desterro-083.jpg",
  "./desterro-084.jpg",
  "./desterro-085.jpg",
  "./desterro-086.jpg",
  "./desterro-087.jpg",
  "./desterro-088.jpg",
  "./desterro-089.jpg",
  "./desterro-090.jpg",

  "./enhancements.js",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./index-BwNe4oSB.css",
  "./index-oracoes-20261206-devocionario.js",
  "./index.html",
  "./literata-latin-400-italic-BxdXY0No.woff2",
  "./literata-latin-400-italic-xjtKbHx7.woff",
  "./literata-latin-400-normal-CLtNJ872.woff2",
  "./literata-latin-400-normal-CUhpYSl8.woff",
  "./literata-latin-600-normal-A9sHopYh.woff2",
  "./literata-latin-600-normal-BFEFPlMO.woff",
  "./literata-latin-ext-400-italic-B1grLKeg.woff",
  "./literata-latin-ext-400-italic-DDtG17VM.woff2",
  "./literata-latin-ext-400-normal-Cs2-p-8d.woff",
  "./literata-latin-ext-400-normal-D5BsCrMl.woff2",
  "./literata-latin-ext-600-normal-DYcsrkT4.woff",
  "./literata-latin-ext-600-normal-iLkdh2tW.woff2",
  "./manifest.webmanifest",
  "./outfit-latin-400-normal-BGsTXAXT.woff2",
  "./outfit-latin-400-normal-DMwTpYkH.woff",
  "./outfit-latin-500-normal-ClnHRwRh.woff",
  "./outfit-latin-500-normal-DKnIMDSk.woff2",
  "./outfit-latin-600-normal-B7SfZ07L.woff2",
  "./outfit-latin-600-normal-BEfTtDA7.woff",
  "./outfit-latin-ext-400-normal-5tcqmc2S.woff2",
  "./outfit-latin-ext-400-normal-DHm7mdGe.woff",
  "./outfit-latin-ext-500-normal-DrCvqoFD.woff",
  "./outfit-latin-ext-500-normal-zeox_O30.woff2",
  "./outfit-latin-ext-600-normal-B85nYjL1.woff2",
  "./outfit-latin-ext-600-normal-CWJcPgd7.woff",
  "./pwa.js"
];
// PDFs grandes: se algum faltar no servidor, o app instala assim mesmo.
const OPTIONAL_ASSETS = [
  "./devoto-josephino.pdf",
  "./escudo-admiravel.pdf",
  "./alimento-almas-devotas.pdf"
];
const fresh = (asset) => new Request(asset, { cache: "no-cache" });
const OFFLINE_FALLBACK = new URL("index.html", self.registration.scope).href;
self.addEventListener("install", (event) => { event.waitUntil(caches.open(CACHE).then(async (cache) => { await cache.addAll(ASSETS.map(fresh)); await Promise.allSettled(OPTIONAL_ASSETS.map((asset) => cache.add(fresh(asset)))); }).then(() => self.skipWaiting())); });
self.addEventListener("activate", (event) => { event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key))); let replaced = false;
  // Remove só as páginas da Biblioteca Dom Orione guardadas NESTE endereço.
  for (const key of keys.filter((k) => k.startsWith("dom-orione-pwa-"))) { const old = await caches.open(key); for (const req of await old.keys()) if (req.url.startsWith(self.registration.scope)) { await old.delete(req); replaced = true; } }
  await self.clients.claim(); const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  if (replaced) { for (const client of windows) if (client.url.startsWith(self.registration.scope)) client.navigate(client.url).catch(() => {}); return; } for (const client of windows) client.postMessage({ type: "ANJO_OFFLINE_CACHE_READY", ready: true, cache: CACHE }); })()); });
self.addEventListener("message", (event) => { if (!event.data || event.data.type !== "ANJO_CHECK_OFFLINE_CACHE") return; const port = event.ports && event.ports[0]; if (!port) return; event.waitUntil((async () => { const cache = await caches.open(CACHE); const missing = []; for (const asset of [...ASSETS, ...OPTIONAL_ASSETS]) { const url = new URL(asset, self.registration.scope).href; if (!(await cache.match(url))) missing.push(asset); } port.postMessage({ type: "ANJO_OFFLINE_CACHE_STATUS", ready: missing.length === 0, cache: CACHE, missing }); })()); });
self.addEventListener("fetch", (event) => { const request = event.request; if (request.method !== "GET") return; const url = new URL(request.url); if (url.origin !== self.location.origin) return; event.respondWith((async () => { const cache = await caches.open(CACHE); const cached = await cache.match(request); if (cached) return cached; try { const response = await fetch(request); if (response.ok && response.type !== "opaque") await cache.put(request, response.clone()); return response; } catch { if (request.mode === "navigate") return (await cache.match(OFFLINE_FALLBACK)) || Response.error(); return Response.error(); } })()); });
