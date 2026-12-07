/* El Nido Matemático (v3.8.1): juego contra reloj de 10 niveles, dentro de Tablas (Corral Matemático).
   Cargar DESPUÉS de sec-mates.js. Imágenes: repositorio aparte (IMG_BASE); si no cargan, se prueba en la raíz de la app. */
(function () {
  const IMG_BASE = 'https://ereperezq-pixel.github.io/Imagenes/';
  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const conf = o => { if (typeof confetti === 'function') { try { confetti(o); } catch (e) {} } };
  const KEY = 'owl_academy_nido_v1';
  const rd = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const wr = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  const PEN = 3; // segundos que resta un fallo
  const T2_12 = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  // niveles: goal = huevos que hay que llevar al nido, time = segundos; sp = tipos de problema
  const LV = [
    { n: 'Sumas hasta 10', goal: 8, time: 90, sp: { sum: 10 } },
    { n: 'Restas hasta 10', goal: 8, time: 90, sp: { sub: 10 } },
    { n: 'Sumas y restas hasta 20', goal: 8, time: 80, sp: { sum: 20, sub: 20 } },
    { n: 'Tablas del 2, 5 y 10', goal: 8, time: 75, sp: { tab: [2, 5, 10] } },
    { n: 'Tablas del 3 y del 4', goal: 8, time: 70, sp: { tab: [3, 4] } },
    { n: 'Tablas del 6 al 9', goal: 10, time: 70, sp: { tab: [6, 7, 8, 9] } },
    { n: 'Repartos (÷2 a ÷5)', goal: 10, time: 65, sp: { rep: [2, 3, 4, 5] } },
    { n: 'Problemas mezclados', goal: 10, time: 60, sp: { sum: 50, sub: 50, tab: [2, 3, 4, 5, 6, 7, 8, 9, 10], rep: [2, 3, 4, 5] } },
    { n: 'Todas las tablas y repartos', goal: 12, time: 60, sp: { tab: [2, 3, 4, 5, 6, 7, 8, 9, 10], rep: [2, 3, 4, 5, 6, 7, 8, 9] } },
    { n: 'Nivel experto', goal: 12, time: 50, sp: { sum: 100, sub: 100, tab: T2_12, rep: [2, 3, 4, 5, 6, 7, 8, 9, 10] } }
  ];

  // ---------- estilos ----------
  const st = document.createElement('style');
  st.textContent = `
  #screen-nido .nd-app{position:fixed;inset:0;margin:0 auto;max-width:480px;height:100dvh;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(#8fd3ff 0%,#cfefff 34%,#a9dc7a 34.2%,#6fbf4a 100%);color:#4a2c10;z-index:5;font-family:inherit}
  .nd-sun{position:absolute;right:26px;top:40px;width:70px;height:70px;border-radius:50%;background:radial-gradient(#fff6b0,#ffd84a 60%,rgba(255,216,74,0) 72%);box-shadow:0 0 50px 20px rgba(255,235,120,.5);pointer-events:none}
  .nd-menu{position:relative;flex:1;overflow:auto;padding:12px 14px 20px;display:flex;flex-direction:column;align-items:center;gap:8px}
  .nd-menu h1{margin:2px 0 0;font-size:28px;color:#fff;text-shadow:0 3px 0 #b5651d,0 6px 12px rgba(0,0,0,.25);text-align:center;line-height:1.05}
  .nd-menu .nd-hen{height:110px;filter:drop-shadow(0 8px 8px rgba(0,0,0,.25))}
  .nd-menu p{margin:0;color:#fff;font-weight:700;text-shadow:0 2px 0 rgba(0,0,0,.3);text-align:center}
  .nd-lvs{width:100%;display:flex;flex-direction:column;gap:7px}
  .nd-lv{display:flex;align-items:center;gap:10px;border:0;border-radius:16px;padding:9px 12px;background:#ffd24a;color:#6b3b0a;box-shadow:0 4px 0 #c28a12;font-family:inherit;text-align:left;width:100%}
  .nd-lv:active{transform:translateY(3px);box-shadow:0 1px 0 #c28a12}
  .nd-lv .k{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px}
  .nd-lv .t{flex:1;font-weight:800;font-size:16px;line-height:1.1}.nd-lv .t small{display:block;font-weight:700;font-size:12px;opacity:.75;margin-top:2px}
  .nd-lv .s{font-size:16px;letter-spacing:1px;white-space:nowrap}
  .nd-lv.lock{background:#d8d4c8;color:#8c8678;box-shadow:0 4px 0 #aaa597;pointer-events:none}
  .nd-x{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.88);font-size:18px;font-weight:800;color:#6b3b0a;flex:none;font-family:inherit}
  .nd-top{position:relative;display:flex;align-items:center;gap:8px;padding:10px 12px 0}
  .nd-time{flex:1;height:22px;border-radius:12px;background:rgba(255,255,255,.55);overflow:hidden;position:relative}
  .nd-time i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#4ade80,#facc15);border-radius:12px}
  .nd-time.low i{background:linear-gradient(90deg,#f97316,#ef4444)}.nd-time.low{animation:ndblink .5s infinite alternate}
  .nd-time b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;color:#4a2c10}
  .nd-goal{font-weight:900;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);white-space:nowrap}
  .nd-pen{position:absolute;right:60px;top:40px;color:#dc2626;font-weight:900;font-size:22px;text-shadow:0 0 4px #fff;animation:ndup .9s forwards;pointer-events:none}
  .nd-talk{position:relative;display:flex;align-items:flex-end;gap:4px;padding:6px 10px 0}
  .nd-talk .nd-hen{width:104px;flex:none;filter:drop-shadow(0 6px 5px rgba(0,0,0,.25));transform-origin:50% 100%}
  .nd-talk .nd-hen.cheer{animation:ndcheer .5s ease-in-out}
  .nd-bub{position:relative;flex:1;background:#fff;border:3px solid #e1a43a;border-radius:20px;padding:9px 12px;font-size:17px;font-weight:700;line-height:1.2;margin-bottom:14px;min-height:62px}
  .nd-bub:before{content:"";position:absolute;left:-12px;bottom:14px;border:9px solid transparent;border-right:12px solid #e1a43a;border-left:0}
  .nd-bub:after{content:"";position:absolute;left:-7px;bottom:16px;border:7px solid transparent;border-right:9px solid #fff;border-left:0}
  .nd-bub b{color:#d2540a}
  .nd-vis{position:relative;flex:1;min-height:130px;margin:2px 12px 0;background:rgba(255,248,225,.78);border:3px dashed rgba(177,118,30,.45);border-radius:20px;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px;flex-wrap:wrap;align-content:center;overflow:hidden}
  .nd-vis.row{flex-wrap:nowrap}
  .nd-bk{position:relative;display:flex;flex-direction:column;align-items:center}.nd-bk img{display:block}
  .nd-tag{display:flex;align-items:center;gap:3px;background:#fff;border:2px solid #e1a43a;border-radius:14px;padding:1px 9px 1px 4px;font-weight:900;font-size:20px;margin-top:-6px;position:relative}.nd-tag img{width:22px}
  .nd-eg{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;padding:8px;border-radius:16px;background:rgba(255,255,255,.7);border:2px solid rgba(225,164,58,.7);max-width:46%;flex:1}
  .nd-eg.one{max-width:96%;flex:none}.nd-eg img{width:31px;height:auto}.nd-eg.sm img{width:22px}
  .nd-eg img.gone{opacity:.28;filter:grayscale(1)}
  .nd-num{font-size:46px;font-weight:900;color:#b45309;padding:6px 18px;background:#fff;border:3px solid #e1a43a;border-radius:18px}
  .nd-op{font-size:44px;font-weight:900;color:#d2540a}.nd-lab{width:100%;text-align:center;font-weight:800;font-size:16px;color:#8a5a1a}
  .nd-lane{position:relative;height:112px;flex:none}
  .nd-nest{position:absolute;right:10px;bottom:4px;width:132px}.nd-nest img.n{width:100%;display:block;filter:drop-shadow(0 5px 4px rgba(0,0,0,.3))}
  .nd-nest .e{position:absolute;width:28px;animation:ndpop .45s cubic-bezier(.3,1.8,.5,1)}
  .nd-nestc{position:absolute;right:16px;bottom:92px;background:#fff;border:2px solid #e1a43a;border-radius:12px;padding:1px 8px;font-weight:800;font-size:14px}
  .nd-ck{position:absolute;left:0;bottom:6px;width:58px;will-change:transform}.nd-ck .in{position:relative;transform-origin:50% 100%}
  .nd-ck img.c{width:100%;display:block}.nd-ck img.ce{position:absolute;width:24px;left:18px;top:-17px}
  .nd-ans{display:flex;gap:8px;padding:2px 12px 14px;height:124px;flex:none}
  .nd-eb{flex:1;position:relative;border:0;background:none;padding:0;touch-action:manipulation;font-family:inherit}
  .nd-eb img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 4px rgba(0,0,0,.3))}
  .nd-eb span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#fff;text-shadow:0 2px 0 #7a4210,0 0 6px #7a4210,2px 2px 0 #7a4210,-2px -2px 0 #7a4210}
  .nd-eb.cream span{color:#7a4210;text-shadow:0 0 5px #fff,0 0 5px #fff,1px 1px 0 #fff,-1px -1px 0 #fff}
  .nd-eb:active img{transform:scale(.93)}.nd-eb.off{opacity:.35;pointer-events:none}.nd-eb.shake{animation:ndshake .45s}
  .nd-over{position:absolute;inset:0;z-index:10;background:rgba(30,60,25,.62);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:22px;text-align:center}
  .nd-over h2{margin:0;color:#fff;font-size:30px;text-shadow:0 3px 0 #b5651d}.nd-over p{margin:0;color:#fff;font-size:18px;font-weight:700;text-shadow:0 2px 0 rgba(0,0,0,.4)}
  .nd-over .st{font-size:44px;letter-spacing:6px}.nd-over .cks{display:flex;gap:10px;align-items:flex-end;height:84px}.nd-over .cks img{height:76px;animation:ndhop .5s ease-in-out infinite alternate}
  .nd-big{width:100%;max-width:300px;border:0;border-radius:18px;padding:13px;font-size:19px;font-weight:800;font-family:inherit;color:#fff;background:#f08a24;box-shadow:0 5px 0 #b35a0d}
  .nd-big.b2{background:#4aa3df;box-shadow:0 5px 0 #2a6f9f}.nd-big:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(0,0,0,.3)}
  .nd-over .pz{background:rgba(255,255,255,.92);border-radius:16px;padding:6px 10px;color:#4a2c10;max-width:300px}
  @keyframes ndcheer{0%,100%{transform:none}35%{transform:translateY(-14px) rotate(-5deg)}70%{transform:translateY(0) rotate(4deg)}}
  @keyframes ndshake{20%{transform:translateX(-9px) rotate(-5deg)}40%{transform:translateX(9px) rotate(5deg)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}
  @keyframes ndpop{from{transform:scale(0) translateY(-30px)}}@keyframes ndhop{to{transform:translateY(-14px)}}
  @keyframes ndblink{to{box-shadow:0 0 0 3px rgba(239,68,68,.7)}}@keyframes ndup{to{transform:translateY(-34px);opacity:0}}`;
  document.head.appendChild(st);

  registrarSeccion({ pantallas: '<div id="screen-nido" class="hidden"></div>' });
  const tl = $('mn-tablas-list');
  if (tl) tl.insertAdjacentHTML('beforeend', '<div class="academy-card" onclick="app.nidoOpen()"><div class="academy-icon">🥚</div><div><h3>El Nido Matemático</h3><p>Contra reloj, de fácil a difícil: ¡lleva los huevos al nido!</p></div></div>');
  if (app.registerGame) app.registerGame({ id: 'mx-nido', col: 'chicks', name: 'El Nido Matemático', icon: '🥚', test: () => { const e = $('screen-nido'); return !!e && !e.classList.contains('hidden') && !!S && S.won; } });

  // ---------- imágenes ----------
  const im = (name, cls, alt) => `<img ${cls ? `class="${cls}"` : ''} src="${IMG_BASE}${name}" alt="${alt || ''}" onerror="this.onerror=null;this.src='${name}'">`;
  const EGG = 'juego-huevo.png', EGG2 = 'juego-huevo2.png', BASKET = 'juego-cesta.png', NEST = 'juego-nido.png', HEN = 'cole-hen.png', CH = ['cole-chick1.png', 'cole-chick2.png'];
  const src = n => IMG_BASE + n;

  // ---------- sonido ----------
  let AC; function snd(f, d, t, v, at) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = t || 'sine'; o.frequency.value = f; v = v || .12; const T = AC.currentTime + (at || 0); g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.001, T + d); o.connect(g); g.connect(AC.destination); o.start(T); o.stop(T + d); } catch (e) {} }
  const sOk = () => { snd(660, .15, 'triangle', .14); snd(880, .2, 'triangle', .14, .12); snd(1175, .25, 'triangle', .12, .24); };
  const sNo = () => { snd(220, .25, 'sawtooth', .07); snd(180, .3, 'sawtooth', .07, .15); };
  const sPop = () => snd(520, .1, 'sine', .16), sTick = () => snd(900, .06, 'square', .05);
  const sWin = () => [523, 659, 784, 1047, 1319].forEach((f, i) => snd(f, .3, 'triangle', .13, i * .13)), sLose = () => [392, 330, 262].forEach((f, i) => snd(f, .35, 'sine', .12, i * .2));

  // ---------- problemas ----------
  const eggs = (n, cls, gone) => { gone = gone || 0; let h = ''; for (let i = 0; i < n; i++) h += `<img src="${src(cls || EGG)}" class="${i >= n - gone ? 'gone' : ''}" alt="" onerror="this.onerror=null;this.src='${cls || EGG}'">`; return h; };
  const eggBox = (n, cls, one, gone) => n <= 30 ? `<div class="nd-eg${one ? ' one' : ''}${n > 16 ? ' sm' : ''}">${eggs(n, cls, gone)}</div>` : `<div class="nd-num">${n}</div>`;
  const bks = (n, b) => { if (n > 10) return `<div class="nd-lab">${n} cestas${b != null ? ' · ' + b + ' huevos en cada una' : ''}</div>`; const w = n <= 3 ? 108 : n <= 5 ? 78 : 62; let h = ''; for (let i = 0; i < n; i++) h += `<div class="nd-bk">${im(BASKET).replace('<img ', `<img style="width:${w}px" `)}${b != null ? `<div class="nd-tag">${im(EGG)}${b}</div>` : ''}</div>`; return h; };
  function opts(ans, near) { const set = new Set([ans]); near = shuf(near.filter(v => v > 0 && v !== ans)); for (const v of near) { if (set.size >= 3) break; set.add(v); } let k = 1; while (set.size < 3) { const v = ans + (k % 2 ? k : -k); if (v > 0) set.add(v); k++; } return shuf([...set]); }
  const G = {
    sum(max) { const a = rnd(2, Math.max(2, max - 2)), b = rnd(1, Math.max(1, max - a)), ans = a + b;
      return { q: `En el nido hay <b>${a}</b> huevos y la gallina pone <b>${b}</b> más. ¿Cuántos hay ahora?`, vis: a <= 24 && b <= 24 ? `${eggBox(a)}<div class="nd-op">+</div>${eggBox(b, EGG2)}` : `<div class="nd-num">${a}</div><div class="nd-op">+</div><div class="nd-num">${b}</div>`, row: 1, ans, o: opts(ans, [ans + 1, ans - 1, ans + 10, ans - 10, ans + 2, ans - 2, Math.abs(a - b)]) }; },
    sub(max) { const a = rnd(Math.min(5, max), max), b = rnd(1, a - 1), ans = a - b;
      return { q: `Había <b>${a}</b> huevos y los pollitos se llevan <b>${b}</b> a la cesta. ¿Cuántos quedan?`, vis: `<div class="nd-lab">${a} huevos, se llevan ${b}</div>${eggBox(a, null, 1, b)}`, ans, o: opts(ans, [ans + 1, ans - 1, a + b, ans + 2, ans - 2, ans + 10, ans - 10]) }; },
    tab(list) { const t = pick(list);
      if (Math.random() < .7) { const a = rnd(2, t > 10 ? 12 : 10), ans = a * t;
        return { q: `Hay <b>${a}</b> cestas con <b>${t}</b> huevos en cada una. ¿Cuántos huevos hay en total?`, vis: `<div class="nd-lab">${a} cestas · ${t} huevos en cada una</div>${bks(a, t)}`, ans, o: opts(ans, [ans + t, ans - t, (a + 1) * t, (a - 1) * t, ans + 1, ans - 1, a + t]) }; }
      const q = rnd(2, 9), n = q * t;
      return { q: `Hay <b>${n}</b> huevos y en cada cesta caben <b>${t}</b>. ¿Cuántas cestas se llenan?`, vis: `<div class="nd-lab">${n} huevos</div>${eggBox(n, null, 1)}`, ans: q, o: opts(q, [q + 1, q - 1, q + 2, q - 2, t, n - t]) }; },
    rep(list) { const k = pick(list), q = rnd(2, 6), n = k * q;
      return { q: `Reparte <b>${n}</b> huevos en <b>${k}</b> cestas por igual. ¿Cuántos huevos van en cada cesta?`, vis: `${eggBox(n, null, 1)}<div class="nd-lab">${n} huevos · ${k} cestas</div>${bks(k)}`, ans: q, o: opts(q, [q + 1, q - 1, k, n - k, q + 2, q - 2]) }; }
  };
  const gen = sp => { const k = pick(Object.keys(sp)); return G[k](sp[k]); };

  // ---------- estado y pantallas ----------
  let S = null, tm = null, last = 0;
  const stopT = () => { if (tm) { clearInterval(tm); tm = null; } };
  const scr = () => $('screen-nido');
  function showOnly() { document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden')); scr().classList.remove('hidden'); document.body.classList.remove('santa-theme', 'letter-theme', 'dragon-theme'); document.body.classList.add('chick-theme'); window.scrollTo({ top: 0 }); }
  const stars = L => ((rd().stars || {})[L]) || 0;
  const NEED = 2; // estrellas necesarias en el nivel anterior para abrir el siguiente
  const unlocked = L => L === 1 || stars(L - 1) >= NEED;

  function menu() {
    stopT(); const best = rd().best || {};
    scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div><div class="nd-menu"><div style="width:100%;display:flex"><button class="nd-x" onclick="app.nidoExit()">✕</button></div>
      <h1>🥚 El Nido Matemático</h1>${im(HEN, 'nd-hen')}<p>¡Lleva los huevos al nido antes de que se acabe el tiempo!</p>
      <div class="nd-lvs">${LV.map((l, i) => { const n = i + 1, s = stars(n), ok = unlocked(n); return `<button class="nd-lv${ok ? '' : ' lock'}" onclick="app.nidoIntro(${n})"><span class="k">${ok ? n : '🔒'}</span><span class="t">${l.n}<small>${ok ? `🥚 ${l.goal} huevos · ⏱ ${l.time} s${best[n] ? ' · mejor: ' + best[n] + ' s' : ''}` : `Consigue ⭐⭐ en el nivel ${n - 1}`}</small></span><span class="s">${s ? '⭐'.repeat(s) + '☆'.repeat(3 - s) : '☆☆☆'}</span></button>`; }).join('')}</div></div></div>`;
  }
  function intro(L) {
    const l = LV[L - 1]; stopT(); S = { L, intro: 1 };
    scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div><div class="nd-over"><div style="font-size:15px;color:#fff;font-weight:800">NIVEL ${L}</div><h2>${l.n}</h2>${im(HEN, 'nd-hen').replace('<img ', '<img style="height:120px" ')}<p>Lleva <b>${l.goal} huevos</b> al nido en <b>${l.time} segundos</b>.<br>Cada fallo te quita ${PEN} segundos.</p><button class="nd-big" onclick="app.nidoGo(${L})">¡Vamos! 🐣</button><button class="nd-big b2" onclick="app.nidoMenu()">⬅️ Niveles</button></div></div>`;
  }
  function play(L) {
    const l = LV[L - 1]; S = { L, l, got: 0, ok: 0, el: 0, pen: 0, lock: 0, ended: 0, won: 0, tries: 0 };
    scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div>
      <div class="nd-top"><button class="nd-x" onclick="app.nidoMenu()">✕</button><div class="nd-time" id="nd-tb"><i id="nd-ti"></i><b id="nd-ts"></b></div><div class="nd-goal" id="nd-goal"></div></div>
      <div class="nd-talk">${im(HEN, 'nd-hen').replace('<img ', '<img id="nd-hen" ')}<div class="nd-bub" id="nd-bub"></div></div>
      <div class="nd-vis" id="nd-vis"></div>
      <div class="nd-lane" id="nd-lane"><div class="nd-nest" id="nd-nest">${im(NEST, 'n')}</div><div class="nd-nestc" id="nd-nestc">🥚 0</div></div>
      <div class="nd-ans" id="nd-ans"></div></div>`;
    stat(); q(); last = Date.now(); stopT(); tm = setInterval(tick, 100);
  }
  const stat = () => { const g = $('nd-goal'); if (g) g.textContent = `🥚 ${S.got}/${S.l.goal}`; const nc = $('nd-nestc'); if (nc) nc.textContent = '🥚 ' + S.got; };
  const left = () => S.l.time - S.el - S.pen;
  function tick() {
    if (!S || S.ended) return stopT(); if (!scr() || scr().classList.contains('hidden')) return stopT();
    const now = Date.now(), dt = Math.min(.5, (now - last) / 1000); last = now; S.el += dt;
    const lf = Math.max(0, left()), ti = $('nd-ti'), ts = $('nd-ts'), tb = $('nd-tb');
    if (ti) ti.style.width = (lf / S.l.time * 100) + '%'; if (ts) ts.textContent = Math.ceil(lf) + ' s';
    if (tb) tb.classList.toggle('low', lf <= 10);
    if (lf <= 10 && lf > 0) { const c = Math.ceil(lf); if (c !== S.tk) { S.tk = c; sTick(); } }
    if (lf <= 0) lose();
  }
  function say(h) { const b = $('nd-bub'); if (b) b.innerHTML = h; }
  function q() {
    const g = S.cur = gen(S.l.sp); S.tries = 0; S.lock = 0; say(g.q);
    const v = $('nd-vis'); v.innerHTML = g.vis; v.classList.toggle('row', !!g.row);
    const a = $('nd-ans'); a.innerHTML = '';
    g.o.forEach(n => { const b = document.createElement('button'), cr = Math.random() < .5; b.className = 'nd-eb' + (cr ? ' cream' : ''); b.innerHTML = `${im(cr ? EGG : EGG2)}<span>${n}</span>`; b.onclick = () => answer(b, n); a.appendChild(b); });
  }
  function answer(b, n) {
    if (!S || S.ended || S.lock) return;
    if (n === S.cur.ans) {
      S.lock = 1; S.ok++; S.got++; app.awardSharedReward(1); sOk(); hen(); stat();
      const h = $('nd-hen'); const fin = S.got >= S.l.goal;
      run(() => {}); if (fin) { S.ended = 1; stopT(); setTimeout(win, 1100); } else setTimeout(q, 350);
    } else {
      sNo(); b.classList.add('shake', 'off'); S.pen += PEN; const t = document.createElement('div'); t.className = 'nd-pen'; t.textContent = '−' + PEN + ' s'; $('nd-tb').parentNode.appendChild(t); setTimeout(() => t.remove(), 950);
      say('¡Casi! Prueba otro huevo 🤔'); tick();
    }
  }
  function hen() { const h = $('nd-hen'); if (!h) return; h.classList.remove('cheer'); void h.offsetWidth; h.classList.add('cheer'); }
  const SPOT = [[.22, .44], [.5, .4], [.76, .46], [.36, .2], [.64, .2], [.5, .62], [.2, .7], [.8, .7], [.5, .05], [.3, .45], [.4, .55], [.6, .55]];
  function run(done) {
    const lane = $('nd-lane'), nest = $('nd-nest'); if (!lane || !nest) return; const W = lane.clientWidth, tx = W - nest.offsetWidth - 6, idx = S.got - 1, my = S;
    const ck = document.createElement('div'); ck.className = 'nd-ck'; ck.innerHTML = `<div class="in">${im(pick(CH), 'c')}${im(EGG, 'ce')}</div>`; lane.appendChild(ck);
    const inn = ck.firstChild; inn.animate([{ transform: 'translateY(0) rotate(-5deg)' }, { transform: 'translateY(-14px) rotate(5deg)' }, { transform: 'translateY(0) rotate(-5deg)' }], { duration: 260, iterations: Infinity });
    const go = ck.animate([{ transform: 'translateX(-70px)' }, { transform: `translateX(${tx}px)` }], { duration: 1000, easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'forwards' });
    go.onfinish = () => {
      const ce = ck.querySelector('.ce'); if (ce) ce.remove();
      if (S === my && $('nd-nest')) { const e = document.createElement('img'); e.className = 'e'; e.src = src(idx % 2 ? EGG2 : EGG); e.onerror = function () { this.onerror = null; this.src = idx % 2 ? EGG2 : EGG; }; const p = SPOT[idx % SPOT.length]; e.style.left = (p[0] * 100 - 8) + '%'; e.style.top = (p[1] * 70) + '%'; nest.appendChild(e); sPop(); }
      inn.style.transform = 'scaleX(-1)'; const back = ck.animate([{ transform: `translateX(${tx}px)` }, { transform: 'translateX(-80px)' }], { duration: 900, easing: 'ease-in', fill: 'forwards' }); back.onfinish = () => ck.remove();
    };
  }
  function over(html) { const a = scr().querySelector('.nd-app'); if (a) a.insertAdjacentHTML('beforeend', `<div class="nd-over">${html}</div>`); }
  function win() {
    S.won = 1; const lf = Math.max(0, left()), fr = lf / S.l.time, s = fr >= .5 ? 3 : fr >= .25 ? 2 : 1, sec = Math.round(S.el + S.pen), d = rd(); d.stars = d.stars || {}; d.best = d.best || {};
    if (!d.stars[S.L] || s > d.stars[S.L]) d.stars[S.L] = s; if (!d.best[S.L] || sec < d.best[S.L]) d.best[S.L] = sec; wr(d);
    let prize = ''; try { prize = `<div class="pz">${app.prizeBoxHtml(app.awardPrize('chicks'))}</div>`; } catch (e) {}
    sWin(); conf({ particleCount: 120, spread: 80, origin: { y: .6 } });
    over(`<h2>${s === 3 ? '¡Granjero experto!' : s === 2 ? '¡Muy bien!' : '¡Lo conseguiste!'}</h2><div class="st">${'⭐'.repeat(s)}${'☆'.repeat(3 - s)}</div><div class="cks">${im(CH[0])}${im(CH[1])}${im(CH[0])}</div><p>${S.l.goal} huevos en el nido en ${sec} s</p>${prize}
      ${S.L < LV.length && s >= NEED ? `<button class="nd-big" onclick="app.nidoIntro(${S.L + 1})">Siguiente nivel ➡️</button>` : ''}${S.L < LV.length && s < NEED && stars(S.L) < NEED ? `<p>Para abrir el nivel ${S.L + 1} necesitas ⭐⭐: ¡hazlo un poco más rápido!</p>` : ''}<button class="nd-big${S.L < LV.length && s >= NEED ? ' b2' : ''}" onclick="app.nidoGo(${S.L})">🔁 Otra vez</button><button class="nd-big b2" onclick="app.nidoMenu()">📋 Niveles</button>`);
  }
  function lose() {
    if (S.ended) return; S.ended = 1; stopT(); sLose();
    over(`<h2>⏰ ¡Se acabó el tiempo!</h2><p>Llevaste ${S.got} de ${S.l.goal} huevos al nido.</p><p>¡Casi! Inténtalo otra vez, ¡tú puedes!</p><button class="nd-big" onclick="app.nidoGo(${S.L})">🔁 Otra vez</button><button class="nd-big b2" onclick="app.nidoMenu()">📋 Niveles</button>`);
  }
  Object.assign(app, {
    nidoOpen() { showOnly(); menu(); },
    nidoMenu() { menu(); },
    nidoIntro(L) { if (unlocked(L)) intro(L); },
    nidoGo(L) { play(L); },
    nidoExit() { stopT(); S = null; app.openDoor('tablas'); }
  });
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { stopT(); const e = $('screen-nido'); if (e) e.classList.add('hidden'); return prev.apply(app, arguments); };
})();
