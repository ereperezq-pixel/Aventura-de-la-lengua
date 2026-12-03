/* Lengua (v3.4.0): verbos, tiempos verbales, palabras polisémicas y sílaba tónica. Datos en dat-lengua.js */
(function () {
  const $ = id => document.getElementById(id);
  const D = window.LG_DATA || {};
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const conf = o => { if (typeof confetti === 'function') { try { confetti(o); } catch (e) {} } };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  let L = null;

  const st = document.createElement('style');
  st.textContent = `.lg-box{background:#fff;border:3px solid #C7D2FE;border-radius:18px;padding:12px;margin:10px 0}
  .lg-q{font-size:1.1rem;font-weight:700;margin:6px 0 10px;line-height:1.45}.lg-sent{font-size:1.25rem;font-weight:700;text-align:center;margin:8px 0;line-height:1.5}
  .lg-opt{display:block;width:100%;text-align:left;margin:6px 0;padding:12px;border:3px solid #CBD5E1;border-radius:14px;background:#fff;font-size:1rem;font-family:inherit}
  .lg-inl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.lg-inl .lg-opt{width:auto;margin:0;text-align:center;font-size:1.15rem;font-weight:700}
  .lg-opt.ok{background:#DCFCE7;border-color:#16A34A}.lg-opt.bad{background:#FEE2E2;border-color:#DC2626}
  .lg-bar{display:flex;justify-content:space-between;font-weight:700;color:#64748B;font-size:.9rem}
  .lg-blank{display:inline-block;min-width:84px;border-bottom:3px solid #4F46E5;text-align:center;font-weight:800;color:#3730A3;cursor:pointer}.lg-blank.ok{color:#15803D;border-color:#16A34A}.lg-blank.bad{color:#B91C1C;border-color:#DC2626}
  .lg-chip{display:inline-block;margin:5px;padding:9px 13px;border:3px solid #A5B4FC;border-radius:14px;background:#EEF2FF;font-weight:700;font-size:1rem;font-family:inherit}.lg-chip.used{opacity:.3}`;
  document.head.appendChild(st);

  registrarSeccion({ pantallas: '<div id="screen-lg-play" class="hidden"></div>' });
  const hub = $('screen-lengua');
  const card = (e, t, p, fn) => `<div class="academy-card" onclick="${fn}"><div class="academy-icon">${e}</div><div><h3>${t}</h3><p>${p}</p></div></div>`;
  if (hub) hub.insertAdjacentHTML('beforeend', card('🧙', 'El Mago de los Verbos', 'Encuentra el verbo y di si es pasado, presente o futuro.', "app.lgMenu('verbos')") + card('🔀', 'Palabras con Doble Vida', 'Una palabra, varios significados: copa, planta, ojo…', "app.lgMenu('poli')") + card('🔔', 'La Sílaba Fuerte', 'Descubre la sílaba tónica de cada palabra.', "app.lgGame('silaba')"));
  [['verbo', 'El Mago de los Verbos · Encuentra el verbo', '🧙'], ['tiempos', 'El Mago de los Verbos · Pasado, presente y futuro', '⏳'], ['poli1', 'Doble Vida · ¿Qué significa aquí?', '🔀'], ['poli2', 'Doble Vida · Completa las frases', '✏️'], ['poli3', 'Doble Vida · Une el significado', '🔗'], ['poli4', 'Doble Vida · Detecta la palabra', '🔎'], ['silaba', 'La Sílaba Fuerte', '🔔']].forEach(g => {
    if (app.registerGame) app.registerGame({ id: 'lg-' + g[0], col: 'santa', name: g[1], icon: g[2], test: () => { const e = $('screen-lg-play'); return !!e && !e.classList.contains('hidden') && L && L.game === g[0]; } });
  });

  const showOnly = () => { document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden')); $('screen-lg-play').classList.remove('hidden'); document.body.classList.remove('dragon-theme', 'chick-theme'); document.body.classList.add('letter-theme'); window.scrollTo({ top: 0 }); };
  const back = fn => `<div style="display:flex;margin-bottom:6px;"><button class="btn btn-back" onclick="${fn}">⬅️ ${fn.indexOf('openLengua') >= 0 ? 'Volver' : 'Salir'}</button></div>`;
  const frame = (h, fn) => { $('screen-lg-play').innerHTML = back(fn || 'app.lgExit()') + h; };
  const good = () => { L.score++; app.awardSharedReward(1); };
  function end(extra) {
    const pass = L.total && L.score / L.total >= .8; let prize = '';
    if (pass) { prize = app.prizeBoxHtml(app.awardPrize('santa'), 'sp-santa'); conf({ particleCount: 110, spread: 80, origin: { y: .6 } }); }
    frame(`<div class="lg-box" style="text-align:center;"><div style="font-size:3rem;">${pass ? '🏆' : '💪'}</div><h2>${pass ? '¡Muy bien!' : '¡Buen intento!'}</h2><p style="font-size:1.1rem;">Has acertado <b>${L.score}</b> de <b>${L.total}</b>.</p>${extra || ''}${prize}<p style="color:#64748B;font-size:.9rem;">${pass ? '' : 'Con el 80% de aciertos consigues un premio. ¡Inténtalo otra vez!'}</p><button class="btn btn-primary" style="width:100%;margin:6px 0;" onclick="app.lgGame('${L.game}')">🔁 Jugar otra vez</button></div>`);
  }

  // ---------- motor de elegir ----------
  function choice() {
    const r = L.rounds[L.i];
    frame(`<div class="lg-bar"><span>Pregunta ${L.i + 1} de ${L.rounds.length}</span><span>⭐ ${L.score}</span></div><div class="lg-box">${r.pre || ''}<div class="lg-q">${r.q}</div><div id="lg-opts" class="${r.inl ? 'lg-inl' : ''}">${r.opts.map((o, k) => `<button class="lg-opt" onclick="app.lgPick(${k})">${esc(o.t)}</button>`).join('')}</div><div id="lg-fb"></div></div>`);
    L.lock = false;
  }
  const mk = (list, keep) => list.map(r => Object.assign({}, r, { opts: keep ? r.opts : sh(r.opts) }));
  Object.assign(app, {
    lgPick(k) {
      if (L.lock) return; L.lock = true; const r = L.rounds[L.i], bs = document.querySelectorAll('#lg-opts .lg-opt');
      bs.forEach((b, j) => { if (r.opts[j].ok) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
      const ok = r.opts[k].ok; if (ok) { good(); conf({ particleCount: 40, spread: 60, origin: { y: .7 } }); }
      $('lg-fb').innerHTML = `<div class="feedback-box ${ok ? 'feedback-correct' : 'feedback-wrong'}" style="margin-top:8px;"><b>${ok ? '¡Correcto! 🎉' : 'Casi…'}</b> ${r.why || ''}</div><button class="btn btn-primary" style="width:100%;margin-top:8px;" onclick="app.lgNext()">${L.i + 1 >= L.rounds.length ? 'Ver resultado' : 'Siguiente ➡️'}</button>`;
    },
    lgNext() { L.i++; if (L.i >= L.rounds.length) end(); else choice(); },
    lgExit() { const m = L && L.menu; L = null; if (m) app.lgMenu(m); else app.openLengua(); },
    lgMenu(m) {
      L = { game: 'menu' }; showOnly();
      const items = m === 'verbos' ? [['🔎', 'Encuentra el verbo', 'Toca la palabra que dice la acción.', 'verbo'], ['⏳', 'Pasado, presente o futuro', '¿Cuándo ocurre la acción?', 'tiempos']] : [['🔀', '¿Qué significa aquí?', 'Elige el significado según la frase.', 'poli1'], ['✏️', 'Completa las frases', 'Coloca cada palabra en su frase.', 'poli2'], ['🔗', 'Une el significado', 'Cada significado, con su palabra.', 'poli3'], ['🔎', 'Detecta la palabra', 'Toca la palabra con varios significados.', 'poli4']];
      $('screen-lg-play').innerHTML = back('app.openLengua()') + `<h1 style="font-size:1.6rem;margin:6px 0 10px;">${m === 'verbos' ? '🧙 El Mago de los Verbos' : '🔀 Palabras con Doble Vida'}</h1>` + items.map(i => card(i[0], i[1], i[2], `app.lgGame('${i[3]}','${m}')`)).join('');
    },
    lgGame(g, menu) { L = { game: g, i: 0, score: 0, menu: menu || (L && L.menu) || null }; showOnly(); GAME[g](); }
  });

  // ---------- juegos ----------
  const POLIW = () => Object.keys(D.POLI || {});
  const fill = (s, w) => esc(s).replace('___', `<b>${w}</b>`);
  const GAME = {
    verbo() {
      L.rounds = mk(sh(D.VERBOS).slice(0, 10).map(s => { const m = s.match(/\[([^\]]+)\]/), v = m[1], words = s.replace(/[\[\]]/g, '').split(' ').map(w => w.replace(/[.,]/g, '')); return { q: 'Toca el <b>verbo</b>: la palabra que dice lo que se hace.', opts: words.map(w => ({ t: w, ok: w === v })), inl: true, why: `El verbo es <b>${v}</b>: dice la acción.` }; }), true);
      L.total = L.rounds.length; choice();
    },
    tiempos() {
      const T = { P: 'Pasado', R: 'Presente', F: 'Futuro' }, all = D.TIEMPOS.map(x => x.split('|')), pick = [];
      ['P', 'R', 'F'].forEach(t => pick.push(...sh(all.filter(x => x[1] === t)).slice(0, t === 'R' ? 3 : 3)));
      pick.push(...sh(all.filter(x => !pick.includes(x))).slice(0, 1));
      L.rounds = mk(sh(pick).map(x => { const v = x[0].match(/\[([^\]]+)\]/)[1]; return { pre: `<div class="lg-sent">${esc(x[0]).replace(/\[([^\]]+)\]/, '<u><b>$1</b></u>')}</div>`, q: `El verbo <b>${v}</b> está en…`, opts: ['P', 'R', 'F'].map(k => ({ t: T[k], ok: k === x[1] })), why: `<b>${v}</b> es ${T[x[1]].toLowerCase()}.` }; }), true);
      L.total = L.rounds.length; choice();
    },
    poli1() {
      const out = [];
      POLIW().forEach(w => { [1, 2].forEach(j => D.POLI[w][j].forEach(s => out.push({ w, j, s }))); });
      L.rounds = mk(sh(out).slice(0, 10).map(o => { const P = D.POLI[o.w], defs = P[0], own = defs[o.j - 1], other = defs[2 - o.j], third = D.POLI[sh(POLIW().filter(x => x !== o.w))[0]][0][rnd(0, 1)]; return { pre: `<div class="lg-sent">«${fill(o.s, o.w)}»</div>`, q: `¿Qué significa <b>${o.w}</b> en esta frase?`, opts: [{ t: own, ok: true }, { t: other, ok: false }, { t: third, ok: false }], why: `Aquí <b>${o.w}</b> es: ${esc(own.toLowerCase())}` }; }));
      L.total = L.rounds.length; choice();
    },
    poli2() {
      const ws = sh(POLIW()).slice(0, 5); L.blanks = ws.map(w => { const j = rnd(1, 2), s = D.POLI[w][j][rnd(0, 1)]; return { a: w, s, v: null }; }); L.bank = sh(ws).map(w => ({ w, used: false })); L.total = 5; L.checked = false; L.rounds = [];
      frame(`<h2 style="margin:4px 0;">✏️ Completa las frases</h2><p style="color:#64748B;font-size:.9rem;">Toca una palabra para ponerla en el siguiente hueco. Toca un hueco para quitarla.</p><div class="lg-box" style="line-height:2.1;">${L.blanks.map((b, k) => `<div style="margin:8px 0;">${esc(b.s).replace('___', `<span class="lg-blank" id="lb${k}" onclick="app.lgUn(${k})">&nbsp;&nbsp;&nbsp;</span>`)}</div>`).join('')}</div><div id="lg-bank"></div><div id="lg-chk"></div>`); bank();
    },
    poli3() {
      const out = []; POLIW().forEach(w => D.POLI[w][0].forEach(d => out.push({ w, d })));
      L.rounds = mk(sh(out).slice(0, 10).map(o => ({ q: `¿Qué palabra tiene este significado?<br><span style="font-weight:600;">«${esc(o.d)}»</span>`, opts: [{ t: o.w, ok: true }].concat(sh(POLIW().filter(x => x !== o.w)).slice(0, 3).map(t => ({ t, ok: false }))), why: `<b>${o.w}</b>: ${esc(o.d.toLowerCase())}` })));
      L.total = L.rounds.length; choice();
    },
    poli4() {
      const out = []; POLIW().forEach(w => [1, 2].forEach(j => D.POLI[w][j].forEach(s => out.push({ w, s }))));
      L.rounds = mk(sh(out).slice(0, 10).map(o => { const txt = o.s.replace('___', o.w), words = txt.replace(/[.,¡!¿?]/g, '').split(' '), others = sh(words.filter(x => x.toLowerCase() !== o.w && x.length > 2)).slice(0, 3); return { pre: `<div class="lg-sent">«${esc(txt)}»</div>`, q: 'Toca la palabra que puede tener <b>varios significados</b>.', opts: words.filter(x => x.toLowerCase() === o.w || others.includes(x)).filter((x, i, a) => a.indexOf(x) === i).map(x => ({ t: x, ok: x.toLowerCase() === o.w })), inl: true, why: `<b>${o.w}</b> tiene varios significados: ${esc(D.POLI[o.w][0][0].toLowerCase())} ${esc(D.POLI[o.w][0][1].toLowerCase())}` }; }), true);
      L.total = L.rounds.length; choice();
    },
    silaba() {
      L.rounds = mk(sh(D.SILABAS).slice(0, 10).map(w => { const sy = w.split('-'), idx = sy.findIndex(s => /[A-ZÁÉÍÓÚ]/.test(s)), low = sy.map(s => s.toLowerCase()); return { q: `Toca la <b>sílaba tónica</b> (la que suena más fuerte) de:<div class="lg-sent" style="font-size:1.6rem;">${low.join('')}</div>`, opts: low.map((s, k) => ({ t: s, ok: k === idx })), inl: true, why: `En <b>${low.join('-')}</b> la sílaba tónica es <b>${low[idx].toUpperCase()}</b>.` }; }), true);
      L.total = L.rounds.length; choice();
    }
  };

  // --- completar frases (huecos) ---
  function bank() {
    $('lg-bank').innerHTML = L.bank.map((b, i) => `<button class="lg-chip ${b.used ? 'used' : ''}" onclick="app.lgFill(${i})">${esc(b.w)}</button>`).join('');
    L.blanks.forEach((b, k) => { const e = $('lb' + k); e.textContent = b.v || '   '; e.className = 'lg-blank' + (L.checked ? (b.v === b.a ? ' ok' : ' bad') : ''); });
    $('lg-chk').innerHTML = !L.checked && L.blanks.every(b => b.v) ? '<button class="btn btn-primary" style="width:100%;margin-top:10px;" onclick="app.lgCheck()">✅ Comprobar</button>' : '';
  }
  Object.assign(app, {
    lgFill(i) { if (L.checked || L.bank[i].used) return; const k = L.blanks.findIndex(b => !b.v); if (k < 0) return; L.blanks[k].v = L.bank[i].w; L.blanks[k].bi = i; L.bank[i].used = true; bank(); },
    lgUn(k) { if (L.checked || !L.blanks[k].v) return; L.bank[L.blanks[k].bi].used = false; L.blanks[k].v = null; bank(); },
    lgCheck() { L.checked = true; L.blanks.forEach(b => { if (b.v === b.a) good(); }); bank(); const w = L.blanks.filter(b => b.v !== b.a); $('lg-chk').innerHTML = `<div class="feedback-box ${w.length ? 'feedback-wrong' : 'feedback-correct'}" style="margin-top:10px;">${w.length ? 'Las palabras correctas eran: <b>' + w.map(b => esc(b.a)).join(', ') + '</b>.' : '¡Todas correctas! 🎉'}</div><button class="btn btn-primary" style="width:100%;margin-top:8px;" onclick="app.lgEnd()">Ver resultado</button>`; },
    lgEnd() { end(); }
  });

  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { const e = $('screen-lg-play'); if (e) e.classList.add('hidden'); return prev.apply(app, arguments); };
})();
