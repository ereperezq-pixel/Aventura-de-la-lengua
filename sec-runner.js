/* Corredor de las Tablas (v3.10.0): juego en iframe (corredor-tablas.html). Cargar DESPUÉS de sec-nido.js. */
(function () {
  const $ = id => document.getElementById(id);
  registrarSeccion({ pantallas: '<div id="screen-rn" class="hidden" style="position:fixed;inset:0;z-index:50;background:#000"></div>' });
  const hide = () => { const e = $('screen-rn'); if (e) { e.classList.add('hidden'); e.innerHTML = ''; } app._rnActivo = false; };
  app.runnerOpen = function () {
    document.querySelectorAll('[id^="screen-"]').forEach(e => { if (e.id !== 'screen-rn') e.classList.add('hidden'); });
    const e = $('screen-rn'); e.innerHTML = '<iframe src="corredor-tablas.html" style="width:100%;height:100%;border:0" allow="autoplay"></iframe>';
    e.classList.remove('hidden'); app._rnActivo = true;
    const f = e.firstChild; if (f) f.onload = () => { try { f.contentWindow.focus(); } catch (x) {} };
  };
  app.runnerExit = function () { hide(); if (app.nidoOpen) app.nidoOpen(); };
  if (app.registerGame) app.registerGame({ id: 'nd-runner', col: 'chicks', name: 'Corredor de las Tablas', icon: '🏃', test: () => !!app._rnActivo });
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { hide(); return prev.apply(app, arguments); };
})();
