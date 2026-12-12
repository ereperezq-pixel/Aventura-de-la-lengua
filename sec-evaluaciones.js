/* Evaluaciones (v3.19.0): carpetas "1.ª / 2.ª / 3.ª evaluación" en el Valle de los Dragones (dr) y en el Corral Matemático (ck).
   Una carpeta solo se ve cuando su evaluación está en curso o cerrada: usa la misma evaluación en curso que el Modo examen
   (owl_academy_exam_v1.cur; se cambia con la clave de papás dentro del Modo examen).
   Valle: la 1.ª recoge todo lo que ya había. Corral: 1.ª = Modo examen + Cálculo + Tablas + Euros; 2.ª = Tablas + Euros; 3.ª vacía.
   Sección nueva en una carpeta: app.evAdd(2, tarjeta, 'dr'|'ck'). Cargar DESPUÉS de sec-examen.js. */
(function () {
  const $ = id => document.getElementById(id);
  const cur = () => { try { return Math.max(1, Math.min(3, +(JSON.parse(localStorage.getItem('owl_academy_exam_v1') || '{}').cur) || 1)); } catch (e) { return 1; } };
  const NAME = ['', '1.ª', '2.ª', '3.ª'], ICON = ['', '📗', '📘', '📙'];
  app._ev = { dr: 0, ck: 0 };
  const areas = {};
  const examCard = (subj, n) => { const d = document.createElement('div'); d.className = 'academy-card'; d.setAttribute('onclick', `app.exEv('${subj}',${n})`);
    d.innerHTML = `<div class="academy-icon">📝</div><div><h3>Modo examen</h3><p>Examen de la ${NAME[n]} evaluación: 15 preguntas por modelo.</p></div>`; return d; };
  const byOc = (root, t) => Array.from(root.querySelectorAll('[onclick]')).find(e => (e.getAttribute('onclick') || '').indexOf(t) >= 0 && e.matches('.academy-card,.world-card'));

  function area(cfg) {
    const A = cfg.id, menu = $(cfg.menu); if (!menu || !app[cfg.open]) return;
    const list = n => $(`${A}-ev-list${n}`);
    registrarSeccion({ pantallas: [1, 2, 3].map(n => `<div id="screen-${A}-ev${n}" class="hidden">
      <div style="display:flex;justify-content:flex-start;margin-bottom:6px;"><button class="btn btn-back" onclick="app.evHome('${A}')">⬅️ ${cfg.back}</button></div>
      <h1 style="font-size:1.6rem;margin:6px 0 4px;">${ICON[n]} ${NAME[n]} evaluación</h1>
      <p id="${A}-ev-sub${n}" style="color:#64748B;font-size:.95rem;margin-bottom:12px;"></p>
      <div id="${A}-ev-note${n}" class="feedback-box" style="text-align:center;margin-bottom:10px;">Los juegos de la ${NAME[n]} evaluación irán apareciendo aquí.</div>
      <div id="${A}-ev-list${n}"></div></div>`).join('') });
    const folders = [1, 2, 3].map(n => { const c = document.createElement('div'); c.className = 'academy-card'; c.id = `${A}-ev-card${n}`; c.setAttribute('onclick', `app.evOpen('${A}',${n})`);
      c.innerHTML = `<div class="academy-icon">${ICON[n]}</div><div><h3>${NAME[n]} evaluación</h3><p id="${A}-ev-st${n}"></p></div>`; return c; });
    let prev = menu.querySelector('p'); folders.forEach(c => { if (prev) prev.insertAdjacentElement('afterend', c); else menu.appendChild(c); prev = c; });
    cfg.place(menu, list);
    const refresh = () => { const c = cur(); [1, 2, 3].forEach(n => {
      $(`${A}-ev-card${n}`).style.display = n <= c ? '' : 'none';
      const t = n < c ? '✅ Evaluación cerrada · puedes repasar' : '▶ Evaluación en curso';
      $(`${A}-ev-st${n}`).textContent = t; $(`${A}-ev-sub${n}`).textContent = t;
      $(`${A}-ev-note${n}`).style.display = list(n).children.length > 1 ? 'none' : ''; }); };
    const showScreen = n => { document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden')); $(`screen-${A}-ev${n}`).classList.remove('hidden');
      document.body.classList.remove('santa-theme', 'letter-theme'); if (cfg.theme) document.body.classList.add(cfg.theme); window.scrollTo({ top: 0 }); if (app.updateSharedRewards) app.updateSharedRewards(); };
    areas[A] = { refresh, list, open(n) { refresh(); if (n > cur()) return; app._ev[A] = n; showScreen(n); } };
    const od = app[cfg.open].bind(app);
    app[cfg.open] = function () { const r = od.apply(app, arguments); refresh(); if (app._ev[A] && app._ev[A] <= cur() && !(cfg.busy && cfg.busy())) showScreen(app._ev[A]); return r; };
    if (cfg.enter && app[cfg.enter]) { const pe = app[cfg.enter].bind(app); app[cfg.enter] = function () { app._ev[A] = 0; const r = pe.apply(app, arguments); refresh(); return r; }; }
    const pg = app.goToAcademyMenu.bind(app);
    app.goToAcademyMenu = function () { app._ev[A] = 0; [1, 2, 3].forEach(n => $(`screen-${A}-ev${n}`).classList.add('hidden')); return pg.apply(app, arguments); };
    refresh();
  }

  // ---- Valle de los Dragones: todo lo que había va a la 1.ª ----
  area({ id: 'dr', menu: 'screen-dr-menu', open: 'openDragonMenu', enter: 'enterDragonAdventure', back: 'Volver al valle', theme: 'dragon-theme',
    place(menu, list) {
      Array.from(menu.children).filter(e => e.matches('.world-card,.academy-card') && e.getAttribute('onclick') && !/^dr-ev-card/.test(e.id)).forEach(e => {
        if ((e.getAttribute('onclick') || '').indexOf("exMenu('cono')") >= 0) e.setAttribute('onclick', "app.exEv('cono',1)"); list(1).appendChild(e); });
      if (!list(1).querySelector('[onclick*="exEv(\'cono\',1)"]')) list(1).appendChild(examCard('cono', 1));
      list(2).appendChild(examCard('cono', 2)); list(3).appendChild(examCard('cono', 3));
    } });

  // ---- Corral Matemático ----
  area({ id: 'ck', menu: 'screen-ck-menu', open: 'openChickMenu', enter: 'enterChickAdventure', back: 'Volver al corral',
    busy: () => !!app._door,
    place(menu, list) {
      const ex = byOc(menu, "exMenu('mates')"), calc = byOc(menu, "openDoor('calculo')"), tab = byOc(menu, "openDoor('tablas')"), eur = byOc(menu, "openDoor('euros')");
      if (ex) ex.setAttribute('onclick', "app.exEv('mates',1)");
      list(1).appendChild(ex || examCard('mates', 1));
      if (calc) list(1).appendChild(calc);
      if (tab) { list(1).appendChild(tab.cloneNode(true)); list(2).appendChild(tab); }
      if (eur) { list(1).appendChild(eur.cloneNode(true)); list(2).appendChild(eur); }
      list(2).appendChild(examCard('mates', 2)); list(3).appendChild(examCard('mates', 3));
    } });

  Object.assign(app, {
    evOpen(a, n) { if (areas[a]) areas[a].open(n); },
    evHome(a) { app._ev[a] = 0; if (a === 'ck') app.mathHome ? app.mathHome() : app.openChickMenu(); else app.openDragonMenu(); },
    evAdd(n, el, a) { a = a || 'dr'; if (el && areas[a]) { areas[a].list(n).appendChild(el); areas[a].refresh(); } }
  });
})();
