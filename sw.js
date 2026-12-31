/* Espiral Café: funciona sin internet y abre rápido cuando está instalada */
const VERSION = 'espiral-v3-2026-12-30';
const BASICO = [
  './', 'index.html', 'manifest.webmanifest', 'css/estilos.css', 'js/datos.js', 'js/semanal.js', 'js/revista.js', 'js/app.js',
  'fonts/anton-latin-400-normal.woff2', 'fonts/playfair-display-latin-400-italic.woff2', 'fonts/playfair-display-latin-700-normal.woff2',
  'img/logo/espiral-cafe.png', 'img/logo/texto-cafe.png', 'img/logo/icono.png', 'img/topo.svg',
  'img/app/icono-192.png', 'img/app/icono-512.png', 'img/sorbos/logo-claro.png', 'img/sorbos/logo-oscuro.png',
  'img/ilustraciones/goteo.svg', 'img/ilustraciones/prensa.svg', 'img/ilustraciones/v60.svg', 'img/ilustraciones/chemex.svg',
  'img/ilustraciones/greca.svg', 'img/ilustraciones/aeropress.svg', 'img/ilustraciones/frio.svg', 'img/ilustraciones/espresso.svg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASICO)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // La página: primero internet (para ver precios nuevos), si no hay, la guardada
    e.respondWith(fetch(r).then(res => { const copia = res.clone(); caches.open(VERSION).then(c => c.put('index.html', copia)); return res; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Lo demás: lo guardado al instante y se actualiza por detrás
  e.respondWith(caches.open(VERSION).then(c => c.match(r).then(guardado => {
    const red = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => guardado);
    return guardado || red;
  })));
});
