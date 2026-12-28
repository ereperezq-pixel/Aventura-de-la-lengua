/* El Nido Matemático (v3.12.2): hub dentro de Tablas (Corral Matemático) con 4 actividades: Contrarreloj por niveles, Practica una tabla, Reto de 60 segundos y Empareja las multiplicaciones.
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
  #screen-nido .nd-app{position:fixed;inset:0;margin:0 auto;max-width:480px;height:100dvh;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(#8fd3ff 0%,#cfefff 34%,#a9dc7a 34.2%,#6fbf4a 100%);color:#4a2c10;z-index:5;font-family:inherit;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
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
  .nd-bub.big{font-size:30px;text-align:center;display:flex;align-items:center;justify-content:center;min-height:74px}
  .nd-lane.tall{flex:1;min-height:100px}
  .nd-disp{margin:0 14px 6px;height:56px;flex:none;border-radius:16px;background:#fff;border:3px solid #e1a43a;font-size:36px;font-weight:900;display:flex;align-items:center;justify-content:center;letter-spacing:3px;position:relative}
  .nd-disp.shake{animation:ndshake .4s}
  .nd-kp{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;padding:0 14px 14px;flex:none}
  .nd-kp button{height:52px;font-size:26px;font-weight:900;border:0;border-radius:14px;background:#ffd24a;color:#6b3b0a;box-shadow:0 4px 0 #c28a12;font-family:inherit;touch-action:manipulation}
  .nd-kp button.ok{background:#4ade80;box-shadow:0 4px 0 #16a34a;color:#fff}.nd-kp button:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.3)}
  .nd-pg{flex:1;margin:6px 12px 0;display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:center;min-height:0}.nd-pc{display:grid;gap:8px;align-content:center}
  .nd-pb{height:50px;border:3px solid #e1a43a;border-radius:14px;background:#fff;font-size:22px;font-weight:900;color:#4a2c10;font-family:inherit}
  .nd-pe{position:relative;height:50px;border:0;background:none;padding:0;font-family:inherit}.nd-pe img{height:100%;width:100%;object-fit:contain;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
  .nd-pe span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:900;color:#fff;text-shadow:0 0 4px #7a4210,1px 1px 0 #7a4210,-1px -1px 0 #7a4210}.nd-pe.cream span{color:#7a4210;text-shadow:0 0 4px #fff,1px 1px 0 #fff,-1px -1px 0 #fff}
  .nd-pb.sel{background:#fff3b0;border-color:#f08a24;transform:scale(1.05)}.nd-pe.sel img{filter:drop-shadow(0 0 8px #f08a24)}
  .nd-pb.done{background:#dcfce7;border-color:#16a34a;opacity:.6;pointer-events:none}.nd-pe.done{opacity:.25;pointer-events:none}
  .nd-pb.shake,.nd-pe.shake{animation:ndshake .4s}
  .nd-chips{width:100%;display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.nd-chips button{border:0;border-radius:16px;padding:14px 0;font-size:24px;font-weight:900;background:#ffd24a;color:#6b3b0a;box-shadow:0 4px 0 #c28a12;font-family:inherit}.nd-chips button:active{transform:translateY(3px);box-shadow:0 1px 0 #c28a12}
  /* Pantallas bajas: el teclado numérico entero (incluida la fila del 0)
     debe caber sin que nada lo tape; se encoge la gallina, el carril y
     las teclas antes que dejar una fila bajo el pliegue. */
  @media (max-height:780px){
    .nd-top{padding-top:6px}.nd-talk{padding-top:2px}
    .nd-talk .nd-hen{width:78px}.nd-bub{min-height:48px;margin-bottom:8px;padding:7px 10px}
    .nd-bub.big{font-size:25px;min-height:56px}
    .nd-lane{height:84px}.nd-lane.tall{min-height:56px}
    .nd-nest{width:100px}.nd-nestc{bottom:70px}
    .nd-ans{height:104px;padding-bottom:10px}
    .nd-disp{height:44px;font-size:30px;margin-bottom:5px}
    .nd-kp{gap:5px;padding:0 14px 10px}.nd-kp button{height:44px;font-size:23px}
    .nd-vis{min-height:96px}
  }
  @media (orientation:landscape),(max-height:700px){#screen-nido .nd-hubapp{max-width:920px}.nd-hubapp .nd-hen{display:none}.nd-hubapp .nd-menu{padding-top:6px;gap:4px}.nd-hubapp .nd-menu h1{font-size:24px}.nd-hubapp .nd-hub{display:grid;grid-template-columns:1fr 1fr;gap:8px}.nd-hubapp .nd-hub .nd-lv{padding:8px 12px}.nd-hubapp .nd-hub .nd-lv .k{width:38px;height:38px;font-size:22px}.nd-hubapp .nd-hub .nd-lv .t{font-size:16px}.nd-hubapp .nd-hub .nd-lv .t small{font-size:12px}}
  .nd-hub{width:100%;display:flex;flex-direction:column;gap:12px}.nd-hub .nd-lv{padding:14px 14px}.nd-hub .nd-lv .k{width:46px;height:46px;font-size:26px}.nd-hub .nd-lv .t{font-size:18px}.nd-hub .nd-lv .t small{font-size:13px}
  @keyframes ndcheer{0%,100%{transform:none}35%{transform:translateY(-14px) rotate(-5deg)}70%{transform:translateY(0) rotate(4deg)}}
  @keyframes ndshake{20%{transform:translateX(-9px) rotate(-5deg)}40%{transform:translateX(9px) rotate(5deg)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}
  @keyframes ndpop{from{transform:scale(0) translateY(-30px)}}@keyframes ndhop{to{transform:translateY(-14px)}}
  @keyframes ndblink{to{box-shadow:0 0 0 3px rgba(239,68,68,.7)}}@keyframes ndup{to{transform:translateY(-34px);opacity:0}}`;
  document.head.appendChild(st);

  registrarSeccion({ pantallas: '<div id="screen-nido" class="hidden"></div>' });
  const tl = $('mn-tablas-list');
  if (tl) {
    tl.querySelectorAll('.academy-card').forEach(c => { if (/mxGame\('(tabla|reto|pares)'\)/.test(c.getAttribute('onclick') || '')) c.remove(); });
    tl.insertAdjacentHTML('afterbegin', '<div class="academy-card" onclick="app.nidoOpen()"><div class="academy-icon">🥚</div><div><h3>El Nido Matemático</h3><p>Contrarreloj, practica una tabla, reto de 60 s y emparejar.</p></div></div>');
  }
  if (app.registerGame) [['nido', 'El Nido Matemático · Contrarreloj', '🥚'], ['tabla', 'Nido · Practica una tabla', '🎯'], ['reto', 'Nido · Reto de 60 segundos', '⏱️'], ['pares', 'Nido · Empareja las multiplicaciones', '🔗']].forEach(g => app.registerGame({ id: g[0] === 'nido' ? 'mx-nido' : 'nd-' + g[0], col: 'chicks', name: g[1], icon: g[2], test: () => { const e = $('screen-nido'); return !!e && !e.classList.contains('hidden') && !!S && !!S.won && S.kind === g[0]; } }));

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
    scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div><div class="nd-menu"><div style="width:100%;display:flex"><button class="nd-x" onclick="app.nidoHub()">✕</button></div>
      <h1>⏱️ Contrarreloj</h1>${im(HEN, 'nd-hen')}<p>¡Lleva los huevos al nido antes de que se acabe el tiempo!</p>
      <div class="nd-lvs">${LV.map((l, i) => { const n = i + 1, s = stars(n), ok = unlocked(n); return `<button class="nd-lv${ok ? '' : ' lock'}" onclick="app.nidoIntro(${n})"><span class="k">${ok ? n : '🔒'}</span><span class="t">${l.n}<small>${ok ? `🥚 ${l.goal} huevos · ⏱ ${l.time} s${best[n] ? ' · mejor: ' + best[n] + ' s' : ''}` : `Consigue ⭐⭐ en el nivel ${n - 1}`}</small></span><span class="s">${s ? '⭐'.repeat(s) + '☆'.repeat(3 - s) : '☆☆☆'}</span></button>`; }).join('')}</div></div></div>`;
  }
  function intro(L) {
    const l = LV[L - 1]; stopT(); S = { kind: 'nido', L, intro: 1 };
    scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div><div class="nd-over"><div style="font-size:15px;color:#fff;font-weight:800">NIVEL ${L}</div><h2>${l.n}</h2>${im(HEN, 'nd-hen').replace('<img ', '<img style="height:120px" ')}<p>Lleva <b>${l.goal} huevos</b> al nido en <b>${l.time} segundos</b>.<br>Cada fallo te quita ${PEN} segundos.</p><button class="nd-big" onclick="app.nidoGo(${L})">¡Vamos! 🐣</button><button class="nd-big b2" onclick="app.nidoMenu()">⬅️ Niveles</button></div></div>`;
  }
  function play(L) {
    const l = LV[L - 1]; S = { kind: 'nido', back: menu, L, l, got: 0, ok: 0, el: 0, pen: 0, lock: 0, ended: 0, won: 0, tries: 0 };
    scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div>
      <div class="nd-top"><button class="nd-x" onclick="app.nidoMenu()">✕</button><div class="nd-time" id="nd-tb"><i id="nd-ti"></i><b id="nd-ts"></b></div><div class="nd-goal" id="nd-goal"></div></div>
      <div class="nd-talk">${im(HEN, 'nd-hen').replace('<img ', '<img id="nd-hen" ')}<div class="nd-bub" id="nd-bub"></div></div>
      <div class="nd-vis" id="nd-vis"></div>
      <div class="nd-lane" id="nd-lane"><div class="nd-nest" id="nd-nest">${im(NEST, 'n')}</div><div class="nd-nestc" id="nd-nestc">🥚 0</div></div>
      <div class="nd-ans" id="nd-ans"></div></div>`;
    stat(); q(); last = Date.now(); stopT(); tm = setInterval(tick, 100);
  }
  const stat = () => { const g = $('nd-goal'); if (g) g.textContent = S.kind === 'nido' ? `🥚 ${S.got}/${S.l.goal}` : S.kind === 'tabla' ? `🥚 ${S.got}/${S.total}` : S.kind === 'pares' ? `🥚 ${S.got}/${S.total}` : `🥚 ${S.got}`; const nc = $('nd-nestc'); if (nc) nc.textContent = '🥚 ' + S.got; };
  const left = () => S.l.time - S.el - S.pen;
  function tick() {
    if (!S || S.ended) return stopT(); if (!scr() || scr().classList.contains('hidden')) return stopT();
    const now = Date.now(), dt = Math.min(.5, (now - last) / 1000); last = now; S.el += dt;
    const lf = Math.max(0, left()), ti = $('nd-ti'), ts = $('nd-ts'), tb = $('nd-tb');
    if (ti) ti.style.width = (lf / S.l.time * 100) + '%'; if (ts) ts.textContent = Math.ceil(lf) + ' s';
    if (tb) tb.classList.toggle('low', lf <= 10);
    if (lf <= 10 && lf > 0) { const c = Math.ceil(lf); if (c !== S.tk) { S.tk = c; sTick(); } }
    if (lf <= 0) (S.timeUp || lose)();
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
  function run(done, idxIn) {
    const lane = $('nd-lane'), nest = $('nd-nest'); if (!lane || !nest) return; const W = lane.clientWidth, tx = W - nest.offsetWidth - 6, idx = idxIn !== undefined ? idxIn : S.got - 1, my = S;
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

  // =====================================================================
  // HUB y juegos "Nido" con teclado: Practica una tabla, Reto de 60 s, Empareja
  // =====================================================================
  const frame = inner => { scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div>${inner}</div>`; };
  const laneHtml = '<div class="nd-lane tall" id="nd-lane"><div class="nd-nest" id="nd-nest">' + im(NEST, 'n') + '</div><div class="nd-nestc" id="nd-nestc">🥚 0</div></div>';
  const henTalk = big => `<div class="nd-talk">${im(HEN, 'nd-hen').replace('<img ', '<img id="nd-hen" ')}<div class="nd-bub${big ? ' big' : ''}" id="nd-bub"></div></div>`;
  const keypad = '<div class="nd-disp" id="nd-disp">&nbsp;</div><div class="nd-kp">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="app.nidoKey('${n}')">${n}</button>`).join('') + '<button onclick="app.nidoKey(\'b\')">⌫</button><button onclick="app.nidoKey(\'0\')">0</button><button class="ok" onclick="app.nidoKey(\'ok\')">✔</button></div>';
  const disp = () => { const d = $('nd-disp'); if (d) d.innerHTML = S.buf || '&nbsp;'; };
  const mult = (a, b) => ({ q: `<b>${a} × ${b}</b>&nbsp;= ?`, a: a * b });
  const BEST = 'owl_academy_reto60_v1';
  const rdB = () => { try { return JSON.parse(localStorage.getItem(BEST) || '{}') || {}; } catch (e) { return {}; } };
  const wrB = o => { try { localStorage.setItem(BEST, JSON.stringify(o)); } catch (e) {} };
  const RT = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10], [1, 10]];
  const RTXT = ['Tablas del 1 y 2', 'Tablas del 3 y 4', 'Tablas del 5 y 6', 'Tablas del 7 y 8', 'Tablas del 9 y 10', 'Todas las tablas', 'De 11 a 20 × 2', 'De 11 a 30 × 3 o 4', 'De 11 a 50 × 5 a 7', 'De 11 a 99 × 2 a 9'];
  const GOAL = [12, 12, 12, 10, 10, 10, 8, 7, 6, 5];
  function levelQ(L) {
    if (L <= 6) { const t = RT[L - 1], a = rnd(t[0], t[1]), b = rnd(1, 10); return Math.random() < .5 ? mult(a, b) : mult(b, a); }
    const R = { 7: [11, 20, 2, 2], 8: [11, 30, 3, 4], 9: [11, 50, 5, 7], 10: [11, 99, 2, 9] }[L]; return mult(rnd(R[0], R[1]), rnd(R[2], R[3]));
  }
  function hub() {
    stopT(); S = null;
    scr().innerHTML = `<div class="nd-app nd-hubapp"><div class="nd-sun"></div><div class="nd-menu"><div style="width:100%;display:flex"><button class="nd-x" onclick="app.nidoExit()">✕</button></div>
      <h1>🥚 El Nido Matemático</h1>${im(HEN, 'nd-hen')}<p>¡Elige cómo quieres llevar los huevos al nido!</p>
      <div class="nd-hub">
       <button class="nd-lv" onclick="app.nidoMenu()"><span class="k">⏱️</span><span class="t">Contrarreloj por niveles<small>10 niveles de fácil a difícil</small></span></button>
       <button class="nd-lv" onclick="app.nidoTablaMenu()"><span class="k">🎯</span><span class="t">Practica una tabla<small>Elige la tabla del 1 al 12</small></span></button>
       <button class="nd-lv" onclick="app.nidoRetoMenu()"><span class="k">⚡</span><span class="t">Reto de 60 segundos<small>¡Cuántos huevos llevas en un minuto!</small></span></button>
       <button class="nd-lv" onclick="app.nidoParesMenu()"><span class="k">🔗</span><span class="t">Empareja las multiplicaciones<small>Une cada operación con su resultado</small></span></button>
       ${app.runnerOpen ? '<button class="nd-lv" onclick="app.runnerOpen()"><span class="k">🏃</span><span class="t">Corredor de las Tablas<small>Por carretera o volando, y vence al dragón</small></span></button>' : ''}
      </div></div></div>`;
  }
  const sub = (t, p, body, back) => { scr().innerHTML = `<div class="nd-app"><div class="nd-sun"></div><div class="nd-menu"><div style="width:100%;display:flex"><button class="nd-x" onclick="${back}">✕</button></div><h1>${t}</h1>${im(HEN, 'nd-hen')}<p>${p}</p>${body}</div></div>`; };
  function tablaMenu() { stopT(); sub('🎯 Practica una tabla', '¿Qué tabla quieres practicar?', '<div class="nd-chips">' + Array.from({ length: 12 }, (_, i) => `<button onclick="app.nidoTabla(${i + 1})">${i + 1}</button>`).join('') + '</div>', 'app.nidoHub()'); }
  function retoMenu() {
    stopT(); const b = rdB();
    sub('⚡ Reto de 60 segundos', 'Cuantos más huevos lleves en un minuto, ¡mejor!', '<div class="nd-lvs">' + RTXT.map((t, i) => `<button class="nd-lv" onclick="app.nidoReto(${i + 1})"><span class="k">${i + 1}</span><span class="t">${t}<small>Meta: ${GOAL[i]} huevos${b[i + 1] ? ' · 🏅 récord: ' + b[i + 1] : ''}</small></span></button>`).join('') + '</div>', 'app.nidoHub()');
  }
  function paresMenu() { stopT(); sub('🔗 Empareja', 'Une cada multiplicación con su resultado.', '<div class="nd-lvs"><button class="nd-lv" onclick="app.nidoPares(1)"><span class="k">⭐</span><span class="t">Tablas del 1 al 5</span></button><button class="nd-lv" onclick="app.nidoPares(2)"><span class="k">⭐</span><span class="t">Tablas del 6 al 10</span></button><button class="nd-lv" onclick="app.nidoPares(3)"><span class="k">⭐</span><span class="t">Todas mezcladas</span></button></div>', 'app.nidoHub()'); }

  // fin de partida genérico
  function endOv(o) {
    S.ended = 1; stopT(); S.won = o.pass ? 1 : 0;
    let prize = ''; if (o.pass) { try { prize = `<div class="pz">${app.prizeBoxHtml(app.awardPrize('chicks'))}</div>`; } catch (e) {} sWin(); conf({ particleCount: 120, spread: 80, origin: { y: .6 } }); } else sLose();
    over(`<h2>${o.title}</h2>${o.pass ? `<div class="cks">${im(CH[0])}${im(CH[1])}${im(CH[0])}</div>` : ''}<p>${o.line}</p>${prize}<button class="nd-big" onclick="${o.again}">🔁 Otra vez</button><button class="nd-big b2" onclick="${o.menu}">📋 Menú</button>`);
  }
  // --- juegos con teclado ---
  function typedFrame(mid, goal) {
    frame(`<div class="nd-top"><button class="nd-x" onclick="app.nidoBack()">✕</button>${mid}<div class="nd-goal" id="nd-goal">${goal}</div></div>${henTalk(1)}${laneHtml}${keypad}`);
  }
  const nextQ = () => { if (!S || S.ended) return; S.cur = S.gen(); S.buf = ''; S.lock = 0; say(S.cur.q); disp(); };
  function submit() {
    if (!S || S.ended || S.lock || !S.buf) return;
    const ok = Number(S.buf) === S.cur.a;
    if (ok) {
      S.lock = 1; S.got++; S.ok++; app.awardSharedReward(1); sOk(); hen(); stat(); run(null, S.got - 1);
      if (S.kind === 'tabla') { S.i++; if (S.i >= S.total) return setTimeout(tablaEnd, 1100); const g = $('nd-ti'); if (g) g.style.width = (S.i / S.total * 100) + '%'; const t = $('nd-ts'); if (t) t.textContent = (S.i + 1) + '/' + S.total; }
      setTimeout(nextQ, S.kind === 'reto' ? 250 : 500);
    } else {
      sNo(); S.lock = 1; const d = $('nd-disp'); if (d) { d.classList.add('shake'); setTimeout(() => d.classList.remove('shake'), 450); }
      if (S.kind === 'tabla') { S.i++; say(`Era <b>${S.cur.a}</b> 😅`); const g = $('nd-ti'); if (g) g.style.width = (S.i / S.total * 100) + '%'; if (S.i >= S.total) return setTimeout(tablaEnd, 1500); const t = $('nd-ts'); if (t) t.textContent = (S.i + 1) + '/' + S.total; setTimeout(nextQ, 1500); }
      else { say(`Era <b>${S.cur.a}</b> 😅`); setTimeout(nextQ, 450); }
    }
  }
  function tabla(n) {
    stopT(); const list = shuf(Array.from({ length: 10 }, (_, i) => i + 1)); let k = 0;
    S = { kind: 'tabla', back: tablaMenu, got: 0, ok: 0, i: 0, total: 10, n, l: { time: 9999 }, el: 0, pen: 0 };
    S.gen = () => { const b = list[k++ % 10]; return Math.random() < .5 ? mult(n, b) : mult(b, n); };
    typedFrame('<div class="nd-time"><i id="nd-ti" style="width:0"></i><b id="nd-ts">1/10</b></div>', '🥚 0/10'); S.goalTxt = 1; nextQ();
  }
  function tablaEnd() { if (!S) return; const pass = S.ok >= 8; endOv({ pass, title: pass ? '¡Tabla del ' + S.n + ' dominada!' : '¡Buen intento!', line: `Has llevado ${S.ok} de ${S.total} huevos al nido`, again: `app.nidoTabla(${S.n})`, menu: 'app.nidoTablaMenu()' }); }
  function reto(L) {
    stopT(); S = { kind: 'reto', back: retoMenu, L, got: 0, ok: 0, el: 0, pen: 0, l: { time: 60 }, gen: () => levelQ(L) };
    S.timeUp = () => { if (S.ended) return; const b = rdB(), rec = !b[L] || S.ok > b[L]; if (rec && S.ok > 0) { b[L] = S.ok; wrB(b); } const pass = S.ok >= GOAL[L - 1]; endOv({ pass, title: pass ? '¡Meta superada!' : '⏰ ¡Se acabó el tiempo!', line: `Llevaste ${S.ok} huevos · Meta: ${GOAL[L - 1]}${rec && S.ok > 0 ? ' · ¡Nuevo récord! 🏅' : ''}`, again: `app.nidoReto(${L})`, menu: 'app.nidoRetoMenu()' }); };
    typedFrame('<div class="nd-time" id="nd-tb"><i id="nd-ti"></i><b id="nd-ts">60 s</b></div>', '🥚 0'); nextQ(); last = Date.now(); tm = setInterval(tick, 100);
  }
  // --- emparejar ---
  function pares(L) {
    stopT(); const A = L === 1 ? [1, 5] : L === 2 ? [6, 10] : [2, 10], seen = {}, ps = [], N = window.innerHeight < 740 ? 6 : 8;
    for (let g = 0; g < 400 && ps.length < N; g++) { const a = rnd(A[0], A[1]), b = rnd(2, 10), p = a * b; if (!seen[p]) { seen[p] = 1; ps.push({ i: ps.length, a: `${a} × ${b}`, b: String(p), cr: Math.random() < .5 }); } }
    S = { kind: 'pares', back: paresMenu, pr: ps, l: shuf(ps.map(p => p.i)), r: shuf(ps.map(p => p.i)), sel: null, done: {}, err: 0, got: 0, ok: 0, total: ps.length, et: false, el: 0, pen: 0, l0: { time: 9999 } };
    frame(`<div class="nd-top"><button class="nd-x" onclick="app.nidoBack()">✕</button><div class="nd-time"><i id="nd-ti" style="width:0"></i><b id="nd-ts">Une las parejas</b></div><div class="nd-goal" id="nd-goal">🥚 0/${ps.length}</div></div>${henTalk(0)}<div class="nd-pg" id="nd-pg"></div><div class="nd-lane" id="nd-lane"><div class="nd-nest" id="nd-nest">${im(NEST, 'n')}</div><div class="nd-nestc" id="nd-nestc">🥚 0</div></div>`);
    say('Une cada multiplicación con su resultado 🥚'); pairsUI();
  }
  function pairsUI() {
    const L = S.l.map(i => `<button class="nd-pb${S.done[i] ? ' done' : ''}${S.sel && S.sel.s === 'a' && S.sel.i === i ? ' sel' : ''}" onclick="app.nidoPair('a',${i},this)">${S.pr[i].a}</button>`).join('');
    const Rr = S.r.map(i => `<button class="nd-pe${S.pr[i].cr ? ' cream' : ''}${S.done[i] ? ' done' : ''}${S.sel && S.sel.s === 'b' && S.sel.i === i ? ' sel' : ''}" onclick="app.nidoPair('b',${i},this)">${im(S.pr[i].cr ? EGG : EGG2)}<span>${S.pr[i].b}</span></button>`).join('');
    const g = $('nd-pg'); if (g) g.innerHTML = `<div class="nd-pc">${L}</div><div class="nd-pc">${Rr}</div>`;
  }
  function pair(s, i, el) {
    if (!S || S.kind !== 'pares' || S.ended) return;
    if (!S.sel || S.sel.s === s) { S.sel = { s, i }; return pairsUI(); }
    const ok = S.sel.i === i; S.sel = null;
    if (ok) {
      S.done[i] = 1; S.got++; if (!S.et) { S.ok++; app.awardSharedReward(1); } S.et = false; sOk(); hen(); pairsUI(); run(null, S.got - 1); stat();
      const t = $('nd-ti'); if (t) t.style.width = (S.got / S.total * 100) + '%'; say(pick(['¡Muy bien! 🎉', '¡Pareja! ⭐', '¡Eso es! 👏']));
      if (S.got >= S.total) setTimeout(() => { const sc = Math.max(0, S.total - S.err), pass = sc / S.total >= .8; endOv({ pass, title: pass ? '¡Todas emparejadas!' : '¡Buen intento!', line: `Errores: ${S.err} · ${S.ok} a la primera`, again: `app.nidoPares(${S.lv || 1})`, menu: 'app.nidoParesMenu()' }); }, 1100);
    } else { S.err++; S.et = true; sNo(); say('¡Casi! Prueba otra vez 🤔'); pairsUI(); document.querySelectorAll('.nd-pb:not(.done),.nd-pe:not(.done)').forEach(b => b.classList.add('shake')); }
  }
  document.addEventListener('keydown', e => {
    if (!S || S.ended || !scr() || scr().classList.contains('hidden') || !(S.kind === 'tabla' || S.kind === 'reto')) return;
    if (/^[0-9]$/.test(e.key)) app.nidoKey(e.key); else if (e.key === 'Backspace') app.nidoKey('b'); else if (e.key === 'Enter') app.nidoKey('ok');
  });
  Object.assign(app, {
    nidoOpen() { showOnly(); hub(); },
    nidoHub() { hub(); },
    nidoMenu() { menu(); },
    nidoTablaMenu() { tablaMenu(); }, nidoRetoMenu() { retoMenu(); }, nidoParesMenu() { paresMenu(); },
    nidoTabla(n) { tabla(n); }, nidoReto(L) { reto(L); }, nidoPares(L) { pares(L); if (S) S.lv = L; },
    nidoKey(k) { if (!S || S.ended || S.lock || !(S.kind === 'tabla' || S.kind === 'reto')) return; if (k === 'ok') return submit(); if (k === 'b') S.buf = S.buf.slice(0, -1); else if (S.buf.length < 5) S.buf += k; disp(); },
    nidoPair(s, i, el) { pair(s, i, el); },
    nidoBack() { const b = S && S.back; stopT(); if (S) S.ended = 1; if (b) b(); else hub(); },
    nidoIntro(L) { if (unlocked(L)) intro(L); },
    nidoGo(L) { play(L); },
    nidoExit() { stopT(); S = null; app.openDoor('tablas'); }
  });
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { stopT(); const e = $('screen-nido'); if (e) e.classList.add('hidden'); return prev.apply(app, arguments); };
})();
