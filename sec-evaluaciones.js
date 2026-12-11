/* Evaluaciones en el Valle de los Dragones (v3.18.0): carpetas "1.ª / 2.ª / 3.ª evaluación".
   La 1.ª recoge las tarjetas que ya había en el valle (Modo examen + secciones). Una carpeta solo se ve cuando la evaluación
   está en curso o ya cerrada: usa la misma evaluación en curso que el Modo examen (owl_academy_exam_v1.cur, se cambia con la clave de papás).
   Para meter una sección nueva en una carpeta: app.evAdd(2, tarjeta). Cargar DESPUÉS de sec-examen.js. */
(function () {
  const $ = id => document.getElementById(id);
  const menu = $('screen-dr-menu'); if (!menu || !app.openDragonMenu) return;
  const cur = () => { try { return Math.max(1, Math.min(3, +(JSON.parse(localStorage.getItem('owl_academy_exam_v1') || '{}').cur) || 1)); } catch (e) { return 1; } };
  const NAME = ['', '1.ª', '2.ª', '3.ª'], ICON = ['', '📗', '📘', '📙'];
  registrarSeccion({ pantallas: [1, 2, 3].map(n => `<div id="screen-dr-ev${n}" class="hidden">
    <div style="display:flex;justify-content:flex-start;margin-bottom:6px;"><button class="btn btn-back" onclick="app.evHome()">⬅️ Volver al valle</button></div>
    <h1 style="font-size:1.6rem;margin:6px 0 4px;">${ICON[n]} ${NAME[n]} evaluación</h1>
    <p id="dr-ev-sub${n}" style="color:#64748B;font-size:.95rem;margin-bottom:12px;"></p>
    <div id="dr-ev-note${n}" class="feedback-box" style="text-align:center;margin-bottom:10px;">Los juegos de la ${NAME[n]} evaluación irán apareciendo aquí.</div>
    <div id="dr-ev-list${n}"></div></div>`).join('') });

  // tarjetas de carpeta en el valle
  const folders = [1, 2, 3].map(n => {
    const c = document.createElement('div'); c.className = 'academy-card'; c.id = 'dr-ev-card' + n; c.setAttribute('onclick', `app.evOpen(${n})`);
    c.innerHTML = `<div class="academy-icon">${ICON[n]}</div><div><h3>${NAME[n]} evaluación</h3><p id="dr-ev-st${n}"></p></div>`; return c;
  });
  const anchor = menu.querySelector('p');
  let prev = anchor; folders.forEach(c => { if (prev) prev.insertAdjacentElement('afterend', c); else menu.appendChild(c); prev = c; });

  // examen de cada evaluación + las tarjetas que ya existían van a la 1.ª
  const list = n => $('dr-ev-list' + n);
  const examCard = n => { const d = document.createElement('div'); d.className = 'academy-card'; d.setAttribute('onclick', `app.exEv('cono',${n})`);
    d.innerHTML = `<div class="academy-icon">📝</div><div><h3>Modo examen</h3><p>Examen de la ${NAME[n]} evaluación: 15 preguntas por modelo.</p></div>`; return d; };
  Array.from(menu.children).filter(e => !e.id || e.id.indexOf('dr-ev-card') !== 0).filter(e => e.matches('.world-card,.academy-card') && e.getAttribute('onclick')).forEach(e => {
    const oc = e.getAttribute('onclick') || ''; if (oc.indexOf("exMenu('cono')") >= 0) e.setAttribute('onclick', "app.exEv('cono',1)");
    list(1).appendChild(e);
  });
  if (!list(1).querySelector('[onclick*="exEv(\'cono\',1)"]')) list(1).appendChild(examCard(1));
  list(2).appendChild(examCard(2)); list(3).appendChild(examCard(3));

  function refresh() {
    const c = cur();
    [1, 2, 3].forEach(n => {
      const card = $('dr-ev-card' + n); card.style.display = n <= c ? '' : 'none';
      const t = n < c ? '✅ Evaluación cerrada · puedes repasar' : '▶ Evaluación en curso';
      $('dr-ev-st' + n).textContent = t; $('dr-ev-sub' + n).textContent = t;
      $('dr-ev-note' + n).style.display = list(n).children.length > 1 ? 'none' : '';
    });
  }
  const showScreen = n => {
    document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden'));
    $('screen-dr-ev' + n).classList.remove('hidden');
    document.body.classList.remove('santa-theme', 'letter-theme'); document.body.classList.add('dragon-theme'); window.scrollTo({ top: 0 });
    if (app.updateSharedRewards) app.updateSharedRewards();
  };
  app._evRet = null;
  Object.assign(app, {
    evOpen(n) { refresh(); if (n > cur()) return; app._evRet = n; showScreen(n); },
    evHome() { app._evRet = null; app.openDragonMenu(); },
    evAdd(n, el) { if (el && list(n)) { list(n).appendChild(el); refresh(); } }
  });
  // al volver de un juego/sección del valle, regresamos a la carpeta en la que estábamos
  const od = app.openDragonMenu.bind(app);
  app.openDragonMenu = function () { const r = od.apply(app, arguments); refresh(); if (app._evRet && app._evRet <= cur()) showScreen(app._evRet); return r; };
  if (app.enterDragonAdventure) { const pe = app.enterDragonAdventure.bind(app); app.enterDragonAdventure = function () { app._evRet = null; const r = pe.apply(app, arguments); refresh(); return r; }; }
  const pg = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { app._evRet = null; [1, 2, 3].forEach(n => $('screen-dr-ev' + n).classList.add('hidden')); return pg.apply(app, arguments); };
  refresh();
})();
