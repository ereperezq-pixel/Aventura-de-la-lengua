/* Salta y Escribe (v3.13.0): plataformas de ortografía dentro de La Isla de las Palabras.
   El juego vive en salta-escribe.html (iframe a pantalla completa). Cargar DESPUÉS de sec-runner.js. */
(function () {
  const $ = id => document.getElementById(id);
  registrarSeccion({ pantallas: '<div id="screen-sl" class="hidden" style="position:fixed;inset:0;z-index:50;background:#000"></div>' });
  const hide = () => { const e = $('screen-sl'); if (e) { e.classList.add('hidden'); e.innerHTML = ''; } app._slActivo = false; };
  app.saltaOpen = function () {
    document.querySelectorAll('[id^="screen-"]').forEach(e => { if (e.id !== 'screen-sl') e.classList.add('hidden'); });
    const e = $('screen-sl'); e.innerHTML = '<iframe src="salta-escribe.html" style="width:100%;height:100%;border:0" allow="autoplay"></iframe>';
    e.classList.remove('hidden'); app._slActivo = true;
    const f = e.firstChild; if (f) f.onload = () => { try { f.contentWindow.focus(); } catch (x) {} };
  };
  app.saltaExit = function () { hide(); if (app.openLengua) app.openLengua(); else if (app.goToAcademyMenu) app.goToAcademyMenu(); };
  if (app.registerGame) app.registerGame({ id: 'sl-salta', col: 'chicks', name: 'Salta y Escribe', icon: '🐥', test: () => !!app._slActivo });
  // tarjeta en La Isla de las Palabras (se vuelve a poner si la pantalla se reconstruye)
  function tarjeta() {
    const h = $('screen-lengua'); if (!h || h.querySelector('[data-salta]')) return;
    const c = document.createElement('div'); c.className = 'academy-card'; c.dataset.salta = '1'; c.setAttribute('onclick', 'app.saltaOpen()');
    c.innerHTML = '<div class="academy-icon">🐥</div><div><h3>Salta y Escribe</h3><p>Salta al huevo con la letra correcta (b/v, g/j, h…) y vence al dragón.</p></div>';
    const first = h.querySelector('.academy-card'); if (first) first.after(c); else h.appendChild(c);
  }
  tarjeta(); setInterval(tarjeta, 1500);
  if (app.openLengua) { const prev = app.openLengua.bind(app); app.openLengua = function () { hide(); const r = prev.apply(app, arguments); tarjeta(); return r; }; }
  if (app.goToAcademyMenu) { const prev2 = app.goToAcademyMenu.bind(app); app.goToAcademyMenu = function () { hide(); return prev2.apply(app, arguments); }; }
})();
