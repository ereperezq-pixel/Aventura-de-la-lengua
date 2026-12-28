/* Mates (v3.2.0): práctica por tabla, reto de 60 s (10 niveles), emparejar, doble/mitad/triple y euros. */
(function () {
  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const conf = o => { if (typeof confetti === 'function') { try { confetti(o); } catch (e) {} } };
  const eur = c => { const e = Math.floor(c / 100), r = c % 100; return e + (r ? ',' + String(r).padStart(2, '0') : '') + ' €'; };
  const BEST = 'owl_academy_reto60_v1';
  const rdB = () => { try { return JSON.parse(localStorage.getItem(BEST) || '{}') || {}; } catch (e) { return {}; } };
  const wrB = o => { try { localStorage.setItem(BEST, JSON.stringify(o)); } catch (e) {} };
  let X = null, timer = null;

  // ---------- estilos ----------
  const st = document.createElement('style');
  st.textContent = `.mx-box{background:#fff;border:3px solid #FCD34D;border-radius:18px;padding:12px;margin:10px 0;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .mx-q{font-size:2rem;font-weight:800;text-align:center;margin:8px 0}.mx-disp{font-size:2rem;font-weight:800;text-align:center;border:3px solid #CBD5E1;border-radius:14px;padding:6px;min-height:3rem;background:#F8FAFC;margin:6px 0}
  .mx-kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mx-kp button{padding:14px 0;font-size:1.5rem;font-weight:800;border:3px solid #CBD5E1;border-radius:14px;background:#fff;font-family:inherit}.mx-kp button:active{background:#FEF3C7}
  .mx-bar{height:14px;background:#E2E8F0;border-radius:8px;overflow:hidden;margin:6px 0}.mx-bar i{display:block;height:100%;background:linear-gradient(90deg,#22C55E,#F59E0B);width:100%}
  .mx-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.mx-grid button{padding:14px 0;font-size:1.3rem;font-weight:800;border:3px solid #FCD34D;border-radius:14px;background:#FFFBEB;font-family:inherit}
  .mx-lv{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.mx-lv button{padding:10px 0;font-size:1.1rem;font-weight:800;border:3px solid #A5B4FC;border-radius:12px;background:#EEF2FF;font-family:inherit}.mx-lv small{display:block;font-size:.65rem;font-weight:700;color:#B45309}
  .mx-bad{animation:mxsh .3s}@keyframes mxsh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  .mx-money{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:8px 0}.mx-money svg{height:54px;width:auto}.mx-tray svg{height:58px;cursor:pointer}
  .mx-opt{display:block;width:100%;text-align:center;margin:6px 0;padding:12px;border:3px solid #CBD5E1;border-radius:14px;background:#fff;font-size:1.1rem;font-weight:700;font-family:inherit}.mx-opt.ok{background:#DCFCE7;border-color:#16A34A}.mx-opt.bad{background:#FEE2E2;border-color:#DC2626}
  .mx-pairs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mx-pairs button{padding:12px 4px;border:3px solid #CBD5E1;border-radius:12px;background:#fff;font-size:1.15rem;font-weight:800;font-family:inherit}.mx-pairs button.sel{border-color:#7C3AED;background:#EDE9FE}.mx-pairs button.done{background:#DCFCE7;border-color:#16A34A;opacity:.8}`;
  document.head.appendChild(st);

  // ---------- pantalla y tarjetas ----------
  registrarSeccion({ pantallas: '<div id="screen-mx-play" class="hidden"></div>' });
  const card = (e, t, p, fn) => `<div class="academy-card" onclick="${fn}"><div class="academy-icon">${e}</div><div><h3>${t}</h3><p>${p}</p></div></div>`;
  const put = (id, html) => { const l = $(id); if (l) l.insertAdjacentHTML('beforeend', html); };
  put('mn-tablas-list', card('🎯', 'Practica una tabla', 'Elige la tabla del 1 al 12 y respóndela.', "app.mxGame('tabla')") + card('⏱️', 'Reto de 60 segundos', '10 niveles: ¡cuántas puedes hacer en un minuto!', "app.mxGame('reto')") + card('🔗', 'Empareja las multiplicaciones', 'Une cada operación con su resultado.', "app.mxGame('pares')"));
  put('mn-calculo-list', card('✖️', 'Doble, mitad y triple', 'Cálculo mental con tres retos.', "app.mxGame('dmt')"));
  const eu = $('screen-mt-euros'); if (eu) { const fb = eu.querySelector('.feedback-box'); if (fb) fb.remove(); eu.insertAdjacentHTML('beforeend', '<div id="mn-euros-list">' + card('🪙', 'Cuenta el dinero', 'Suma los billetes y las monedas.', "app.mxGame('cuenta')") + card('🛍️', 'Paga el precio', 'Elige billetes y monedas para pagar justo.', "app.mxGame('paga')") + card('🤔', '¿Me alcanza?', 'Decide si el dinero llega para comprar.', "app.mxGame('alcanza')") + '</div>'); }

  // diplomas
  [['tabla', 'Practica una tabla', '🎯'], ['reto', 'Reto de 60 segundos', '⏱️'], ['pares', 'Empareja las multiplicaciones', '🔗'], ['dmt', 'Doble, mitad y triple', '✖️'], ['cuenta', 'Euros · Cuenta el dinero', '🪙'], ['paga', 'Euros · Paga el precio', '🛍️'], ['alcanza', 'Euros · ¿Me alcanza?', '🤔']].forEach(g => {
    if (app.registerGame) app.registerGame({ id: 'mx-' + g[0], col: 'chicks', name: g[1], icon: g[2], test: () => { const e = $('screen-mx-play'); return !!e && !e.classList.contains('hidden') && X && X.game === g[0]; } });
  });

  // ---------- utilidades ----------
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const showOnly = () => { document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden')); $('screen-mx-play').classList.remove('hidden'); document.body.classList.remove('santa-theme', 'letter-theme', 'dragon-theme'); document.body.classList.add('chick-theme'); window.scrollTo({ top: 0 }); };
  const door = () => (X && X.door) || app._door || 'tablas';
  const back = () => `<div style="display:flex;margin-bottom:6px;"><button class="btn btn-back" onclick="app.mxExit()">⬅️ Salir</button></div>`;
  const frame = h => { $('screen-mx-play').innerHTML = back() + h; };
  const good = () => { X.score++; app.awardSharedReward(1); };
  function end(extra, need) {
    stop(); const pct = X.total ? X.score / X.total : 0, pass = need !== undefined ? X.score >= need : pct >= .8;
    let prize = ''; if (pass) { prize = app.prizeBoxHtml(app.awardPrize('chicks')); conf({ particleCount: 110, spread: 80, origin: { y: .6 } }); }
    frame(`<div class="mx-box" style="text-align:center;"><div style="font-size:3rem;">${pass ? '🏆' : '💪'}</div><h2>${pass ? '¡Muy bien!' : '¡Buen intento!'}</h2><p style="font-size:1.1rem;">Aciertos: <b>${X.score}</b>${X.total ? ' de <b>' + X.total + '</b>' : ''}</p>${extra || ''}${prize}<button class="btn btn-primary" style="width:100%;margin:6px 0;" onclick="app.mxGame('${X.game}')">🔁 Otra vez</button><button class="btn" style="width:100%;margin:4px 0;" onclick="app.mxExit()">⬅️ Volver</button></div>`);
  }
  // teclado numérico
  const kpHtml = comma => `<div class="mx-disp" id="mx-disp">&nbsp;</div><div class="mx-kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="app.mxKey('${n}')">${n}</button>`).join('')}<button onclick="app.mxKey('${comma ? ',' : 'c'}')">${comma ? ',' : '🧹'}</button><button onclick="app.mxKey('0')">0</button><button onclick="app.mxKey('b')">⌫</button></div><button class="btn btn-primary" style="width:100%;margin-top:8px;font-size:1.2rem;" onclick="app.mxKey('ok')">✔️ Comprobar</button>`;
  const num = s => Number(String(s).replace(',', '.'));

  // ---------- generadores de preguntas ----------
  const mult = (a, b) => ({ q: `${a} × ${b} = ?`, a: a * b });
  function levelQ(L) {
    const T = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10], [1, 10]];
    if (L <= 6) { const t = T[L - 1], a = rnd(t[0], t[1]), b = rnd(1, 10); return Math.random() < .5 ? mult(a, b) : mult(b, a); }
    const R = { 7: [11, 20, 2, 2], 8: [11, 30, 3, 4], 9: [11, 50, 5, 7], 10: [11, 99, 2, 9] }[L], a = rnd(R[0], R[1]), b = rnd(R[2], R[3]); return mult(a, b);
  }
  const GOAL = [12, 12, 12, 10, 10, 10, 8, 7, 6, 5];
  function dmtQ(L) {
    const k = rnd(0, 2), M = [20, 100, 500][L - 1];
    if (k === 0) { const n = rnd(2, M); return { q: `El <b>doble</b> de ${n} es…`, a: n * 2 }; }
    if (k === 1) { const n = rnd(1, M / 2) * 2; return { q: `La <b>mitad</b> de ${n} es…`, a: n / 2 }; }
    const n = rnd(2, Math.min(M, L === 3 ? 300 : M)); return { q: `El <b>triple</b> de ${n} es…`, a: n * 3 };
  }

  // ---------- juego con teclado (tabla, reto, dmt, cuenta) ----------
  function qUI() {
    const q = X.list[X.i];
    frame(`<div style="display:flex;justify-content:space-between;font-weight:700;color:#64748B;"><span>${X.timed ? '' : 'Pregunta ' + (X.i + 1) + ' de ' + X.list.length}</span><span id="mx-sc">⭐ ${X.score}</span></div>${X.timed ? '<div class="mx-bar"><i id="mx-tb"></i></div>' : ''}<div class="mx-box">${q.pre || ''}<div class="mx-q">${q.q}</div><div id="mx-fb" style="min-height:1.6rem;text-align:center;font-weight:700;"></div>${kpHtml(!!q.comma)}</div>`);
    X.buf = ''; X.lock = false;
  }
  const disp = () => { const d = $('mx-disp'); if (d) d.innerHTML = esc(X.buf) || '&nbsp;'; };
  Object.assign(app, {
    mxKey(k) {
      if (!X || X.lock) return; const q = X.list[X.i];
      if (k === 'ok') {
        if (!X.buf) return; X.lock = true; const ok = Math.abs(num(X.buf) - q.a) < 0.001;
        if (ok) { good(); const s = $('mx-sc'); if (s) s.textContent = '⭐ ' + X.score; }
        if (X.timed) { X.n++; if (!ok) { const m = document.querySelector('.mx-q'); if (m) m.classList.add('mx-bad'); } window.setTimeout(() => app.mxNext(), ok ? 120 : 350); return; }
        $('mx-fb').innerHTML = ok ? '<span style="color:#15803D;">¡Correcto! 🎉</span>' : `<span style="color:#B91C1C;">Era ${String(q.a).replace('.', ',')}</span> <button class="btn btn-primary" onclick="app.mxNext()">Siguiente ➡️</button>`;
        if (ok) window.setTimeout(() => app.mxNext(), 700); return;
      }
      if (k === 'b' || k === 'c') X.buf = k === 'c' ? '' : X.buf.slice(0, -1);
      else if (k === ',') { if (X.buf && X.buf.indexOf(',') < 0) X.buf += ','; }
      else if (X.buf.length < 7) X.buf += k;
      disp();
    },
    mxNext() {
      if (X.timed) { X.i++; X.list.push(X.gen()); qUI(); return; }
      X.i++; if (X.i >= X.list.length) return end(); qUI();
    },
    mxExit() { stop(); const d = door(); X = null; app.openDoor(d); },
    mxGame(g) {
      stop(); const prevDoor = app._door; X = { game: g, door: prevDoor || (['cuenta', 'paga', 'alcanza'].includes(g) ? 'euros' : g === 'dmt' ? 'calculo' : 'tablas'), score: 0, i: 0 }; showOnly(); MENU[g]();
    },
    mxStart(arg) { START[X.game](arg); }
  });

  // ---------- menús de nivel ----------
  const lvBtns = (n, f, labels) => `<div class="mx-lv">${Array.from({ length: n }, (_, i) => `<button onclick="app.mxStart(${i + 1})">${i + 1}${labels ? `<small>${labels(i)}</small>` : ''}</button>`).join('')}</div>`;
  const MENU = {
    tabla() { frame(`<h2 style="margin:4px 0;">🎯 Practica una tabla</h2><p style="color:#64748B;">¿Qué tabla quieres practicar?</p><div class="mx-box"><div class="mx-grid">${Array.from({ length: 12 }, (_, i) => `<button onclick="app.mxStart(${i + 1})">${i + 1}</button>`).join('')}</div></div>`); },
    reto() { const b = rdB(); frame(`<h2 style="margin:4px 0;">⏱️ Reto de 60 segundos</h2><p style="color:#64748B;">Cuantas más aciertes en un minuto, ¡mejor! Elige el nivel (1 fácil · 10 difícil).</p><div class="mx-box">${lvBtns(10, 0, i => b[i + 1] ? '🏅' + b[i + 1] : '')}</div><p style="font-size:.85rem;color:#64748B;">Niveles 1-5: tablas por grupos · 6: todas las tablas · 7-10: números de 2 cifras por 1 cifra.</p>`); },
    pares() { frame(`<h2 style="margin:4px 0;">🔗 Empareja</h2><p style="color:#64748B;">Une cada multiplicación con su resultado.</p><div class="mx-box"><button class="mx-opt" onclick="app.mxStart(1)">⭐ Tablas del 1 al 5</button><button class="mx-opt" onclick="app.mxStart(2)">⭐⭐ Tablas del 6 al 10</button><button class="mx-opt" onclick="app.mxStart(3)">⭐⭐⭐ Todas mezcladas</button></div>`); },
    dmt() { frame(`<h2 style="margin:4px 0;">✖️ Doble, mitad y triple</h2><p style="color:#64748B;">Calcula de cabeza.</p><div class="mx-box"><button class="mx-opt" onclick="app.mxStart(1)">⭐ Números hasta 20</button><button class="mx-opt" onclick="app.mxStart(2)">⭐⭐ Números hasta 100</button><button class="mx-opt" onclick="app.mxStart(3)">⭐⭐⭐ Números hasta 500</button></div>`); },
    cuenta() { frame(`<h2 style="margin:4px 0;">🪙 Cuenta el dinero</h2><div class="mx-box"><button class="mx-opt" onclick="app.mxStart(1)">⭐ Billetes y monedas de euro</button><button class="mx-opt" onclick="app.mxStart(2)">⭐⭐ Con céntimos</button></div>`); },
    paga() { frame(`<h2 style="margin:4px 0;">🛍️ Paga el precio</h2><div class="mx-box"><button class="mx-opt" onclick="app.mxStart(1)">⭐ Precios en euros</button><button class="mx-opt" onclick="app.mxStart(2)">⭐⭐ Con céntimos</button></div>`); },
    alcanza() { frame(`<h2 style="margin:4px 0;">🤔 ¿Me alcanza?</h2><div class="mx-box"><button class="mx-opt" onclick="app.mxStart(1)">⭐ Precios en euros</button><button class="mx-opt" onclick="app.mxStart(2)">⭐⭐ Con céntimos</button></div>`); }
  };

  // ---------- dibujo de billetes y monedas (diseño propio, sencillo) ----------
  const BILL = { 500: '#9CA3AF', 1000: '#EF4444', 2000: '#3B82F6', 5000: '#F59E0B', 10000: '#22C55E', 20000: '#EAB308' };
  const COIN = { 1: '#B45309', 2: '#B45309', 5: '#B45309', 10: '#EAB308', 20: '#EAB308', 50: '#EAB308', 100: '#D1D5DB', 200: '#D1D5DB' };
  const svgOf = c => {
    if (BILL[c]) return `<svg viewBox="0 0 120 64"><rect x="2" y="2" width="116" height="60" rx="6" fill="${BILL[c]}" stroke="#374151" stroke-width="2"/><rect x="8" y="8" width="104" height="48" rx="4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="26" cy="32" r="14" fill="#fff" fill-opacity=".35"/><text x="80" y="39" font-size="${c >= 10000 ? 19 : 23}" font-weight="800" text-anchor="middle" fill="#fff" stroke="#374151" stroke-width=".6">${c / 100} €</text></svg>`;
    const big = c >= 100, r = c >= 100 ? 26 : c >= 20 ? 24 : c >= 10 ? 21 : 18;
    return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r + 4}" fill="${COIN[c]}" stroke="#4B5563" stroke-width="2"/><circle cx="32" cy="32" r="${r - 3}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>${c === 100 || c === 200 ? '<circle cx="32" cy="32" r="14" fill="#EAB308" fill-opacity=".85"/>' : ''}<text x="32" y="${big ? 39 : 38}" font-size="${big ? 17 : 15}" font-weight="800" text-anchor="middle" fill="#1F2937">${big ? c / 100 + '€' : c + 'c'}</text></svg>`;
  };
  const DEN1 = [100, 200, 500, 1000, 2000, 5000, 10000], DEN2 = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];

  window.MX_PUB = { svgOf, DEN1, DEN2, eur };
  // ---------- inicio de cada juego ----------
  const START = {
    tabla(n) { X.table = n; X.list = sh(Array.from({ length: 10 }, (_, i) => i + 1)).map(b => Math.random() < .5 ? mult(n, b) : mult(b, n)); X.total = 10; qUI(); },
    reto(L) {
      X.level = L; X.timed = true; X.n = 0; X.gen = () => levelQ(L); X.list = [X.gen()]; X.total = 0; qUI();
      const t0 = Date.now(); stop();
      timer = setInterval(() => {
        const left = 60 - (Date.now() - t0) / 1000, tb = $('mx-tb');
        if (tb) tb.style.width = Math.max(0, left / 60 * 100) + '%';
        if (left <= 0) { stop(); const b = rdB(), rec = !b[L] || X.score > b[L]; if (rec && X.score > 0) { b[L] = X.score; wrB(b); } X.total = 0; end(`<p>Meta del nivel: <b>${GOAL[L - 1]}</b> aciertos${rec && X.score > 0 ? ' · ¡Nuevo récord! 🏅' : ''}</p>`, GOAL[L - 1]); }
      }, 200);
    },
    dmt(L) { X.list = Array.from({ length: 10 }, () => dmtQ(L)); X.total = 10; qUI(); },
    cuenta(L) {
      X.list = Array.from({ length: 6 }, () => {
        const den = L === 1 ? DEN1 : DEN2, parts = [], k = rnd(3, 6); for (let i = 0; i < k; i++) parts.push(den[rnd(0, den.length - 1)]);
        const sum = parts.reduce((a, b) => a + b, 0); return { pre: `<div class="mx-money">${parts.map(svgOf).join('')}</div>`, q: '¿Cuántos euros hay?', a: sum / 100, comma: L === 2 };
      }); X.total = 6; qUI();
    },
    paga(L) { X.level = L; X.total = 6; X.i = 0; payQ(); },
    alcanza(L) { X.level = L; X.total = 6; X.i = 0; canQ(); }
  };

  // --- emparejar ---
  START.pares = function (L) {
    const A = L === 1 ? [1, 5] : L === 2 ? [6, 10] : [2, 10], seen = {}, ps = [];
    for (let g = 0; g < 400 && ps.length < 8; g++) { const a = rnd(A[0], A[1]), b = rnd(2, 10), p = a * b; if (!seen[p]) { seen[p] = 1; ps.push({ i: ps.length, a: `${a} × ${b}`, b: String(p) }); } }
    X.pr = ps; X.l = sh(ps.map(p => p.i)); X.r = sh(ps.map(p => p.i)); X.sel = null; X.done = {}; X.err = 0; X.total = ps.length; pairsUI();
  };
  function pairsUI() {
    const col = (arr, s) => arr.map(i => `<button class="${X.done[i] ? 'done' : ''} ${X.sel && X.sel.s === s && X.sel.i === i ? 'sel' : ''}" ${X.done[i] ? 'disabled' : ''} onclick="app.mxPair('${s}',${i})">${X.pr[i][s]}</button>`).join('');
    frame(`<div style="display:flex;justify-content:space-between;font-weight:700;color:#64748B;"><span>Une cada pareja</span><span>⭐ ${X.score}</span></div><div class="mx-box"><div class="mx-pairs"><div style="display:grid;gap:8px;">${col(X.l, 'a')}</div><div style="display:grid;gap:8px;">${col(X.r, 'b')}</div></div></div>`);
  }
  app.mxPair = function (s, i) {
    if (!X.sel || X.sel.s === s) { X.sel = { s, i }; return pairsUI(); }
    const ok = X.sel.i === i; X.sel = null;
    if (ok) { X.done[i] = 1; if (!X.et) good(); X.et = false; pairsUI(); if (Object.keys(X.done).length === X.total) { X.score = Math.max(0, X.total - X.err); window.setTimeout(() => end(), 500); } }
    else { X.err++; X.et = true; pairsUI(); document.querySelectorAll('.mx-pairs button:not(.done)').forEach(b => b.classList.add('mx-bad')); }
  };

  // --- pagar un precio ---
  function payQ() {
    if (X.i >= X.total) return end();
    const L = X.level, den = L === 1 ? DEN1 : DEN2, price = L === 1 ? rnd(3, 180) * 100 : rnd(105, 9000) - (rnd(0, 1) ? 0 : 0);
    X.price = L === 1 ? price : Math.round(price / 5) * 5; X.paid = []; X.den = den; payUI();
  }
  function payUI() {
    const sum = X.paid.reduce((a, b) => a + b, 0);
    frame(`<div style="display:flex;justify-content:space-between;font-weight:700;color:#64748B;"><span>Compra ${X.i + 1} de ${X.total}</span><span>⭐ ${X.score}</span></div><div class="mx-box"><div class="mx-q">Tienes que pagar <span style="color:#B45309;">${eur(X.price)}</span></div><p style="text-align:center;margin:0;color:#64748B;">Toca los billetes y las monedas que usas:</p><div class="mx-money mx-tray">${X.den.map(c => `<span onclick="app.mxAdd(${c})">${svgOf(c)}</span>`).join('')}</div><div class="mx-disp">Llevas: ${eur(sum)}</div><div class="mx-money">${X.paid.map((c, k) => `<span onclick="app.mxDel(${k})">${svgOf(c)}</span>`).join('')}</div><div id="mx-fb" style="text-align:center;font-weight:700;min-height:1.5rem;"></div><div style="display:flex;gap:8px;"><button class="btn" style="flex:1;" onclick="app.mxClear()">🧹 Vaciar</button><button class="btn btn-primary" style="flex:2;" onclick="app.mxPay()">✔️ Pagar</button></div></div>`);
  }
  Object.assign(app, {
    mxAdd(c) { if (X.lock || X.paid.length >= 24) return; X.paid.push(c); payUI(); },
    mxDel(k) { if (X.lock) return; X.paid.splice(k, 1); payUI(); },
    mxClear() { if (X.lock) return; X.paid = []; payUI(); },
    mxPay() {
      if (X.lock) return; const sum = X.paid.reduce((a, b) => a + b, 0), ok = sum === X.price; const fb = $('mx-fb');
      if (ok) { X.lock = true; good(); conf({ particleCount: 50, spread: 60, origin: { y: .7 } }); fb.innerHTML = '<span style="color:#15803D;">¡Pagado justo! 🎉</span>'; window.setTimeout(() => { X.lock = false; X.i++; payQ(); }, 900); }
      else { fb.innerHTML = `<span style="color:#B91C1C;">${sum < X.price ? 'Te falta ' + eur(X.price - sum) : 'Te pasas por ' + eur(sum - X.price)}. ¡Prueba otra vez!</span>`; }
    }
  });

  // --- ¿me alcanza? ---
  const OBJ = [['📚', 'un libro'], ['🧸', 'un peluche'], ['🎨', 'una caja de pinturas'], ['⚽', 'un balón'], ['🍦', 'un helado grande'], ['🎒', 'una mochila'], ['🧩', 'un puzle'], ['🚲', 'una bici de juguete']];
  function canQ() {
    if (X.i >= X.total) return end();
    const L = X.level, den = L === 1 ? DEN1 : DEN2, parts = Array.from({ length: rnd(2, 5) }, () => den[rnd(0, den.length - 1)]), have = parts.reduce((a, b) => a + b, 0);
    let price = Math.max(L === 1 ? 100 : 105, have + (rnd(0, 1) ? 1 : -1) * (L === 1 ? rnd(1, 15) * 100 : rnd(1, 600)));
    if (L === 2) price = Math.round(price / 5) * 5; if (price === have) price += L === 1 ? 100 : 5;
    const o = OBJ[rnd(0, OBJ.length - 1)]; X.can = { parts, have, price, o, ok: have >= price }; X.step = 1; canUI();
  }
  function canUI() {
    const c = X.can, d = Math.abs(c.have - c.price);
    let opts = [], title;
    if (X.step === 1) { title = `¿Te alcanza para comprar ${c.o[1]}?`; opts = [{ t: 'Sí, me alcanza', ok: c.ok }, { t: 'No, no me alcanza', ok: !c.ok }]; }
    else { title = c.ok ? '¿Cuánto dinero te sobra?' : '¿Cuánto dinero te falta?'; const set = new Set([d]); while (set.size < 4) set.add(Math.max(5, d + (rnd(0, 1) ? 1 : -1) * rnd(1, 6) * (X.level === 1 ? 100 : 10))); opts = sh([...set]).map(v => ({ t: eur(v), ok: v === d })); }
    X.opts = opts;
    frame(`<div style="display:flex;justify-content:space-between;font-weight:700;color:#64748B;"><span>Compra ${X.i + 1} de ${X.total}</span><span>⭐ ${X.score}</span></div><div class="mx-box"><div style="text-align:center;font-size:3rem;">${c.o[0]}</div><div class="mx-q">${esc(c.o[1].charAt(0).toUpperCase() + c.o[1].slice(1))} cuesta ${eur(c.price)}</div><p style="text-align:center;margin:0;">Tu dinero:</p><div class="mx-money">${c.parts.map(svgOf).join('')}</div><div class="mx-q" style="font-size:1.2rem;">${title}</div><div id="mx-o">${opts.map((o, k) => `<button class="mx-opt" onclick="app.mxCan(${k})">${esc(o.t)}</button>`).join('')}</div><div id="mx-fb"></div></div>`);
  }
  app.mxCan = function (k) {
    if (X.lock) return; X.lock = true; const bs = document.querySelectorAll('#mx-o .mx-opt'), ok = X.opts[k].ok;
    bs.forEach((b, j) => { if (X.opts[j].ok) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
    if (ok) { good(); } const c = X.can;
    window.setTimeout(() => { X.lock = false; if (X.step === 1) { X.step = 2; canUI(); } else { X.i++; canQ(); } }, ok ? 800 : 1500);
  };

  // volver / limpiar
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { stop(); $('screen-mx-play').classList.add('hidden'); return prev.apply(app, arguments); };
})();
