/* Reorganización de la navegación (v3.25.0): inicio directo con el Nublo de rango
   como protagonista, parrillas de juegos por asignatura, barra inferior y últimos juegos.
   Solo reorganiza los menús: cada ficha llama a la misma función que llamaba su tarjeta
   antigua. No toca progreso, premios, estrellas ni preguntas. La única clave nueva es
   owl_academy_recientes_v1 (ids de los últimos juegos abiertos en este dispositivo).
   Cargar DESPUÉS de sec-dictado.js (última sección), antes de nucleo-final.js. */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // ---------- catálogo de juegos: id -> ficha y función que lo abre ----------
  // subj: lengua|mates|cono · group: encabezado dentro de la asignatura
  const CAT = [
    // Lengua · Ortografía
    { id: 'liga', subj: 'lengua', group: 'Ortografía', icon: '🔤', name: 'La Liga de las Letras', sub: 'Ortografía: G, J, B, V y C', kw: 'ortografia letras g j b v c deletreo', open: () => app.enterOrthographyAdventure() },
    { id: 'salta', subj: 'lengua', group: 'Ortografía', icon: '🐥', name: 'Salta y Escribe', sub: 'Ortografía saltando: b/v, g/j, h…', kw: 'ortografia saltar plataformas huevos dragon', open: () => app.saltaOpen() },
    { id: 'dictado', subj: 'lengua', group: 'Ortografía', icon: '🦉', name: 'El Dictado del Búho', sub: 'Escribe historias dictadas', kw: 'dictado escribir historia ia voz', open: () => app.dictadoOpen() },
    { id: 'silaba', subj: 'lengua', group: 'Ortografía', icon: '🔔', name: 'La Sílaba Fuerte', sub: 'Descubre la sílaba tónica', kw: 'silaba tonica acento aguda llana esdrujula', open: () => app.lgGame('silaba') },
    // Lengua · Gramática y vocabulario
    { id: 'sujeto', subj: 'lengua', group: 'Gramática y vocabulario', icon: '🧩', name: 'Sujeto y predicado', sub: 'Encuentra quién hace la acción', kw: 'sujeto predicado oracion gramatica taller', open: () => app.startSubjectPredicateGame() },
    { id: 'sinonimos', subj: 'lengua', group: 'Gramática y vocabulario', icon: '🎁', name: 'Sinónimos y antónimos', sub: 'Palabras parecidas y contrarias', kw: 'sinonimos antonimos vocabulario taller gemelas', open: () => app.openSynonymsHub() },
    { id: 'verbos', subj: 'lengua', group: 'Gramática y vocabulario', icon: '🧙', name: 'El Mago de los Verbos', sub: 'El verbo y su tiempo', kw: 'verbos pasado presente futuro gramatica', open: () => app.lgMenu('verbos') },
    { id: 'poli', subj: 'lengua', group: 'Gramática y vocabulario', icon: '🔀', name: 'Palabras con Doble Vida', sub: 'Una palabra, varios significados', kw: 'polisemicas significados vocabulario', open: () => app.lgMenu('poli') },
    // Lengua · Lectura
    { id: 'libro', subj: 'lengua', group: 'Lectura', icon: '📚', name: 'Las Aventuras de Nublo', sub: 'Lee el capítulo y responde', kw: 'libro lectura leer capitulo comprension', open: () => app.openLibro() },

    // Mates · Tablas
    { id: 'nido', subj: 'mates', group: 'Tablas', icon: '🥚', name: 'El Nido Matemático', sub: 'Tablas contrarreloj por niveles', kw: 'tablas multiplicar huevos contrarreloj', open: () => app.nidoOpen() },
    { id: 'corredor', subj: 'mates', group: 'Tablas', icon: '🏃', name: 'Corredor de las Tablas', sub: 'Corre, vuela y multiplica', kw: 'tablas multiplicar correr dragon carretera', open: () => app.runnerOpen() },
    { id: 'cocina1', subj: 'mates', group: 'Tablas', icon: '🧁', name: 'Cocina · Por una cifra', sub: 'Multiplicaciones con pollitos', kw: 'tablas multiplicaciones cocina bloque 1', open: () => app.startChickGame('mult') },
    { id: 'cocina2', subj: 'mates', group: 'Tablas', icon: '🧮', name: 'Cocina · ×10, 100 y 11', sub: 'Añadir ceros y el truco del 11', kw: 'tablas multiplicaciones cocina bloque 2 diez cien mil once', open: () => app.startChickGame('mult2') },
    { id: 'hoja', subj: 'mates', group: 'Tablas', icon: '📝', name: 'La hoja de operaciones', sub: '10 operaciones en papel', kw: 'hoja operaciones papel cuaderno bloque 3', open: () => app.openSheet() },
    { id: 'tabla', subj: 'mates', group: 'Tablas', icon: '🎯', name: 'Practica una tabla', sub: 'Elige la tabla del 1 al 12', kw: 'tablas multiplicar practicar', open: () => app.mxGame('tabla') },
    { id: 'reto60', subj: 'mates', group: 'Tablas', icon: '⏱️', name: 'Reto de 60 segundos', sub: '¿Cuántas haces en un minuto?', kw: 'tablas reto minuto contrarreloj', open: () => app.mxGame('reto') },
    { id: 'pares', subj: 'mates', group: 'Tablas', icon: '🔗', name: 'Empareja multiplicaciones', sub: 'Une operación y resultado', kw: 'tablas emparejar parejas multiplicaciones', open: () => app.mxGame('pares') },
    // Mates · Cálculo
    { id: 'cohete', subj: 'mates', group: 'Cálculo', icon: '🚀', name: 'Mayor, menor o igual', sub: 'Compara números de 4 cifras', kw: 'numeros comparar mayor menor igual cohete', open: () => app.startChickGame('compare') },
    { id: 'carrera', subj: 'mates', group: 'Cálculo', icon: '🚲', name: 'La Carrera de los Pollitos', sub: 'Ordena números grandes', kw: 'numeros ordenar carrera pollitos', open: () => app.startChickGame('order') },
    { id: 'abn', subj: 'mates', group: 'Cálculo', icon: '📒', name: 'El Cuaderno ABN', sub: 'Sumas y restas ABN por niveles', kw: 'abn sumas restas cuaderno rejilla', open: () => app.openAbnMenu() },
    { id: 'dmt', subj: 'mates', group: 'Cálculo', icon: '✖️', name: 'Doble, mitad y triple', sub: 'Cálculo mental', kw: 'doble mitad triple calculo mental', open: () => app.mxGame('dmt') },
    { id: 'duelo', subj: 'mates', group: 'Cálculo', icon: '⚔️', name: 'Modo competición', sub: 'Sumas y restas en duelo', badge: '2 jugadores', kw: 'competicion duelo dos jugadores sumas restas', open: () => app.openDuelo() },
    // Mates · Euros
    { id: 'cuenta', subj: 'mates', group: 'Euros', icon: '🪙', name: 'Cuenta el dinero', sub: 'Suma billetes y monedas', kw: 'euros dinero billetes monedas contar', open: () => app.mxGame('cuenta') },
    { id: 'paga', subj: 'mates', group: 'Euros', icon: '🛍️', name: 'Paga el precio', sub: 'Paga justo con billetes y monedas', kw: 'euros dinero pagar precio compras', open: () => app.mxGame('paga') },
    { id: 'alcanza', subj: 'mates', group: 'Euros', icon: '🤔', name: '¿Me alcanza?', sub: '¿Llega el dinero para comprar?', kw: 'euros dinero alcanza comprar sobra falta', open: () => app.mxGame('alcanza') },

    // Conocimiento · Mi cuerpo
    { id: 'huesos', subj: 'cono', group: 'Mi cuerpo', icon: '🦴', name: 'Los Huesos', sub: 'El esqueleto humano', kw: 'huesos esqueleto cuerpo', open: () => app.startBoneGame() },
    { id: 'musculos', subj: 'cono', group: 'Mi cuerpo', icon: '💪', name: 'Los Músculos', sub: 'Los músculos del cuerpo', kw: 'musculos cuerpo', open: () => app.startMuscleGame() },
    // Conocimiento · Los animales
    { id: 'clasifica', subj: 'cono', group: 'Los animales', icon: '🐾', name: 'Clasifica el animal', sub: 'Vertebrado o invertebrado', kw: 'animales vertebrados invertebrados clasificar', open: () => app.startVertGame() },
    { id: 'quiz', subj: 'cono', group: 'Los animales', icon: '🧠', name: 'El Quiz de los Animales', sub: 'Preguntas del Reino Animal', kw: 'animales quiz preguntas reino', open: () => app.startQuizGame() },
    { id: 'reino', subj: 'cono', group: 'Los animales', icon: '🦁', name: 'El Reino Animal', sub: '100 preguntas por niveles', kw: 'animales reino niveles preguntas', open: () => app.openReinoMenu() },
    { id: 'grupos', subj: 'cono', group: 'Los animales', icon: '🐠', name: 'Los 5 Grupos', sub: 'Peces, anfibios, reptiles, aves y mamíferos', kw: 'vertebrados grupos peces anfibios reptiles aves mamiferos videos', open: () => app.vtHome() },
    // Conocimiento · El mundo
    { id: 'safari', subj: 'cono', group: 'El mundo', icon: '🧭', name: 'El Gran Safari', sub: 'Curiosidades del mundo', kw: 'mundo curiosidades safari rios plantas lugares', open: () => app.startWorldGame() }
  ];
  const byId = {}; CAT.forEach(g => { byId[g.id] = g; });
  const SUBJ = {
    lengua: { name: 'Lengua', place: 'La Isla de las Palabras', icon: '📖', color: '#6366F1', soft: '#EEF2FF', exam: 'leng', groups: ['Ortografía', 'Gramática y vocabulario', 'Lectura'] },
    mates: { name: 'Mates', place: 'El Corral Matemático', icon: '🐥', color: '#F59E0B', soft: '#FFFBEB', exam: 'mates', groups: ['Tablas', 'Cálculo', 'Euros'] },
    cono: { name: 'Conocimiento', place: 'El Valle de los Dragones', icon: '🐉', color: '#14B8A6', soft: '#F0FDFA', exam: 'cono', groups: ['Mi cuerpo', 'Los animales', 'El mundo'] }
  };

  // ---------- últimos juegos (clave nueva, solo ids y fecha) ----------
  const REC_KEY = 'owl_academy_recientes_v1';
  const recLeer = () => {
    try {
      const v = JSON.parse(localStorage.getItem(REC_KEY) || '[]');
      return Array.isArray(v) ? v.filter(x => x && byId[x.id]) : [];
    } catch (e) { return []; }
  };
  const recGuardar = id => {
    const lista = [{ id: id, ts: Date.now() }].concat(recLeer().filter(x => x.id !== id)).slice(0, 6);
    try { localStorage.setItem(REC_KEY, JSON.stringify(lista)); } catch (e) {}
  };

  // ---------- estilos ----------
  const st = document.createElement('style');
  st.textContent = [
    '.nv-subj{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:16px;margin:10px 0;border-radius:20px;border:3px solid;background:#fff;cursor:pointer;font:inherit;box-shadow:0 5px 0 rgba(0,0,0,.08);transition:transform .15s}',
    '.nv-subj:active{transform:translateY(3px)}',
    '.nv-subj .nv-ico{font-size:2.6rem;flex:none;width:58px;text-align:center}',
    '.nv-subj h3{font-size:1.45rem;margin:0 0 2px;color:#1E1B4B}',
    '.nv-subj p{margin:0;color:#64748B;font-size:.92rem}',
    '.nv-h2{font-size:1.25rem;color:#4338CA;margin:16px 0 4px;text-align:left}',
    '.nv-rec-row{display:flex;gap:10px;overflow-x:auto;padding:6px 2px 10px;-webkit-overflow-scrolling:touch}',
    '.nv-rec{flex:0 0 118px;background:#fff;border:3px solid #E0E7FF;border-top:8px solid #6366F1;border-radius:16px;padding:10px 8px;cursor:pointer;font:inherit;text-align:center}',
    '.nv-rec .nv-ico{font-size:2rem;display:block}',
    '.nv-rec b{display:block;font-size:.85rem;line-height:1.2;margin-top:4px;color:#1E1B4B}',
    '.nv-head{display:flex;align-items:center;gap:10px;margin-bottom:6px}',
    '.nv-head h1{font-size:1.6rem;margin:0;color:#1E1B4B;text-align:left}',
    '.nv-head .nv-place{color:#64748B;font-size:.92rem;text-align:left}',
    '.nv-search{width:100%;box-sizing:border-box;padding:11px 14px;border:3px solid #E0E7FF;border-radius:16px;font:inherit;font-size:1rem;margin:8px 0 4px;background:#fff}',
    '.nv-chips{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 2px}',
    '.nv-chip{border:3px solid #E2E8F0;background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-weight:700;cursor:pointer;color:#475569}',
    '.nv-chip.on{color:#fff}',
    '.nv-group{font-size:1.15rem;color:#4338CA;margin:18px 0 8px;text-align:left}',
    '.nv-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.nv-tile{position:relative;background:#fff;border:3px solid #E0E7FF;border-top:8px solid #6366F1;border-radius:18px;padding:12px 10px;cursor:pointer;font:inherit;text-align:center;box-shadow:0 4px 0 rgba(0,0,0,.06);transition:transform .15s}',
    '.nv-tile:active{transform:translateY(3px)}',
    '.nv-tile .nv-ico{font-size:2.3rem;display:block;line-height:1.15}',
    '.nv-tile b{display:block;font-size:.98rem;line-height:1.2;margin:4px 0 2px;color:#1E1B4B}',
    '.nv-tile small{display:block;color:#64748B;font-size:.8rem;line-height:1.25}',
    '.nv-badge{position:absolute;top:8px;right:8px;background:#FEF3C7;border:2px solid #FCD34D;color:#92400E;border-radius:999px;padding:2px 8px;font-size:.68rem;font-weight:800}',
    '.nv-exam{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#F8FAFC;border:3px dashed #CBD5E1;border-radius:16px;padding:12px 14px;margin:20px 0 6px;cursor:pointer;font:inherit;color:#475569}',
    '.nv-exam b{color:#334155}',
    '.nv-empty{color:#64748B;text-align:center;padding:18px 6px}',
    '#nv-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:10px;width:min(500px,calc(100vw - 16px));z-index:40;display:none;background:#fff;border:3px solid #E0E7FF;border-radius:20px;box-shadow:0 8px 24px rgba(30,27,75,.18);padding:6px}',
    '#nv-bar.on{display:flex}',
    '#nv-bar button{flex:1;border:0;background:transparent;border-radius:14px;padding:7px 2px;font:inherit;font-weight:700;font-size:.78rem;color:#64748B;cursor:pointer}',
    '#nv-bar button span{display:block;font-size:1.35rem;line-height:1.15}',
    '#nv-bar button.on{background:#EEF2FF;color:#4338CA}',
    'body.nv-bar-on{padding-bottom:96px}',
    '.nv-owl-wrap{cursor:pointer}',
    '.nv-owl-wrap .owl-mascot.nv-celebrate{animation:owl-celebrate .7s ease-in-out}',
    '@media (max-width:360px){.nv-tile b{font-size:.9rem}.nv-subj h3{font-size:1.3rem}}'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- pantallas nuevas ----------
  const tile = g => '<button type="button" class="nv-tile" data-nv-id="' + g.id + '" data-nv-group="' + esc(g.group) + '"' +
    ' style="border-top-color:' + SUBJ[g.subj].color + '" onclick="app.navOpen(\'' + g.id + '\')">' +
    (g.badge ? '<span class="nv-badge">' + esc(g.badge) + '</span>' : '') +
    '<span class="nv-ico">' + g.icon + '</span><b>' + esc(g.name) + '</b><small>' + esc(g.sub) + '</small></button>';

  const evActual = () => {
    try { return Math.max(1, Math.min(3, +(JSON.parse(localStorage.getItem('owl_academy_exam_v1') || '{}').cur) || 1)); } catch (e) { return 1; }
  };
  const examTile = subj => '<button type="button" class="nv-exam" data-nv-exam="1" onclick="app.exMenu(\'' + SUBJ[subj].exam + '\')">' +
    '<span style="font-size:1.6rem;">📝</span><span><b>Practicar como en el examen</b><br>' +
    '<small>Modo examen · evaluación en curso: ' + evActual() + '.ª</small></span></button>';

  const subjectScreen = subj => {
    const S = SUBJ[subj];
    const chips = ['Todo'].concat(S.groups).map(gr =>
      '<button type="button" class="nv-chip' + (gr === 'Todo' ? ' on' : '') + '" data-nv-chip="' + esc(gr) + '"' +
      (gr === 'Todo' ? ' style="background:' + S.color + ';border-color:' + S.color + '"' : '') +
      ' onclick="app.navFilter(\'' + subj + '\',\'' + esc(gr) + '\')">' + esc(gr) + '</button>').join('');
    const groups = S.groups.map(gr =>
      '<div data-nv-groupbox="' + esc(gr) + '"><h2 class="nv-group">' + esc(gr) + '</h2><div class="nv-grid">' +
      CAT.filter(g => g.subj === subj && g.group === gr).map(tile).join('') + '</div></div>').join('');
    return '<div id="screen-nav-' + subj + '" class="hidden">' +
      '<div class="nv-head"><button class="btn btn-back" onclick="app.navHome()">⬅️ Inicio</button>' +
      '<div><h1>' + S.icon + ' ' + S.name + '</h1><div class="nv-place">' + S.place + ' · elige un juego</div></div></div>' +
      '<input type="search" class="nv-search" id="nv-search-' + subj + '" placeholder="🔎 Busca un juego: tablas, huesos, verbos…" aria-label="Buscar un juego de ' + S.name + '" oninput="app.navSearch(\'' + subj + '\',this.value)">' +
      '<div class="nv-chips">' + chips + '</div>' + groups +
      '<div class="nv-empty hidden" id="nv-empty-' + subj + '">🦉 No he encontrado ningún juego con eso. Prueba con otra palabra.</div>' +
      examTile(subj) + '</div>';
  };

  registrarSeccion({
    pantallas:
      '<div id="screen-inicio" class="hidden">' +
      '  <div class="academy-hero" style="padding-bottom:6px;">' +
      '    <span class="academy-star" style="top:18px;left:22px;font-size:1.6rem;">✦</span>' +
      '    <span class="academy-star" style="top:36px;right:24px;font-size:1.9rem;animation-delay:.8s;">★</span>' +
      '    <div class="nv-owl-wrap" id="nv-owl-slot" title="Toca a Nublo"></div>' +
      '    <div id="nv-version-slot"></div>' +
      '    <h1 style="color:#4338CA;font-size:2rem;margin:10px 0 4px;">¡La Academia del Búho Nublo!</h1>' +
      '    <p style="color:#475569;line-height:1.5;margin-bottom:6px;">Aprende, juega y consigue estrellas en cada aventura.</p>' +
      '  </div>' +
      '  <div id="nv-recientes" class="hidden"><h2 class="nv-h2">▶ Últimos juegos</h2><div class="nv-rec-row" id="nv-rec-row"></div></div>' +
      '  <h2 class="nv-h2">¿A qué quieres jugar hoy?</h2>' +
      ['lengua', 'mates', 'cono'].map(subj => {
        const S = SUBJ[subj];
        const topics = { lengua: 'Ortografía, gramática y lectura', mates: 'Tablas, cálculo y euros', cono: 'Mi cuerpo, los animales y el mundo' }[subj];
        return '<button type="button" class="nv-subj" style="border-color:' + S.color + ';background:linear-gradient(135deg,#fff,' + S.soft + ')" onclick="app.navGo(\'' + subj + '\')">' +
          '<span class="nv-ico">' + S.icon + '</span><span><h3>' + S.name + '</h3><p>' + S.place + ' · ' + topics + '</p></span></button>';
      }).join('') +
      '  <button type="button" class="nv-subj" style="border-color:#A78BFA;background:linear-gradient(135deg,#fff,#F5F3FF)" onclick="app.navGo(\'mochila\')">' +
      '    <span class="nv-ico">🎒</span><span><h3>Mi mochila</h3><p>Premios, diplomas, vales, dibujos y el libro de Nublo</p></span></button>' +
      '</div>' +
      subjectScreen('lengua') + subjectScreen('mates') + subjectScreen('cono') +
      '<div id="screen-nav-mochila" class="hidden">' +
      '  <div class="nv-head"><button class="btn btn-back" onclick="app.navHome()">⬅️ Inicio</button>' +
      '  <div><h1>🎒 Mi mochila</h1><div class="nv-place">Tus premios, diplomas, vales, dibujos y el libro</div></div></div>' +
      '  <div class="nv-grid">' +
      '    <button type="button" class="nv-tile" style="border-top-color:#A78BFA" onclick="app.openChickGallery()"><span class="nv-ico">🏅</span><b>Premios y diplomas</b><small>Tu galería de premios</small></button>' +
      '    <button type="button" class="nv-tile" style="border-top-color:#A78BFA" onclick="app.navDiplomas()"><span class="nv-ico">🎓</span><b>Mis diplomas</b><small>Un diploma por cada juego</small></button>' +
      '    <button type="button" class="nv-tile" style="border-top-color:#A78BFA" onclick="app.openArts()"><span class="nv-ico">🎨</span><b>Colorea tus premios</b><small>Dibujos para imprimir y colorear</small></button>' +
      '    <button type="button" class="nv-tile" style="border-top-color:#A78BFA" onclick="app.openVales()"><span class="nv-ico">🎟️</span><b>La tienda de vales</b><small>Cambia estrellas por vales</small></button>' +
      '    <button type="button" class="nv-tile" style="border-top-color:#6366F1" onclick="app.navOpen(\'libro\',\'mochila\')"><span class="nv-ico">📚</span><b>El Libro de Nublo</b><small>Lee y responde preguntas</small></button>' +
      '  </div>' +
      '</div>'
  });

  // ---------- el Nublo de rango, grande y protagonista (como en la ventana «¡Sígueme!») ----------
  // Se mueve el mismo <img> de la portada: nucleo-rango.js le pone la imagen según el
  // rango (búho base mientras dat-rangos.js llega diferido) y el cartel con su nivel
  // justo debajo; la animación al tocarlo es la de siempre (owl-celebrate en el CSS).
  const owl = document.querySelector('img.owl-mascot[data-img="owl"]');
  const slot = $('nv-owl-slot');
  if (owl && slot) {
    slot.appendChild(owl);
    owl.setAttribute('tabindex', '0');
    owl.setAttribute('role', 'button');
    owl.setAttribute('aria-label', 'Nublo, tu búho. Tócalo y se mueve');
    const celebrar = () => {
      owl.classList.remove('nv-celebrate'); void owl.offsetWidth; owl.classList.add('nv-celebrate');
    };
    owl.addEventListener('click', celebrar);
    owl.addEventListener('touchstart', celebrar, { passive: true });
    owl.addEventListener('animationend', () => owl.classList.remove('nv-celebrate'));
    owl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); celebrar(); } });
  }

  // ---------- barra inferior (solo en pantallas de menú) ----------
  const bar = document.createElement('nav');
  bar.id = 'nv-bar'; bar.setAttribute('aria-label', 'Ir a otra parte de la Academia');
  bar.innerHTML = [['inicio', '🏠', 'Inicio'], ['lengua', '📖', 'Lengua'], ['mates', '🐥', 'Mates'], ['cono', '🐉', 'Cono'], ['mochila', '🎒', 'Mochila']]
    .map(x => '<button type="button" data-nv-dest="' + x[0] + '" onclick="app.navGo(\'' + x[0] + '\')"><span>' + x[1] + '</span>' + x[2] + '</button>').join('');
  document.body.appendChild(bar);

  const MENU_SCREENS = {
    'screen-inicio': 'inicio', 'screen-nav-lengua': 'lengua', 'screen-nav-mates': 'mates',
    'screen-nav-cono': 'cono', 'screen-nav-mochila': 'mochila',
    'screen-lengua': 'lengua', 'screen-orthography-menu': 'lengua', 'screen-main-menu': 'lengua',
    'screen-syn-hub': 'lengua', 'screen-libro-menu': 'lengua',
    'screen-ck-menu': 'mates', 'screen-ck-numbers': 'mates', 'screen-ck-kitchen': 'mates',
    'screen-abn-menu': 'mates', 'screen-mt-tablas': 'mates', 'screen-mt-calculo': 'mates', 'screen-mt-euros': 'mates',
    'screen-dr-menu': 'cono', 'screen-dr-vert-menu': 'cono', 'screen-dr-reino-menu': 'cono',
    'screen-dr-world-menu': 'cono', 'screen-dr-body-menu': 'cono', 'screen-vt-home': 'cono', 'screen-vt-group': 'cono',
    'screen-mochila': 'mochila', 'screen-ck-gallery': 'mochila', 'screen-arts-menu': 'mochila', 'screen-vales': 'mochila'
  };
  const visibleScreen = () => {
    const e = Array.from(document.querySelectorAll('[id^="screen-"]')).find(x => !x.classList.contains('hidden'));
    return e ? e.id : '';
  };
  function refreshBar() {
    const dest = MENU_SCREENS[visibleScreen()];
    bar.classList.toggle('on', !!dest);
    document.body.classList.toggle('nv-bar-on', !!dest);
    bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.nvDest === dest));
  }
  if (window.MutationObserver) {
    new MutationObserver(refreshBar).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  setInterval(refreshBar, 600);

  // ---------- navegación ----------
  const filtros = { lengua: { group: 'Todo', q: '' }, mates: { group: 'Todo', q: '' }, cono: { group: 'Todo', q: '' } };
  const showOnly = id => {
    document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden'));
    const el = $(id); if (el) el.classList.remove('hidden');
    window.scrollTo({ top: 0 });
    if (app.updateSharedRewards) app.updateSharedRewards();
    refreshBar();
  };
  const theme = subj => {
    document.body.classList.remove('santa-theme', 'letter-theme', 'chick-theme', 'dragon-theme');
    if (subj === 'lengua') document.body.classList.add('letter-theme');
    if (subj === 'mates') document.body.classList.add('chick-theme');
    if (subj === 'cono') document.body.classList.add('dragon-theme');
  };

  function renderRecientes() {
    const box = $('nv-recientes'), row = $('nv-rec-row'); if (!box || !row) return;
    const rec = recLeer().slice(0, 4);
    box.classList.toggle('hidden', !rec.length);
    row.innerHTML = rec.map(x => {
      const g = byId[x.id];
      return '<button type="button" class="nv-rec" style="border-top-color:' + SUBJ[g.subj].color + '" onclick="app.navOpen(\'' + g.id + '\')">' +
        '<span class="nv-ico">' + g.icon + '</span><b>' + esc(g.name) + '</b></button>';
    }).join('');
  }

  function applyFilter(subj) {
    const scr = $('screen-nav-' + subj); if (!scr) return;
    const f = filtros[subj], q = norm(f.q).trim();
    let visibles = 0;
    scr.querySelectorAll('.nv-tile[data-nv-id]').forEach(t => {
      const g = byId[t.dataset.nvId];
      const okGroup = f.group === 'Todo' || g.group === f.group;
      const okQ = !q || norm(g.name + ' ' + g.sub + ' ' + g.group + ' ' + (g.kw || '')).indexOf(q) >= 0;
      const show = okGroup && okQ;
      t.style.display = show ? '' : 'none';
      if (show) visibles++;
    });
    scr.querySelectorAll('[data-nv-groupbox]').forEach(box => {
      const any = Array.from(box.querySelectorAll('.nv-tile')).some(t => t.style.display !== 'none');
      box.style.display = any ? '' : 'none';
    });
    const ex = scr.querySelector('[data-nv-exam]');
    if (ex) ex.style.display = (!q && f.group === 'Todo') ? '' : 'none';
    const empty = $('nv-empty-' + subj);
    if (empty) empty.classList.toggle('hidden', visibles > 0);
    scr.querySelectorAll('[data-nv-chip]').forEach(c => {
      const on = c.dataset.nvChip === f.group;
      c.classList.toggle('on', on);
      c.style.background = on ? SUBJ[subj].color : '';
      c.style.borderColor = on ? SUBJ[subj].color : '';
    });
  }

  Object.assign(app, {
    navHome() {
      app._ret = null; app._door = null; if (app._ev) { app._ev.dr = 0; app._ev.ck = 0; }
      theme(null); showOnly('screen-inicio'); renderRecientes();
      if (app.rangoPintar) app.rangoPintar();
    },
    navSubject(subj, group) {
      if (group && SUBJ[subj].groups.indexOf(group) >= 0) filtros[subj].group = group;
      theme(subj); showOnly('screen-nav-' + subj); applyFilter(subj);
    },
    navMochila() { theme(null); showOnly('screen-nav-mochila'); },
    navGo(dest) {
      if (dest === 'inicio') return app.navHome();
      if (dest === 'mochila') return app.navMochila();
      if (dest === 'lengua') return app.navSubject('lengua');
      // Mates y Conocimiento: al entrar desde fuera se respeta su animación de
      // entrada (una vez al día); si ya estamos en su parrilla, no se repite.
      if (dest === 'mates') {
        if (visibleScreen() === 'screen-nav-mates') return app.navSubject('mates');
        return app.enterChickAdventure();
      }
      if (dest === 'cono') {
        if (visibleScreen() === 'screen-nav-cono') return app.navSubject('cono');
        return app.enterDragonAdventure();
      }
    },
    navFilter(subj, group) { filtros[subj].group = group; applyFilter(subj); },
    navSearch(subj, q) { filtros[subj].q = q; applyFilter(subj); },
    navOpen(id, desde) {
      const g = byId[id]; if (!g) return;
      recGuardar(id);
      if (g.subj === 'mates') app._door = { 'Tablas': 'tablas', 'Cálculo': 'calculo', 'Euros': 'euros' }[g.group] || null;
      if (id === 'libro') {
        const back = document.querySelector('#screen-libro-menu .btn-back');
        if (back) {
          if (desde === 'mochila') { back.setAttribute('onclick', "app.navGo('mochila')"); back.textContent = '⬅️ Mi mochila'; }
          else { back.setAttribute('onclick', "app.navSubject('lengua')"); back.textContent = '⬅️ Lengua'; }
        }
      }
      g.open();
      // el botón de volver de los juegos del corral lleva a la parrilla de Mates
      if (['cocina1', 'cocina2', 'cohete', 'carrera'].indexOf(id) >= 0) {
        const b = $('ck-back');
        if (b) { b.textContent = '⬅️ Mates'; b.onclick = () => app.navSubject('mates'); }
      }
      refreshBar();
    },
    navDiplomas() {
      app.openChickGallery();
      setTimeout(() => {
        const h = Array.from(document.querySelectorAll('#ck-gallery .ck-col-title'))
          .find(e => e.textContent.indexOf('diplomas') >= 0) || document.querySelector('#ck-gallery .dp-list');
        if (h && h.scrollIntoView) { try { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
      }, 60);
    }
  });

  // ---------- redirigir los menús antiguos a las parrillas nuevas ----------
  // Se llama primero a la función anterior (limpieza de cada sección: parar
  // temporizadores, esconder iframes…) y después se muestra la pantalla nueva.
  const wrap = (name, fn) => {
    const prev = app[name] && app[name].bind(app);
    app[name] = function () { if (prev) prev.apply(app, arguments); return fn.apply(app, arguments); };
  };
  wrap('goToAcademyMenu', () => app.navHome());
  wrap('showAdventures', () => app.navHome());
  wrap('openLengua', () => app.navSubject('lengua'));
  wrap('openChickMenu', () => { const d = app._door; app._door = null; if (app._ev) app._ev.ck = 0; app.navSubject('mates', { tablas: 'Tablas', calculo: 'Cálculo', euros: 'Euros' }[d]); });
  wrap('openDragonMenu', () => { if (app._ev) app._ev.dr = 0; app.navSubject('cono'); });
  wrap('backFromGame', () => app.navSubject('cono'));
  app.mathHome = () => app.navSubject('mates');
  app.menuHome = () => app.navHome();
  app.openMochila = () => app.navMochila();
  app.openDoor = d => app.navSubject('mates', { tablas: 'Tablas', calculo: 'Cálculo', euros: 'Euros' }[d]);
  app.evOpen = a => app.navSubject(a === 'ck' ? 'mates' : 'cono');
  app.evHome = a => app.navSubject(a === 'ck' ? 'mates' : 'cono');
  // al salir del Corredor se vuelve a la parrilla de Mates (antes: dentro del Nido)
  app.runnerExit = function () {
    const e = $('screen-rn');
    if (e) { e.classList.add('hidden'); e.innerHTML = ''; }
    app._rnActivo = false;
    app.navSubject('mates', 'Tablas');
  };

  // ---------- botones de volver unificados en los menús que se conservan ----------
  const setBack = (sel, onclick, txt) => {
    const b = document.querySelector(sel);
    if (b) { b.setAttribute('onclick', onclick); b.textContent = txt; }
  };
  setBack('#screen-orthography-menu .back-academy', 'app.navHome()', '⬅️ Inicio');
  setBack('#screen-main-menu .back-academy', 'app.navHome()', '⬅️ Inicio');
  setBack('#screen-subject-game .btn-back', "app.navSubject('lengua')", '⬅️ Lengua');
  setBack('#screen-syn-hub .btn-back', "app.navSubject('lengua')", '⬅️ Lengua');
  setBack('#screen-section-hub .btn-back', 'app.enterOrthographyAdventure()', '⬅️ La Liga de las Letras');
  setBack('#screen-ck-kitchen .btn-back', "app.navSubject('mates')", '⬅️ Mates');
  setBack('#screen-ck-numbers .btn-back', "app.navSubject('mates')", '⬅️ Mates');
  setBack('#screen-abn-menu .btn-back', "app.navSubject('mates')", '⬅️ Mates');
  setBack('#screen-dr-vert-menu .btn-back', "app.navSubject('cono')", '⬅️ Conocimiento');
  setBack('#screen-dr-world-menu .btn-back', "app.navSubject('cono')", '⬅️ Conocimiento');
  setBack('#screen-dr-body-menu .btn-back', "app.navSubject('cono')", '⬅️ Conocimiento');
  setBack('#screen-dr-reino-menu .btn-back', "app.navSubject('cono')", '⬅️ Conocimiento');
  setBack('#screen-libro-menu .btn-back', "app.navSubject('lengua')", '⬅️ Lengua');
  setBack('#screen-ck-gallery .back-academy', "app.navGo('mochila')", '⬅️ Mi mochila');
  setBack('#screen-arts-menu .back-academy', "app.navGo('mochila')", '⬅️ Mi mochila');
  setBack('#screen-vales .back-academy', "app.navGo('mochila')", '⬅️ Mi mochila');
  // fuera la etiqueta «Arts»: es «Colorea tus premios», dentro de Mi mochila
  document.querySelectorAll('#screen-arts-menu .dr-eyebrow').forEach(e => { e.textContent = 'Mi mochila'; });

  // ---------- arranque directo en el inicio, sin tocar «¡Sígueme!» ----------
  app.navHome();
})();
