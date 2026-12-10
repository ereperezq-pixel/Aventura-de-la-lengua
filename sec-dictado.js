/* El Dictado del Búho (v3.15.0): historias con IA dictadas con voz del dispositivo, en La Isla de las Palabras.
   El juego vive en dictado.html (iframe a pantalla completa). Cargar DESPUÉS de sec-salta.js. */
(function () {
  const $ = id => document.getElementById(id);
  registrarSeccion({ pantallas: '<div id="screen-dc" class="hidden" style="position:fixed;inset:0;z-index:50;background:#fef3c7"></div>' });
  const hide = () => { const e = $('screen-dc'); if (e) { e.classList.add('hidden'); e.innerHTML = ''; } app._dcActivo = false; };
  app.dictadoOpen = function () {
    document.querySelectorAll('[id^="screen-"]').forEach(e => { if (e.id !== 'screen-dc') e.classList.add('hidden'); });
    const e = $('screen-dc'); e.innerHTML = '<iframe src="dictado.html" style="width:100%;height:100%;border:0"></iframe>';
    e.classList.remove('hidden'); app._dcActivo = true;
  };
  app.dictadoExit = function () { hide(); if (app.openLengua) app.openLengua(); else if (app.goToAcademyMenu) app.goToAcademyMenu(); };
  if (app.registerGame) app.registerGame({ id: 'dc-dictado', col: 'chicks', name: 'El Dictado del Búho', icon: '🦉', test: () => !!app._dcActivo });
  function tarjeta() {
    const h = $('screen-lengua'); if (!h || h.querySelector('[data-dictado]')) return;
    const c = document.createElement('div'); c.className = 'academy-card'; c.dataset.dictado = '1'; c.setAttribute('onclick', 'app.dictadoOpen()');
    c.innerHTML = '<div class="academy-icon">🦉</div><div><h3>El Dictado del Búho</h3><p>Crea una historia con una IA y el búho te la dicta con pausas para escribir.</p></div>';
    const s = h.querySelector('[data-salta]'), first = h.querySelector('.academy-card');
    if (s) s.after(c); else if (first) first.after(c); else h.appendChild(c);
  }
  tarjeta(); setInterval(tarjeta, 1500);
  if (app.openLengua) { const prev = app.openLengua.bind(app); app.openLengua = function () { hide(); const r = prev.apply(app, arguments); tarjeta(); return r; }; }
  if (app.goToAcademyMenu) { const prev2 = app.goToAcademyMenu.bind(app); app.goToAcademyMenu = function () { hide(); return prev2.apply(app, arguments); }; }
})();
