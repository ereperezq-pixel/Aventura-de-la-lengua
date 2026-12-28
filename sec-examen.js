/* Modo examen (v3.5.0): 15 preguntas por asignatura, 10 modelos fijos por evaluación. Solo usa el contenido de la evaluación en curso. */
(function () {
  const $ = id => document.getElementById(id);
  const KEY = 'owl_academy_exam_v1', CLAVE = '4321';
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const conf = o => { if (typeof confetti === 'function') { try { confetti(o); } catch (e) {} } };
  let S = { cur: 1, res: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // ---------- aleatorio con semilla (cada modelo siempre es el mismo examen) ----------
  const prng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mkR = seed => { const r = prng(seed); const R = { n: r, int: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: a => a[Math.floor(r() * a.length)], shuf: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } }; return R; };
  const withOpts = (R, right, wrongs) => { const opts = R.shuf([right].concat(wrongs)); return { opts, ok: opts.indexOf(right) }; };
  const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

  // ---------- generadores de preguntas (cada uno devuelve {key,q,pre?,opts,ok} o {key,q,pre?,a,comma?}) ----------
  const VT = () => window.VT_PUB || {}, LG = () => window.LG_DATA || {}, MX = () => window.MX_PUB || {};
  const GEN = {
    // ---- Conocimiento ----
    who(R) { const { G, ORDER } = VT(), g = R.pick(ORDER), w = R.pick(G[g].who); return { key: 'who' + w[0], q: `<div>${w[1].map(c => '💡 ' + esc(c)).join('<br>')}</div><b>¿Qué animal soy?</b>`, ...withOpts(R, w[0], w[2]) }; },
    grupo(R) { const { ANI, ORDER, GN } = VT(), a = R.pick(ANI); return { key: 'gr' + a[0], pre: `<div style="font-size:3rem;text-align:center;">${a[1]}</div>`, q: `¿A qué grupo de vertebrados pertenece <b>${esc(a[0])}</b>?`, ...withOpts(R, GN[a[2]], R.shuf(ORDER.filter(x => x !== a[2])).slice(0, 3).map(x => GN[x])) }; },
    sub(R) {
      const { G, ORDER } = VT(), g = R.pick(ORDER), d = G[g], it = R.pick(d.items), box = d.box.map(b => b.replace(/^\S+\s/, ''));
      return { key: 'sub' + it[0], pre: `<div style="font-size:3rem;text-align:center;">${it[1]}</div>`, q: `<b>${esc(it[0])}</b> es del grupo de los ${g === 'mamiferos' ? 'mamíferos' : g}. ¿En qué clase se incluye?`, opts: box, ok: it[2] };
    },
    pair(R) { const { G, ORDER } = VT(), g = R.pick(ORDER), d = G[g], p = R.pick(d.pairs); return { key: 'pa' + g + p[0], q: `${esc(G[g].n)}: ¿qué significa o cómo es <b>${esc(p[0])}</b>?`, ...withOpts(R, p[1], R.shuf(d.pairs.filter(x => x !== p)).slice(0, 3).map(x => x[1])) }; },
    cloze(R) {
      const { G, ORDER } = VT(), g = R.pick(ORDER), d = G[g], tx = R.pick(d.txts), blanks = tx.txt.map((p, i) => typeof p === 'string' ? -1 : i).filter(i => i >= 0), bi = R.pick(blanks), ans = tx.txt[bi][0];
      const sent = tx.txt.map((p, i) => typeof p === 'string' ? esc(p) : (i === bi ? '<b>_____</b>' : esc(p[0]))).join('');
      const pool = uniq(tx.bank.concat(blanks.filter(i => i !== bi).map(i => tx.txt[i][0]))).filter(w => w !== ans);
      const more = uniq([].concat(...ORDER.map(k => G[k].txts[0].bank))).filter(w => w !== ans && pool.indexOf(w) < 0);
      return { key: 'cl' + g + sent, q: `Completa: ${sent}`, ...withOpts(R, ans, R.shuf(pool).concat(R.shuf(more)).slice(0, 3)) };
    },
    meta(R) { const { META } = VT(), i = R.int(0, META.length - 2); return { key: 'me' + i, q: `En la metamorfosis de la rana, ¿qué etapa viene justo <b>después</b> de: «${esc(META[i])}»?`, ...withOpts(R, META[i + 1], R.shuf(META.filter((x, k) => k !== i + 1 && k !== i)).slice(0, 3)) }; },
    parts(R) {
      const { PEZ } = VT(), n = R.int(0, PEZ.length - 1), svg = `<svg viewBox="0 0 300 160" style="width:100%;max-width:300px;display:block;margin:0 auto;"><polygon points="235,80 285,45 285,115" fill="#38BDF8"/><ellipse cx="150" cy="80" rx="90" ry="40" fill="#7DD3FC"/><path d="M120,42 Q150,8 188,42Z" fill="#38BDF8"/><path d="M140,88 Q122,118 152,110Z" fill="#38BDF8"/><path d="M165,115 Q164,138 187,130Z" fill="#38BDF8"/><path d="M195,112 Q205,138 228,124Z" fill="#38BDF8"/><path d="M106,56 Q94,80 106,104" fill="none" stroke="#0369A1" stroke-width="4"/><circle cx="82" cy="72" r="5" fill="#0F172A"/>${PEZ.map((p, k) => `<circle cx="${p[1]}" cy="${p[2]}" r="${k === n ? 9 : 4}" fill="${k === n ? '#DC2626' : '#94A3B8'}" stroke="#fff" stroke-width="2"/>`).join('')}</svg>`;
      return { key: 'pz' + n, pre: svg, q: '¿Cómo se llama la parte del pez marcada en rojo?', ...withOpts(R, PEZ[n][0], R.shuf(PEZ.filter((x, k) => k !== n)).slice(0, 3).map(x => x[0])) };
    },
    lect(R) { const { LECT } = VT(), q = R.pick(LECT.q); return { key: 'lc' + q[0], pre: `<div style="background:#FFFBEB;border:2px solid #FCD34D;border-radius:12px;padding:8px;font-size:.95rem;line-height:1.45;">${esc(LECT.t)}</div>`, q: esc(q[0]), ...withOpts(R, q[1], q[2]) }; },
    // ---- Mates ----
    tabla(R) { const a = R.int(2, 10), b = R.int(1, 10); return { key: 'tb' + a + 'x' + b, q: `${a} × ${b} = ?`, a: a * b }; },
    mult10(R) { if (R.n() < .4) { const a = R.int(12, 99); return { key: 'm11' + a, q: `${a} × 11 = ?`, a: a * 11 }; } const a = R.int(2, 99), k = R.pick([10, 100, 1000]); return { key: 'm10' + a + '_' + k, q: `${a} × ${k} = ?`, a: a * k }; },
    dosx1(R) { const a = R.int(11, 99), b = R.int(2, 9); return { key: 'd1' + a + 'x' + b, q: `${a} × ${b} = ?`, a: a * b }; },
    dmt(R) { const k = R.int(0, 2); if (k === 0) { const n = R.int(10, 250); return { key: 'do' + n, q: `El <b>doble</b> de ${n} es…`, a: n * 2 }; } if (k === 1) { const n = R.int(5, 150) * 2; return { key: 'mi' + n, q: `La <b>mitad</b> de ${n} es…`, a: n / 2 }; } const n = R.int(5, 200); return { key: 'tr' + n, q: `El <b>triple</b> de ${n} es…`, a: n * 3 }; },
    sumres(R) { if (R.n() < .5) { const a = R.int(100, 899), b = R.int(100, 899); return { key: 'su' + a + '_' + b, q: `${a} + ${b} = ?`, a: a + b }; } const a = R.int(301, 999), b = R.int(100, a - 50); return { key: 're' + a + '_' + b, q: `${a} − ${b} = ?`, a: a - b }; },
    cuenta(R) { const { svgOf, DEN2 } = MX(), parts = Array.from({ length: R.int(3, 5) }, () => R.pick(DEN2)), sum = parts.reduce((x, y) => x + y, 0); return { key: 'cu' + parts.join('_'), pre: `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">${parts.map(c => `<span style="display:inline-block;height:54px;">${svgOf(c).replace('<svg ', '<svg style="height:54px;width:auto" ')}</span>`).join('')}</div>`, q: '¿Cuántos euros hay en total? (usa la coma para los céntimos)', a: sum / 100, comma: true }; },
    alcanza(R) { const { svgOf, DEN1, eur } = MX(), parts = Array.from({ length: R.int(2, 4) }, () => R.pick(DEN1)), have = parts.reduce((x, y) => x + y, 0), price = Math.max(100, have + (R.n() < .5 ? 1 : -1) * R.int(1, 15) * 100), d = Math.abs(have - price), right = have >= price ? `Me sobran ${eur(d)}` : `Me faltan ${eur(d)}`;
      const wr = uniq([have >= price ? `Me faltan ${eur(d)}` : `Me sobran ${eur(d)}`, `Me sobran ${eur(d + 200)}`, `Me faltan ${eur(d + 300)}`, `Me sobran ${eur(d + 100)}`]).filter(x => x !== right).slice(0, 3);
      return { key: 'al' + parts.join('_') + price, pre: `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">${parts.map(c => `<span style="display:inline-block;height:54px;">${svgOf(c).replace('<svg ', '<svg style="height:54px;width:auto" ')}</span>`).join('')}</div>`, q: `Tienes este dinero y quieres comprar un libro que cuesta <b>${eur(price)}</b>. ¿Qué pasa?`, ...withOpts(R, right, wr) };
    },
    // ---- Lengua ----
    verbo(R) { const s = R.pick(LG().VERBOS), v = s.match(/\[([^\]]+)\]/)[1], w = uniq(s.replace(/[\[\]]/g, '').split(' ').map(x => x.replace(/[.,]/g, ''))); return { key: 'vb' + s, pre: `<div style="font-size:1.2rem;font-weight:700;text-align:center;">${esc(s.replace(/[\[\]]/g, ''))}</div>`, q: 'Elige el <b>verbo</b> de la oración.', opts: w, ok: w.indexOf(v) }; },
    tiempo(R) { const x = R.pick(LG().TIEMPOS).split('|'), v = x[0].match(/\[([^\]]+)\]/)[1]; return { key: 'ti' + x[0], pre: `<div style="font-size:1.2rem;font-weight:700;text-align:center;">${esc(x[0].replace(/[\[\]]/g, ''))}</div>`, q: `El verbo <b>${esc(v)}</b> está en…`, opts: ['Pasado', 'Presente', 'Futuro'], ok: ['P', 'R', 'F'].indexOf(x[1]) }; },
    polisig(R) { const P = LG().POLI, ws = Object.keys(P), w = R.pick(ws), j = R.int(1, 2), s = R.pick(P[w][j]), def = P[w][0]; const third = P[R.pick(ws.filter(x => x !== w))][0][R.int(0, 1)]; return { key: 'ps' + s, pre: `<div style="font-size:1.15rem;font-weight:700;text-align:center;">«${esc(s.replace('___', w))}»</div>`, q: `¿Qué significa <b>${w}</b> en esta frase?`, ...withOpts(R, def[j - 1], [def[2 - j], third]) }; },
    policomp(R) { const P = LG().POLI, ws = Object.keys(P), w = R.pick(ws), s = R.pick(P[w][R.int(1, 2)]); return { key: 'pc' + s, q: `Completa: «${esc(s).replace('___', '<b>_____</b>')}»`, ...withOpts(R, w, R.shuf(ws.filter(x => x !== w)).slice(0, 3)) }; },
    polidet(R) { const P = LG().POLI, ws = Object.keys(P), w = R.pick(ws), s = R.pick(P[w][R.int(1, 2)]), txt = s.replace('___', w), words = uniq(txt.replace(/[.,¡!¿?]/g, '').split(' ')), others = R.shuf(words.filter(x => x.toLowerCase() !== w && x.length > 2)).slice(0, 3), opts = R.shuf([w].concat(others)); return { key: 'pd' + s, pre: `<div style="font-size:1.15rem;font-weight:700;text-align:center;">«${esc(txt)}»</div>`, q: 'Elige la palabra que puede tener <b>varios significados</b>.', opts, ok: opts.indexOf(w) }; },
    silaba(R) { let w = R.pick(LG().SILABAS); for (let t = 0; t < 40 && uniq(w.toLowerCase().split('-')).length < w.split('-').length; t++) w = R.pick(LG().SILABAS); const sy = w.split('-'), idx = sy.findIndex(s => /[A-ZÁÉÍÓÚ]/.test(s)), low = sy.map(s => s.toLowerCase()); return { key: 'si' + w, q: `¿Cuál es la <b>sílaba tónica</b> de <b>${low.join('')}</b>?`, opts: low, ok: idx, why: low.join('-') }; }
  };
  const SPEC = {
    cono: { name: 'Conocimiento del Medio', icon: '🐉', col: 'dragons', 1: [['who', 3], ['grupo', 3], ['sub', 2], ['pair', 2], ['cloze', 2], ['parts', 1], ['lect', 1], ['meta', 1]] },
    mates: { name: 'Matemáticas', icon: '🐥', col: 'chicks', 1: [['tabla', 4], ['mult10', 2], ['dosx1', 2], ['dmt', 2], ['sumres', 2], ['cuenta', 2], ['alcanza', 1]] },
    leng: { name: 'Lengua', icon: '📖', col: 'santa', 1: [['verbo', 3], ['tiempo', 3], ['polisig', 3], ['policomp', 2], ['polidet', 1], ['silaba', 3]] }
  };
  const NQ = 15, NM = 10;
  function build(subj, ev, model) {
    const spec = SPEC[subj][ev]; if (!spec) return null;
    const R = mkR(({ cono: 11, mates: 23, leng: 37 }[subj]) * 100003 + ev * 7919 + model * 104729), used = {}, out = [];
    spec.forEach(([g, n]) => { for (let i = 0; i < n; i++) { let q = null; for (let t = 0; t < 60; t++) { q = GEN[g](R); if (!used[q.key]) break; } used[q.key] = 1; out.push(q); } });
    // el orden de las preguntas también depende del modelo
    return mkR(model * 31 + ev).shuf(out).slice(0, NQ);
  }

  // ---------- pantallas ----------
  const st = document.createElement('style');
  st.textContent = `.ex-box{background:#fff;border:3px solid #FDBA74;border-radius:18px;padding:12px;margin:10px 0;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.ex-q{font-size:1.1rem;font-weight:700;margin:8px 0;line-height:1.45}
  .ex-opt{display:block;width:100%;text-align:left;margin:6px 0;padding:12px;border:3px solid #CBD5E1;border-radius:14px;background:#fff;font-size:1rem;font-family:inherit}.ex-opt.sel{border-color:#EA580C;background:#FFEDD5}
  .ex-models{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.ex-models button{padding:10px 0;border:3px solid #FDBA74;border-radius:12px;background:#FFF7ED;font-size:1.15rem;font-weight:800;font-family:inherit;position:relative}.ex-models button small{display:block;font-size:.62rem;color:#B45309}.ex-models button.done{background:#DCFCE7;border-color:#16A34A}
  .ex-ev{display:flex;gap:6px;margin:8px 0}.ex-ev button{flex:1;padding:8px 0;border:3px solid #CBD5E1;border-radius:12px;background:#fff;font-weight:800;font-family:inherit}.ex-ev button.on{border-color:#EA580C;background:#FFEDD5}.ex-ev button.cur::after{content:' ●';color:#16A34A}
  .ex-kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ex-kp button{padding:13px 0;font-size:1.4rem;font-weight:800;border:3px solid #CBD5E1;border-radius:14px;background:#fff;font-family:inherit}
  .ex-disp{font-size:1.8rem;font-weight:800;text-align:center;border:3px solid #CBD5E1;border-radius:14px;padding:6px;min-height:2.8rem;background:#F8FAFC;margin:6px 0}`;
  document.head.appendChild(st);
  registrarSeccion({ pantallas: '<div id="screen-ex" class="hidden"></div>' });
  const card = (fn) => `<div class="academy-card" onclick="${fn}"><div class="academy-icon">📝</div><div><h3>Modo examen</h3><p>15 preguntas por modelo y 10 modelos distintos. ¡Practica como en el examen de verdad!</p></div></div>`;
  const addCard = (rootSel, subj, where) => { const r = document.querySelector(rootSel); if (!r) return; const tmp = document.createElement('div'); tmp.innerHTML = card(`app.exMenu('${subj}')`); const c = tmp.firstChild; const h = r.querySelector(where || 'p'); if (h) h.insertAdjacentElement('afterend', c); else r.appendChild(c); };
  addCard('#screen-lengua', 'leng', 'p'); addCard('#screen-ck-menu', 'mates', 'p'); addCard('#screen-dr-menu', 'cono', 'p');
  const showOnly = () => { document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden')); $('screen-ex').classList.remove('hidden'); window.scrollTo({ top: 0 }); };
  const exitFn = { leng: 'app.openLengua()', mates: 'app.mathHome()', cono: 'app.openDragonMenu()' };
  const back = (fn, t) => `<div style="display:flex;margin-bottom:6px;"><button class="btn btn-back" onclick="${fn}">⬅️ ${t || 'Salir'}</button></div>`;
  let E = null, viewEv = null;
  const evName = n => ['', '1.ª', '2.ª', '3.ª'][n] + ' evaluación';
  const rk = (s, ev, m) => s + '|' + ev + '|' + m;

  function menu(subj) {
    E = { subj }; showOnly(); const ev = viewEv || S.cur, sp = SPEC[subj], has = !!sp[ev];
    const evs = [1, 2, 3].map(n => `<button class="${n === ev ? 'on' : ''} ${n === S.cur ? 'cur' : ''}" onclick="app.exEv('${subj}',${n})">${n}.ª</button>`).join('');
    let body;
    if (!has) body = `<div class="feedback-box" style="text-align:center;">Todavía no hay contenido de la ${evName(ev)}. Los juegos que añadamos a partir de ahora estarán aquí.</div>`;
    else { const mods = Array.from({ length: NM }, (_, i) => { const r = S.res[rk(subj, ev, i + 1)]; return `<button class="${r && r.best >= 12 ? 'done' : ''}" onclick="app.exStart('${subj}',${ev},${i + 1})">${i + 1}<small>${r ? '🏅' + r.best + '/15' : 'nuevo'}</small></button>`; }).join(''); body = `<p style="color:#64748B;font-size:.9rem;">Elige un modelo. Cada modelo siempre tiene las mismas 15 preguntas; con 12 aciertos o más ganas premio la primera vez.</p><div class="ex-box"><div class="ex-models">${mods}</div></div>`; }
    $('screen-ex').innerHTML = back(exitFn[subj], 'Volver') + `<h1 style="font-size:1.5rem;margin:4px 0;">📝 Examen de ${sp.name}</h1><p style="margin:0;color:#64748B;">Evaluación en curso: <b>${evName(S.cur)}</b></p><div class="ex-ev">${evs}</div>${body}
      <details style="margin-top:14px;"><summary style="color:#64748B;font-size:.9rem;">🔑 Solo para papás: cambiar de evaluación</summary><div class="ex-box"><p style="font-size:.9rem;margin:0 0 6px;">Cuando se haga el examen real, cierra la evaluación: el contenido que se añada desde entonces será de la siguiente.</p><input id="ex-key" type="password" inputmode="numeric" placeholder="Clave" style="padding:8px;border-radius:10px;border:2px solid #CBD5E1;width:110px;text-align:center;"> <button class="btn btn-purple" onclick="app.exClose('${subj}',1)">⏭️ Cerrar la ${evName(S.cur)}</button> <button class="btn" onclick="app.exClose('${subj}',-1)">↩️ Reabrir la anterior</button><div id="ex-msg" style="font-weight:700;margin-top:6px;"></div></div></details>`;
  }
  function question() {
    const q = E.qs[E.i], isN = q.a !== undefined;
    $('screen-ex').innerHTML = back('app.exAskExit()', 'Salir') + `<div style="display:flex;justify-content:space-between;font-weight:700;color:#64748B;font-size:.9rem;"><span>${SPEC[E.subj].icon} Modelo ${E.model}</span><span>Pregunta ${E.i + 1} de ${E.qs.length}</span></div><div class="ex-box">${q.pre || ''}<div class="ex-q">${q.q}</div>${isN ? `<div class="ex-disp" id="ex-d">&nbsp;</div><div class="ex-kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="app.exKey('${n}')">${n}</button>`).join('')}<button onclick="app.exKey('${q.comma ? ',' : 'c'}')">${q.comma ? ',' : '🧹'}</button><button onclick="app.exKey('0')">0</button><button onclick="app.exKey('b')">⌫</button></div>` : q.opts.map((o, k) => `<button class="ex-opt ${E.ans[E.i] === k ? 'sel' : ''}" onclick="app.exPick(${k})">${esc(o)}</button>`).join('')}</div><button class="btn btn-primary" style="width:100%;" onclick="app.exNext()">${E.i + 1 >= E.qs.length ? '🏁 Terminar el examen' : 'Siguiente ➡️'}</button>`;
    if (isN) dispN();
  }
  const dispN = () => { const d = $('ex-d'); if (d) d.innerHTML = esc(E.ans[E.i] || '') || '&nbsp;'; };
  const isOk = (q, a) => q.a !== undefined ? (a !== undefined && a !== '' && Math.abs(Number(String(a).replace(',', '.')) - q.a) < 0.001) : a === q.ok;
  const show = (q, a) => q.a !== undefined ? String(q.a).replace('.', ',') : esc(q.opts[q.ok]);
  function result() {
    let sc = 0; E.qs.forEach((q, i) => { if (isOk(q, E.ans[i])) sc++; });
    const nota = (sc * 10 / E.qs.length).toFixed(1).replace('.', ','), k = rk(E.subj, E.ev, E.model), prev = S.res[k] || { best: 0, prize: false }, pass = sc >= 12;
    let prize = ''; if (pass && !prev.prize) { prize = app.prizeBoxHtml(app.awardPrize(SPEC[E.subj].col)); conf({ particleCount: 130, spread: 90, origin: { y: .6 } }); }
    S.res[k] = { best: Math.max(prev.best, sc), prize: prev.prize || pass, tries: (prev.tries || 0) + 1 }; save();
    if (sc > 0 && app.awardSharedReward) app.awardSharedReward(Math.min(sc, 10));
    const fails = E.qs.map((q, i) => [q, i]).filter(x => !isOk(x[0], E.ans[x[1]]));
    $('screen-ex').innerHTML = back(`app.exMenu('${E.subj}')`, 'Volver a los modelos') + `<div class="ex-box" style="text-align:center;"><div style="font-size:3rem;">${sc >= 13 ? '🏆' : sc >= 9 ? '👍' : '💪'}</div><h2>Nota: ${nota} / 10</h2><p style="font-size:1.1rem;">Has acertado <b>${sc}</b> de ${E.qs.length}.</p>${prize}${pass ? '' : '<p style="color:#64748B;">Con 12 aciertos o más ganas el premio de este modelo.</p>'}</div>` +
      (fails.length ? `<div class="ex-box"><h3 style="margin:0 0 6px;">Repasa lo que has fallado</h3>${fails.map(([q, i]) => `<div style="border-top:2px solid #E2E8F0;padding:8px 0;"><div style="font-size:.9rem;">${q.q}</div><div style="color:#B91C1C;font-size:.9rem;">Tu respuesta: ${E.ans[i] === undefined || E.ans[i] === '' ? '(sin responder)' : q.a !== undefined ? esc(E.ans[i]) : esc(q.opts[E.ans[i]])}</div><div style="color:#15803D;font-weight:700;">Correcta: ${show(q)}</div></div>`).join('')}</div>` : '<div class="feedback-box feedback-correct" style="text-align:center;">¡Examen perfecto! 🎉</div>') +
      `<button class="btn btn-primary" style="width:100%;" onclick="app.exStart('${E.subj}',${E.ev},${E.model})">🔁 Repetir este modelo</button>`;
    window.scrollTo({ top: 0 });
  }
  Object.assign(app, {
    exMenu(subj) { viewEv = viewEv || null; menu(subj); },
    exEv(subj, n) { viewEv = n; menu(subj); },
    exStart(subj, ev, model) { const qs = build(subj, ev, model); if (!qs) return menu(subj); E = { subj, ev, model, qs, i: 0, ans: [] }; showOnly(); question(); },
    exPick(k) { E.ans[E.i] = k; question(); },
    exKey(k) { let b = E.ans[E.i] || ''; if (k === 'b') b = b.slice(0, -1); else if (k === 'c') b = ''; else if (k === ',') { if (b && b.indexOf(',') < 0) b += ','; } else if (b.length < 7) b += k; E.ans[E.i] = b; dispN(); },
    exNext() { const q = E.qs[E.i], a = E.ans[E.i]; if (a === undefined || a === '') { if (!window.confirm('No has respondido esta pregunta. ¿Seguimos igualmente?')) return; } E.i++; if (E.i >= E.qs.length) result(); else { question(); window.scrollTo({ top: 0 }); } },
    exAskExit() { if (window.confirm('¿Salir del examen? Se perderá lo que llevas.')) menu(E.subj); },
    exClose(subj, d) {
      const k = $('ex-key'), m = $('ex-msg'); if (!k || k.value.trim() !== CLAVE) { if (m) m.textContent = '❌ Clave incorrecta'; return; }
      const nx = S.cur + d; if (nx < 1 || nx > 3) { m.textContent = nx < 1 ? 'Ya estás en la 1.ª evaluación.' : 'La 3.ª es la última evaluación.'; return; }
      if (d > 0 && !window.confirm(`¿Cerrar la ${evName(S.cur)} y pasar a la ${evName(nx)}?`)) return;
      S.cur = nx; viewEv = nx; save(); menu(subj);
    }
  });
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { $('screen-ex').classList.add('hidden'); return prev.apply(app, arguments); };
  window.EXAM_BUILD = build;
})();
