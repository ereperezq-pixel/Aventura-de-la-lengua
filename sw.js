/* Service worker de El Mundo de Nublo.
   - Archivos de la app (index.html, .js, .css): primero Internet (siempre la última versión)
     y, si no hay conexión, la copia guardada. Así, al subir un archivo nuevo a GitHub se ve enseguida.
   - Resto (iconos, tipografía, confeti): se guardan la primera vez y se usan sin conexión.
   - NO toca el progreso: este vive en localStorage, que este archivo nunca borra.
   Cambia CACHE solo si quieres forzar a vaciar la copia offline. */
importScripts('lista.js');   // la lista de archivos de la app
const CACHE = 'nublo-v23';
const CORE = ['./', './index.html', './manifest.webmanifest', './lista.js']
  .concat(LISTA.estilos.map(f => './' + f), LISTA.scripts.map(f => './' + f),
    (LISTA.diferidos || []).map(f => './' + f), (LISTA.paginas || []).map(f => './' + f),
    ['./icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'],
    // Sprites de Salta y Escribe (intro y juego): viven en la raíz y se precargan
    // para que la intro y la partida funcionen sin conexión desde la primera visita.
    ['dn-idle.png', 'dn-angry.png', 'dn-hit.png', 'dn-fuego.png', 'dn-down.png',
     'pol-run1.png', 'pol-run2.png', 'pol-jump.png', 'pol-hit.png', 'pol-win.png',
     'pol-scared.png', 'pol-lean_l.png', 'ob-estrella.png', 'ob-huevo-roto.png',
     // Fotogramas de la intro, de la armadura y de la voltereta/giro en
     // base64 (dat-intro.js, dat-armadura.js, dat-voltereta.js,
     // dat-giros.js, dat-bufanda.js), no como
     // .webp sueltos.
     'dat-intro.js', 'dat-armadura.js', 'dat-voltereta.js', 'dat-giros.js', 'dat-bufanda.js'].map(f => './' + f));

self.addEventListener('install', e => {
  // Guarda cada archivo por separado: si falta alguno, no se cancela la instalación entera.
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(err => console.warn('[Nublo] No se pudo precargar para uso sin conexión:', u, err)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  // Solo la página principal se guarda como index.html. Los juegos en iframe
  // (salta-escribe.html, corredor-tablas.html, dictado.html) también navegan,
  // pero cada uno se guarda con su propia dirección, sin pisar la principal.
  const isMainPage = same && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
  const isGamePage = same && req.mode === 'navigate' && url.pathname.endsWith('.html') && !isMainPage;
  const isPage = isMainPage || isGamePage;
  const isCode = same && /\.(js|css|webmanifest)$/.test(url.pathname) && !url.pathname.endsWith('/sw.js');

  if (isPage) {
    // Red primero (con tope de 4 s); si falla, la copia guardada.
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 4000);
        const res = await fetch(new Request(req.url, { cache: 'no-cache', signal: ctl.signal }));
        clearTimeout(t);
        if (res && res.ok) { cache.put(isMainPage ? './index.html' : req, res.clone()); return res; }
      } catch (err) { /* sin conexión */ }
      return (await cache.match(isMainPage ? './index.html' : req)) || Response.error();
    })());
    return;
  }

  if (isCode) {
    // Código y estilos de la app: red primero (revalidando), copia guardada si no hay conexión.
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 6000);
        const res = await fetch(new Request(req.url, { cache: 'no-cache', signal: ctl.signal }));
        clearTimeout(t);
        if (res && res.ok) { cache.put(req, res.clone()); return res; }
      } catch (err) { /* sin conexión */ }
      return (await cache.match(req)) || Response.error();
    })());
    return;
  }

  // Resto: copia guardada si existe y se refresca en segundo plano.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => cached);
    return cached || net;
  })());
});
