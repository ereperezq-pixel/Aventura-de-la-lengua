/* Valle de los Dragones (v3.3.0): Huesos y Músculos se unen en "La Cueva del Dragón Doctor". Los 5 grupos de vertebrados viven en Vertebrados e Invertebrados. */
(function () {
  const $ = id => document.getElementById(id);
  const byClick = (root, t) => Array.from(root.querySelectorAll('[onclick]')).find(e => (e.getAttribute('onclick') || '').indexOf(t) >= 0);
  registrarSeccion({ pantallas: `<div id="screen-dr-body-menu" class="hidden">
    <div style="display:flex;justify-content:flex-start;margin-bottom:6px;"><button class="btn btn-back" onclick="app.openDragonMenu()">⬅️ Volver al valle</button></div>
    <img class="ck-mascot" data-dragon="12" alt="Dragón doctor">
    <h1 style="font-size:1.6rem;margin:6px 0 4px;">🩺 La Cueva del Dragón Doctor</h1>
    <p style="color:#64748B;font-size:.95rem;margin-bottom:16px;">Aprende cómo es tu cuerpo por dentro: ¡huesos y músculos!</p>
    <div id="dr-body-list"></div></div>` });
  const menu = $('screen-dr-menu'), bone = byClick(menu, 'startBoneGame'), musc = byClick(menu, 'startMuscleGame'), list = $('dr-body-list');
  if (bone && list) {
    const card = document.createElement('div'); card.className = 'world-card'; card.setAttribute('onclick', 'app.openBodyMenu()');
    card.innerHTML = '<img class="ck-thumb" data-dragon="12" alt="Dragón doctor"><div><h3>🩺 La Cueva del Dragón Doctor</h3><p style="color:#64748B;font-size:.85rem;">El cuerpo humano · huesos y músculos</p></div>';
    bone.insertAdjacentElement('beforebegin', card);
    list.appendChild(bone); if (musc) list.appendChild(musc);
    // las imágenes de dragón de tarjetas nuevas
    const src = document.querySelector('#screen-dr-vert-menu img[data-dragon="12"]'); if (src && src.src) { card.querySelector('img').src = src.src; const m = document.querySelector('#screen-dr-body-menu img.ck-mascot'); if (m) m.src = src.src; }
  }
  const hide = () => document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden'));
  app.openBodyMenu = function () { hide(); $('screen-dr-body-menu').classList.remove('hidden'); document.body.classList.remove('santa-theme', 'letter-theme'); document.body.classList.add('dragon-theme'); window.scrollTo({ top: 0 }); if (app.updateSharedRewards) app.updateSharedRewards(); };
  // al salir de un juego, volver a su menú
  const bf = app.backFromGame && app.backFromGame.bind(app);
  if (bf) app.backFromGame = function () { const k = app.dr && app.dr.kind; if (k === 'bone' || k === 'musc') return app.openBodyMenu(); if (k === 'vert') return app.openVertMenu(); return bf.apply(app, arguments); };
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { $('screen-dr-body-menu').classList.add('hidden'); return prev.apply(app, arguments); };
})();
