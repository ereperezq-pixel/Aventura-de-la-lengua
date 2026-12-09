/* Corredor de las Tablas (v3.13.0): juego en iframe (corredor-tablas.html). Cargar DESPUÉS de sec-nido.js. */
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

  /* Botones ▲▼ para hacer scroll con el cursor del mando (Silk en Fire TV) en pantallas grandes y apaisadas. */
  (function () {
    const st = document.createElement('style');
    st.textContent = '#tv-scroll{display:none;position:fixed;right:14px;bottom:14px;z-index:9999;flex-direction:column;gap:10px}#tv-scroll button{width:64px;height:64px;border-radius:50%;border:3px solid #fff;background:rgba(40,60,140,.72);color:#fff;font-size:28px;font-weight:900;box-shadow:0 3px 8px rgba(0,0,0,.35)}@media (orientation:landscape) and (min-width:900px){#tv-scroll.on{display:flex}}';
    document.head.appendChild(st);
    const box = document.createElement('div'); box.id = 'tv-scroll'; box.className = 'on';
    box.innerHTML = '<button aria-label="Subir">▲</button><button aria-label="Bajar">▼</button>';
    document.body.appendChild(box);
    const scroller = () => {
      let el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      while (el && el !== document.body && el !== document.documentElement) {
        const cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 4) return el;
        el = el.parentElement;
      }
      return document.scrollingElement || document.documentElement;
    };
    const mover = d => scroller().scrollBy({ top: d * innerHeight * 0.7, behavior: 'smooth' });
    box.children[0].onclick = () => mover(-1); box.children[1].onclick = () => mover(1);
    setInterval(() => box.classList.toggle('on', !(app._rnActivo || app._slActivo)), 400);   // se esconden mientras se juega al Corredor
  })();
})();
