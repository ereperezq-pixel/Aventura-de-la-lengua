/* Reorganización de menús (v3.0.0): 3 asignaturas + Mi mochila. Mueve las tarjetas ya existentes (no cambia ningún juego). */
(function () {
  const $ = id => document.getElementById(id);
  const all = (s, r) => Array.from((r || document).querySelectorAll(s));
  const byClick = (root, txt) => all('[onclick]', root).find(e => (e.getAttribute('onclick') || '').indexOf(txt) >= 0);
  const css = document.createElement('style');
  css.textContent = '.mn-hide{display:none !important}.mn-note{margin-top:12px;color:#64748B;font-size:.9rem;text-align:center}';
  document.head.appendChild(css);

  // ---- pantallas nuevas ----
  const back = (fn, txt) => `<div style="display:flex;justify-content:flex-start;margin-bottom:8px;"><button class="btn btn-back" onclick="${fn}">${txt}</button></div>`;
  registrarSeccion({ pantallas: `
    <div id="screen-mochila" class="hidden">
      <button class="back-academy" onclick="app.menuHome()">🦉 Volver a la Academia del Búho</button>
      <h1 style="font-size:1.7rem;margin:6px 0 4px;color:#4338CA;">🎒 Mi mochila</h1>
      <p style="color:#64748B;font-size:.95rem;margin-bottom:14px;">Tus premios, tus dibujos, tus vales y el libro de Nublo.</p>
      <div id="mn-mochila-list"></div>
    </div>
    <div id="screen-mt-tablas" class="hidden">${back('app.mathHome()', '⬅️ Volver al corral')}
      <h1 style="font-size:1.6rem;margin:6px 0 4px;">🍳 Las Tablas</h1><p style="color:#64748B;font-size:.95rem;margin-bottom:12px;">Multiplicar con los pollitos.</p><div id="mn-tablas-list"></div></div>
    <div id="screen-mt-calculo" class="hidden">${back('app.mathHome()', '⬅️ Volver al corral')}
      <h1 style="font-size:1.6rem;margin:6px 0 4px;">🧮 Cálculo</h1><p style="color:#64748B;font-size:.95rem;margin-bottom:12px;">Números, sumas y restas.</p><div id="mn-calculo-list"></div></div>
    <div id="screen-mt-euros" class="hidden">${back('app.mathHome()', '⬅️ Volver al corral')}
      <h1 style="font-size:1.6rem;margin:6px 0 4px;">💶 Euros</h1><p style="color:#64748B;font-size:.95rem;margin-bottom:12px;">Billetes, monedas y compras.</p>
      <div class="feedback-box" style="text-align:center;">🛒 ¡El mercado se está preparando! Muy pronto podrás contar dinero y hacer compras.</div></div>` });

  const card = (icon, title, text, click) => `<div class="academy-card" onclick="${click}"><div class="academy-icon">${icon}</div><div><h3>${title}</h3><p>${text}</p></div></div>`;
  const move = (el, dest) => { if (el && dest) dest.appendChild(el); };

  // ---- Mi mochila: mueve Galería, Arts, Vales y el libro de Nublo ----
  const acad = $('screen-academy'), moc = $('mn-mochila-list');
  const cGal = byClick(acad, 'openChickGallery'), cArts = byClick(acad, 'openArts'), cVales = byClick(acad, 'openVales');
  const cLibro = byClick($('screen-lengua'), 'openLibro');
  [cLibro, cGal, cArts, cVales].forEach(e => move(e, moc));
  [cGal, cArts, cVales].forEach(e => e && e.classList.remove('mn-hide'));
  const cSoon = byClick(acad, 'showComingSoon'); if (cSoon) cSoon.classList.add('mn-hide');
  const note = $('coming-soon-note'); if (note) note.classList.add('mn-hide');
  // fuera del menú principal: Liga y Papá Noel (siguen dentro de Lengua)
  ['enterOrthographyAdventure', 'enterSantaAdventure'].forEach(n => { const e = byClick(acad, n); if (e) e.classList.add('mn-hide'); });
  if (cGal) { const b = cGal.querySelector('.ck-badge'); }
  const mochilaCard = document.createElement('div');
  mochilaCard.className = 'academy-card'; mochilaCard.setAttribute('onclick', 'app.openMochila()');
  mochilaCard.innerHTML = '<div class="academy-icon">🎒</div><div><h3>Mi mochila</h3><p>Premios, dibujos, vales y el libro de Nublo.</p></div>';
  const dr = byClick(acad, 'enterDragonAdventure');
  if (dr) dr.insertAdjacentElement('afterend', mochilaCard); else acad.appendChild(mochilaCard);

  // ---- Mates: 3 puertas ----
  const ck = $('screen-ck-menu');
  move(byClick(ck, 'openKitchen') || byClick(ck, "startChickGame('mult')"), $('mn-tablas-list'));
  move(byClick(ck, 'openChickNumbers'), $('mn-calculo-list'));
  move(byClick(ck, 'openAbnMenu'), $('mn-calculo-list'));
  const gal2 = byClick(ck, 'openChickGallery'); if (gal2) gal2.classList.add('mn-hide');
  const soon2 = $('ck-soon-note'); if (soon2) soon2.classList.add('mn-hide');
  const doors = document.createElement('div');
  doors.innerHTML = card('🍳', 'Las Tablas', 'La Cocina de las Tablas: multiplica con el método de los pollitos.', "app.openDoor('tablas')") +
    card('🧮', 'Cálculo', 'El Cohete de los Números y el Cuaderno ABN (con Modo competición).', "app.openDoor('calculo')") +
    card('💶', 'Euros', 'Billetes, monedas y compras. ¡Muy pronto!', "app.openDoor('euros')");
  const gm = ck.querySelector('p'); (gm || ck.querySelector('h1')).insertAdjacentElement('afterend', doors);

  // ---- Lengua: nombre nuevo del reto de Papá Noel ----
  all('h1,h2,h3').forEach(h => {
    if (h.textContent.indexOf('Reto de Papá Noel') >= 0) {
      h.innerHTML = h.innerHTML.replace('¡El Reto de Papá Noel!', '¡El Taller de las Palabras Mágicas!').replace('El Reto de Papá Noel', 'El Taller de las Palabras Mágicas').replace('Reto de Papá Noel', 'El Taller de las Palabras Mágicas').replace('🎄', '🪄').replace('🎄', '🪄');
    }
  });
  all('.academy-card[onclick*="enterSantaAdventure"]').forEach(c => {
    const ic = c.querySelector('.academy-icon'); if (ic) ic.textContent = '🪄';
    const p = c.querySelector('p'); if (p) p.textContent = 'Sujeto y predicado, sinónimos y antónimos. ¡Una aventura de magia con las palabras!';
  });

  // ---- navegación ----
  const showOnly = id => { all('[id^="screen-"]').forEach(e => e.classList.add('hidden')); $(id).classList.remove('hidden'); document.body.classList.remove('santa-theme', 'letter-theme', 'dragon-theme'); window.scrollTo({ top: 0 }); };
  app._ret = null;
  const homeBtn = (id) => { const b = all('.back-academy', $(id))[0]; if (b) b.setAttribute('onclick', 'app.menuHome()'); };
  homeBtn('screen-lengua'); homeBtn('screen-ck-menu');
  Object.assign(app, {
    openMochila() { showOnly('screen-mochila'); app._ret = null; },
    openDoor(d) { showOnly('screen-mt-' + d); app._door = d; },
    mathHome() { app._door = null; app._ret = null; app.openChickMenu(); },
    menuHome() { app._ret = null; app._door = null; app.goToAcademyMenu(); }
  });
  // al abrir un juego desde una "puerta" o la mochila, recordamos a dónde volver
  const mark = (rootId, fn) => { const r = $(rootId); if (r) r.addEventListener('click', e => { if (e.target.closest('.academy-card,.world-card')) app._ret = fn; }, true); };
  mark('screen-mochila', () => app.openMochila());
  mark('screen-lengua', () => app.openLengua());
  ['tablas', 'calculo'].forEach(d => mark('screen-mt-' + d, () => app.openDoor(d)));
  // goToAcademyMenu devuelve a la mochila / Lengua si veníamos de ahí
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () {
    const r = prev.apply(app, arguments);
    ['screen-mochila', 'screen-mt-tablas', 'screen-mt-calculo', 'screen-mt-euros'].forEach(id => $(id).classList.add('hidden'));
    if (app._ret) { const f = app._ret; app._ret = null; f(); }
    return r;
  };
  // volver al corral desde un juego de Mates → a su puerta
  const pcm = app.openChickMenu.bind(app);
  app.openChickMenu = function () {
    const r = pcm.apply(app, arguments);
    if (app._door && app._door !== 'x') { const d = app._door; app.openDoor(d); }
    return r;
  };
  const pea = app.enterChickAdventure.bind(app);
  app.enterChickAdventure = function () { app._door = null; return pea.apply(app, arguments); };
  const ps = app.showAdventures.bind(app);
  app.showAdventures = function () { app._ret = null; app._door = null; return ps.apply(app, arguments); };
})();
