/* Los 5 Grupos de Vertebrados (Conocimiento, v3.1.0): vídeo + juegos por grupo, sopa de letras y clasificador general. */
(function () {
  const $ = id => document.getElementById(id);
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const conf = o => { if (typeof confetti === 'function') { try { confetti(o); } catch (e) {} } };

  // ================= DATOS =================
  const G = {
    peces: { n: 'Los Peces', e: '🐟', v: ['Gkcda1AY9WA'], resp: 'branquias',
      txt: ['Los peces son animales ', ['vertebrados'], '. Viven en el ', ['agua'], ' y respiran por las ', ['branquias'], '. Su cuerpo está cubierto de ', ['escamas'], ' y se mueven con las ', ['aletas'], '. Son ', ['ovíparos'], ': nacen de huevos.'], bank: ['pulmones', 'plumas', 'vivíparos'],
      pairs: [['Aleta caudal', 'Es la cola: sirve para impulsarse'], ['Branquias', 'Con ellas respiran en el agua'], ['Escamas', 'Cubren y protegen su piel'], ['Ovíparos', 'Nacen de huevos'], ['Alevines', 'Así se llaman las crías']],
      box: ['🦴 Óseos (con huesos)', '🌀 Cartilaginosos'], items: [['Sardina', '🐟', 0], ['Atún', '🐟', 0], ['Dorada', '🐟', 0], ['Pez payaso', '🐠', 0], ['Trucha', '🐟', 0], ['Tiburón', '🦈', 1], ['Raya', '🐟', 1], ['Tintorera', '🦈', 1]],
      who: [['Tiburón', ['Vivo en el mar.', 'Respiro por branquias y mi esqueleto es de cartílago.', 'Tengo muchos dientes y soy carnívoro.'], ['Delfín', 'Atún', 'Cocodrilo']], ['Pez payaso', ['Vivo entre anémonas de colores.', 'Tengo aletas y escamas.', 'Soy naranja con rayas blancas.'], ['Sardina', 'Salmón', 'Tortuga']], ['Salmón', ['Nazco en un río.', 'Viajo al mar y vuelvo al río para poner huevos.', 'Mi carne es rosada.'], ['Caballito de mar', 'Rana', 'Pato']], ['Caballito de mar', ['Soy un pez, aunque no lo parezca.', 'Tengo la cabeza como la de un caballo.', 'El macho lleva los huevos en una bolsa.'], ['Salamandra', 'Tortuga', 'Delfín']], ['Raya', ['Tengo el cuerpo plano como una alfombra.', 'Mi esqueleto es de cartílago.', 'Vivo cerca del fondo del mar.'], ['Pulpo', 'Estrella de mar', 'Sapo']]] },
    anfibios: { n: 'Los Anfibios', e: '🐸', v: ['P-92RX0XqCc'],
      txt: ['Los anfibios tienen la piel ', ['desnuda'], ' y ', ['húmeda'], '. Son ', ['ovíparos'], ': ponen huevos en el agua. Sufren una ', ['metamorfosis'], '. Los renacuajos respiran por ', ['branquias'], ' y los adultos por ', ['pulmones'], ' y por la piel.'], bank: ['escamas', 'plumas', 'pelo'],
      pairs: [['Renacuajo', 'Cría con cola que vive en el agua'], ['Metamorfosis', 'Cambio de larva acuática a adulto'], ['Piel húmeda', 'Les ayuda a respirar'], ['Salamandra', 'Anfibio que conserva la cola de adulto'], ['Rana', 'Anfibio sin cola que salta']],
      box: ['🐸 Sin cola de adultos', '💧 Con cola de adultos'], items: [['Rana verde', '🐸', 0], ['Sapo común', '🐸', 0], ['Rana arborícola', '🐸', 0], ['Sapo partero', '🐸', 0], ['Salamandra', '💧', 1], ['Tritón', '💧', 1], ['Ajolote', '💧', 1]],
      who: [['Rana', ['Cuando nazco vivo en el agua y tengo cola.', 'De pequeña respiro por branquias y de adulta por pulmones.', 'Salto muy bien con mis patas traseras.'], ['Lagarto', 'Pez payaso', 'Tortuga']], ['Salamandra', ['Mi piel es húmeda y suave.', 'Tengo cuatro patas y cola, también de adulta.', 'Soy negra con manchas amarillas.'], ['Lagarto', 'Serpiente', 'Rana']], ['Sapo', ['Mi piel es más rugosa que la de la rana.', 'Camino y doy saltos cortos.', 'Pongo los huevos en el agua.'], ['Cocodrilo', 'Tortuga', 'Salmón']], ['Renacuajo', ['Vivo en el agua.', 'Tengo cola y respiro por branquias.', 'Seré una rana cuando crezca.'], ['Alevín', 'Oruga', 'Cría de tortuga']]] },
    reptiles: { n: 'Los Reptiles', e: '🦎', v: null,
      txt: ['Los reptiles son animales ', ['vertebrados'], ' con la piel cubierta de ', ['escamas'], '. Respiran por ', ['pulmones'], ' y son ', ['ovíparos'], '. La mayoría tiene cuatro ', ['patas'], ' cortas, pero las ', ['serpientes'], ' no tienen y se desplazan reptando.'], bank: ['branquias', 'plumas', 'vivíparos'],
      pairs: [['Tortuga', 'Tiene un caparazón'], ['Serpiente', 'Cuerpo alargado, sin patas: repta'], ['Lagarto', 'Cuerpo alargado, cuatro patas cortas y cola'], ['Cocodrilo', 'Carnívoro, vive en el agua y tiene escamas muy duras'], ['Escamas', 'Cubren su piel']],
      box: ['🐊 Cocodrilos', '🐢 Tortugas', '🐍 Serpientes', '🦎 Lagartos'], items: [['Cocodrilo del Nilo', '🐊', 0], ['Caimán', '🐊', 0], ['Tortuga marina', '🐢', 1], ['Tortuga de tierra', '🐢', 1], ['Cobra', '🐍', 2], ['Pitón', '🐍', 2], ['Camaleón', '🦎', 3], ['Iguana', '🦎', 3]],
      who: [['Tortuga', ['Llevo mi casa a cuestas.', 'Tengo un caparazón duro.', 'Soy lenta y pongo huevos en la arena.'], ['Caracol', 'Armadillo', 'Rana']], ['Serpiente', ['No tengo patas.', 'Me desplazo reptando.', 'Mi piel es de escamas y la cambio varias veces.'], ['Lombriz', 'Rana', 'Pez globo']], ['Cocodrilo', ['Vivo en ríos y pantanos.', 'Tengo la piel de escamas muy duras.', 'Soy carnívoro y tengo muchos dientes.'], ['Tiburón', 'Rana', 'Foca']], ['Camaleón', ['Mi lengua es larguísima.', 'Cambio de color.', 'Tengo cuatro patas y cola.'], ['Salamandra', 'Gorrión', 'Ardilla']]] },
    aves: { n: 'Las Aves', e: '🐦', v: ['ErjHrJKbfDE'],
      txt: ['Las aves son animales ', ['vertebrados'], ' con el cuerpo cubierto de ', ['plumas'], '. Tienen un pico duro y dos ', ['alas'], '. Respiran por ', ['pulmones'], ' y son ', ['ovíparas'], ': los adultos ', ['incuban'], ' los huevos para darles calor.'], bank: ['escamas', 'branquias', 'pelo'],
      pairs: [['Rapaces', 'Garras y pico fuertes y afilados'], ['Corredoras', 'Alas pequeñas y patas fuertes'], ['Nadadoras', 'Dedos unidos por una membrana'], ['Pájaros', 'Cuerpo pequeño y pico corto'], ['Plumas', 'Cubren su cuerpo y les ayudan a volar']],
      box: ['🦅 Rapaces', '🏃 Corredoras', '🦆 Nadadoras', '🐦 Pájaros'], items: [['Águila', '🦅', 0], ['Búho', '🦉', 0], ['Avestruz', '🪶', 1], ['Ñandú', '🪶', 1], ['Pato', '🦆', 2], ['Cisne', '🦢', 2], ['Gorrión', '🐦', 3], ['Canario', '🐤', 3]],
      who: [['Búho', ['Veo muy bien de noche.', 'Tengo garras y pico afilados.', 'Cazo ratones.'], ['Gorrión', 'Pato', 'Avestruz']], ['Pato', ['Tengo los dedos unidos por una membrana.', 'Me encanta nadar.', 'Mi pico es plano.'], ['Águila', 'Gorrión', 'Avestruz']], ['Avestruz', ['Soy la mayor de las aves.', 'No puedo volar, pero corro muy rápido.', 'Tengo alas pequeñas y patas fuertes.'], ['Búho', 'Pato', 'Colibrí']], ['Cigüeña', ['Hago el nido en lo alto de torres y campanarios.', 'Viajo a África en otoño.', 'Tengo las patas y el pico largos y rojos.'], ['Gorrión', 'Pato', 'Pingüino']]] },
    mamiferos: { n: 'Los Mamíferos', e: '🐶', v: ['i2pYf03Trnw', '3_eROdAy0vc'],
      txt: ['Los mamíferos son animales ', ['vertebrados'], ' con el cuerpo cubierto de ', ['pelo'], '. Respiran por ', ['pulmones'], ' y son ', ['vivíparos'], ': nacen del vientre de su madre. Se alimentan de la ', ['leche'], ' que producen las ', ['mamas'], ' de la madre.'], bank: ['plumas', 'escamas', 'ovíparos'],
      pairs: [['Carnívoros', 'Colmillos afilados y garras'], ['Ungulados', 'Pezuñas: son terrestres y herbívoros'], ['Primates', 'Cinco dedos en manos y pies'], ['Cetáceos', 'Acuáticos: se mueven con cola y aletas'], ['Vivíparos', 'Nacen del vientre de la madre']],
      box: ['🐺 Carnívoros', '🦌 Ungulados', '🐒 Primates', '🐬 Cetáceos'], items: [['León', '🦁', 0], ['Lobo', '🐺', 0], ['Caballo', '🐴', 1], ['Vaca', '🐮', 1], ['Mono', '🐒', 2], ['Gorila', '🦍', 2], ['Delfín', '🐬', 3], ['Ballena', '🐋', 3]],
      who: [['Delfín', ['Vivo en el mar, pero respiro por pulmones.', 'Me muevo con la cola y las aletas.', 'Mis crías beben leche.'], ['Tiburón', 'Atún', 'Pato']], ['Murciélago', ['Soy el único mamífero que vuela.', 'Duermo colgado boca abajo.', 'Salgo de noche.'], ['Búho', 'Gorrión', 'Mariposa']], ['León', ['Soy carnívoro y vivo en la sabana.', 'Tengo colmillos y garras.', 'El macho tiene melena.'], ['Cebra', 'Cocodrilo', 'Águila']], ['Mono', ['Tengo cinco dedos en manos y pies.', 'Me gusta trepar a los árboles.', 'Soy un primate.'], ['Rana', 'Lagarto', 'Gorrión']], ['Vaca', ['Tengo pezuñas.', 'Como hierba: soy herbívora.', 'Doy leche.'], ['Lobo', 'Tortuga', 'Pato']]] }
  };
  const ORDER = ['peces', 'anfibios', 'reptiles', 'aves', 'mamiferos'];
  (function () { const D = window.VT_DATA || {}; Object.keys(D).forEach(k => { if (G[k]) Object.assign(G[k], D[k]); }); })();
  const GN = { peces: 'Peces', anfibios: 'Anfibios', reptiles: 'Reptiles', aves: 'Aves', mamiferos: 'Mamíferos' };
  const ANI = [['Sardina', '🐟', 'peces'], ['Tiburón', '🦈', 'peces'], ['Pez payaso', '🐠', 'peces'], ['Rana', '🐸', 'anfibios'], ['Sapo', '🐸', 'anfibios'], ['Salamandra', '💧', 'anfibios'], ['Tortuga', '🐢', 'reptiles'], ['Serpiente', '🐍', 'reptiles'], ['Cocodrilo', '🐊', 'reptiles'], ['Camaleón', '🦎', 'reptiles'], ['Águila', '🦅', 'aves'], ['Pato', '🦆', 'aves'], ['Búho', '🦉', 'aves'], ['Pingüino', '🐧', 'aves'], ['León', '🦁', 'mamiferos'], ['Delfín', '🐬', 'mamiferos'], ['Ballena', '🐋', 'mamiferos'], ['Gorila', '🦍', 'mamiferos'], ['Murciélago', '🦇', 'mamiferos']];
  const SOPA = [['SARDINA', 'Sardina', 'peces'], ['TIBURON', 'Tiburón', 'peces'], ['ATUN', 'Atún', 'peces'], ['RANA', 'Rana', 'anfibios'], ['SAPO', 'Sapo', 'anfibios'], ['TORTUGA', 'Tortuga', 'reptiles'], ['SERPIENTE', 'Serpiente', 'reptiles'], ['COCODRILO', 'Cocodrilo', 'reptiles'], ['AGUILA', 'Águila', 'aves'], ['PATO', 'Pato', 'aves'], ['BUHO', 'Búho', 'aves'], ['LEON', 'León', 'mamiferos'], ['DELFIN', 'Delfín', 'mamiferos'], ['BALLENA', 'Ballena', 'mamiferos'], ['MONO', 'Mono', 'mamiferos']];
  const META = ['Huevos en el agua', 'Renacuajo recién nacido, con branquias externas', 'Renacuajo con branquias internas', 'Renacuajo con las patas de atrás', 'Ranita joven, con cuatro patas y todavía con cola', 'Rana adulta: respira por pulmones'];
  const META_E = ['🥚', '🐟', '🐟', '🐸', '🐸', '🐸'];
  const LECT = { t: 'Las cigüeñas blancas pasan el verano en España y en el centro y norte de Europa. Allí construyen sus nidos y crían a los polluelos. Encuentran mucho alimento: insectos, ranas, lombrices y pequeños roedores. Cuando llega el otoño hace frío y la comida escasea. Entonces las cigüeñas emprenden un largo viaje hacia África, donde pasan el invierno. Viajan en grupo y aprovechan el aire caliente para planear sin cansarse. En primavera, cuando mejora el tiempo, regresan a sus nidos de siempre. Este viaje de ida y vuelta, que se repite cada año, se llama migración.',
    q: [['¿Por qué se van las cigüeñas en otoño?', 'Porque hace frío y hay poca comida', ['Porque les gusta el calor del desierto', 'Porque pierden las plumas', 'Porque las echan de sus nidos']], ['¿Hacia dónde viajan?', 'Hacia África', ['Hacia el Polo Norte', 'Hacia América', 'Hacia el mar']], ['¿Cómo viajan?', 'En grupo', ['Solas', 'De dos en dos', 'Siempre de noche']], ['¿Cuándo regresan a sus nidos?', 'En primavera', ['En verano', 'En otoño', 'En invierno']], ['¿Cómo se llama el viaje que repiten cada año?', 'Migración', ['Metamorfosis', 'Incubación', 'Hibernación']], ['¿Qué instrumento sirve para ver a las aves de lejos?', 'Unos prismáticos', ['Un microscopio', 'Una lupa', 'Un termómetro']]] };
  const PEZ = [['Aleta caudal', 270, 80], ['Aleta dorsal', 152, 26], ['Aleta pectoral', 138, 104], ['Aleta pélvica', 172, 128], ['Aleta anal', 208, 126], ['Branquias', 101, 80]];

  // ================= ESTILOS =================
  const st = document.createElement('style');
  st.textContent = `.vt-box{background:#fff;border:3px solid #C4B5FD;border-radius:18px;padding:12px;margin:10px 0}
  .vt-q{font-size:1.1rem;font-weight:700;margin:6px 0 10px;line-height:1.4}
  .vt-opt{display:block;width:100%;text-align:left;margin:6px 0;padding:12px;border:3px solid #CBD5E1;border-radius:14px;background:#fff;font-size:1rem;font-family:inherit}
  .vt-opt.ok{background:#DCFCE7;border-color:#16A34A}.vt-opt.bad{background:#FEE2E2;border-color:#DC2626}
  .vt-big{font-size:3.2rem;text-align:center;margin:4px 0}.vt-bar{display:flex;justify-content:space-between;font-weight:700;color:#64748B;font-size:.9rem}
  .vt-blank{display:inline-block;min-width:78px;border-bottom:3px solid #7C3AED;text-align:center;font-weight:800;color:#5B21B6;padding:0 4px;margin:0 2px;cursor:pointer}
  .vt-blank.ok{color:#15803D;border-color:#16A34A}.vt-blank.bad{color:#B91C1C;border-color:#DC2626}
  .vt-chip{display:inline-block;margin:5px;padding:9px 13px;border:3px solid #C4B5FD;border-radius:14px;background:#F5F3FF;font-weight:700;font-size:1rem;font-family:inherit}.vt-chip.used{opacity:.3}
  .vt-pairs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vt-pairs button{padding:10px 6px;border:3px solid #CBD5E1;border-radius:12px;background:#fff;font-size:.9rem;font-family:inherit;min-height:56px}
  .vt-pairs button.sel{border-color:#7C3AED;background:#EDE9FE}.vt-pairs button.done{background:#DCFCE7;border-color:#16A34A;opacity:.8}.vt-pairs button.no{animation:vtsh .3s;border-color:#DC2626}
  @keyframes vtsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .vt-sopa{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;margin:8px 0;user-select:none}.vt-sopa button{aspect-ratio:1;border:0;border-radius:6px;background:#F1F5F9;font-weight:800;font-size:1rem;padding:0;font-family:inherit}
  .vt-sopa button.s{background:#FDE68A}.vt-sopa button.f{background:#86EFAC}.vt-words span{display:inline-block;margin:3px 4px;padding:3px 9px;border-radius:10px;background:#EDE9FE;font-weight:700;font-size:.9rem}.vt-words span.f{background:#BBF7D0;text-decoration:line-through}
  .vt-read{background:#FFFBEB;border:3px solid #FCD34D;border-radius:14px;padding:10px;font-size:1rem;line-height:1.5;margin-bottom:8px}.vt-vid{width:100%;aspect-ratio:16/9;border:0;border-radius:14px;background:#000}`;
  document.head.appendChild(st);

  // ================= PANTALLAS =================
  registrarSeccion({
    pantallas: '<div id="screen-vt-home" class="hidden"></div><div id="screen-vt-group" class="hidden"></div><div id="screen-vt-play" class="hidden"></div>'
  });
  const vm = document.querySelector('#screen-dr-vert-menu > p');
  if (vm && !document.getElementById('vt-entry')) vm.insertAdjacentHTML('afterend', '<div class="world-card" id="vt-entry" onclick="app.vtHome()"><div class="academy-icon" style="font-size:2.2rem;">🦴</div><div><h3>Los 5 Grupos de Vertebrados</h3><p style="color:#64748B;font-size:.85rem;">Peces, anfibios, reptiles, aves y mamíferos · vídeos y juegos</p></div></div>');
  const showOnly = id => { document.querySelectorAll('[id^="screen-"]').forEach(e => e.classList.add('hidden')); $(id).classList.remove('hidden'); document.body.classList.remove('santa-theme', 'letter-theme'); document.body.classList.add('dragon-theme'); window.scrollTo({ top: 0 }); };
  const bk = (fn, t) => `<div style="display:flex;margin-bottom:6px;"><button class="btn btn-back" onclick="${fn}">${t}</button></div>`;
  const card = (e, t, p, fn) => `<div class="academy-card" onclick="${fn}"><div class="academy-icon">${e}</div><div><h3>${t}</h3><p>${p}</p></div></div>`;
  let V = null;

  // diplomas: un diploma por grupo y uno por cada juego general
  const reg = () => {
    if (!app.registerGame) return;
    ORDER.forEach(g => app.registerGame({ id: 'vt-' + g, col: 'dragons', name: G[g].n + ' (vertebrados)', icon: G[g].e, test: () => !$('screen-vt-play').classList.contains('hidden') && V && V.group === g }));
    [['sopa', 'La Sopa de los Animales', '🔤'], ['clasif', 'Clasifica a los Vertebrados', '🗂️']].forEach(x => app.registerGame({ id: 'vt-' + x[0], col: 'dragons', name: x[1], icon: x[2], test: () => !$('screen-vt-play').classList.contains('hidden') && V && V.group === x[0] }));
  };
  reg();

  // ---------- navegación ----------
  function home() {
    showOnly('screen-vt-home');
    $('screen-vt-home').innerHTML = bk('app.openVertMenu()', '⬅️ Volver') + '<h1 style="font-size:1.6rem;margin:6px 0 4px;">🦴 Los 5 Grupos de Vertebrados</h1><p style="color:#64748B;font-size:.95rem;margin-bottom:10px;">Los vertebrados tienen esqueleto con huesos y columna vertebral. ¡Elige un grupo!</p>' +
      ORDER.map(g => card(G[g].e, G[g].n, 'Vídeo y juegos', `app.vtGroup('${g}')`)).join('') +
      '<h3 style="margin:14px 0 4px;color:#4338CA;">Juegos para todos los grupos</h3>' +
      card('🔤', 'La Sopa de los Animales', 'Encuentra 8 animales y clasifícalos.', "app.vtGame('sopa','sopa')") + card('🗂️', 'Clasifica a los Vertebrados', '¿A qué grupo pertenece cada animal?', "app.vtGame('clasif','clasif')");
  }
  function group(g) {
    showOnly('screen-vt-group'); const d = G[g];
    $('screen-vt-group').innerHTML = bk('app.vtHome()', '⬅️ Los 5 grupos') + `<div class="vt-big">${d.e}</div><h1 style="font-size:1.6rem;text-align:center;margin:0 0 8px;">${d.n}</h1>` +
      (d.v ? card('🎬', 'Mira el vídeo', 'Míralo con atención antes de jugar.', `app.vtGame('${g}','video')`) : '') +
      card('🧩', 'Completa el texto', 'Rellena los huecos con las palabras.', `app.vtGame('${g}','huecos')`) +
      card('🔗', 'Relaciona', 'Une cada palabra con su descripción.', `app.vtGame('${g}','pares')`) +
      card('📦', 'Clasifica', g === 'peces' ? 'Óseos y cartilaginosos.' : g === 'anfibios' ? 'Con cola o sin cola.' : 'Ordena los animales en sus cajas.', `app.vtGame('${g}','clasif')`) +
      card('🕵️', '¿Quién soy?', 'Adivina el animal con las pistas.', `app.vtGame('${g}','quien')`) +
      (g === 'peces' ? card('🐠', 'Las partes del pez', 'Aletas y branquias.', "app.vtGame('peces','partes')") : '') +
      (g === 'anfibios' ? card('🔄', 'La metamorfosis', 'Ordena los cambios de la rana.', "app.vtGame('anfibios','meta')") : '') +
      (g === 'aves' ? card('🧳', 'La migración de las cigüeñas', 'Lee y responde.', "app.vtGame('aves','lect')") : '');
  }

  // ---------- motor ----------
  function start(g, kind) { V = { group: g, kind, i: 0, score: 0, total: 0, rounds: null }; showOnly('screen-vt-play'); }
  const backBtn = () => bk(V.group === 'sopa' || V.group === 'clasif' ? 'app.vtHome()' : `app.vtGroup('${V.group}')`, '⬅️ Salir');
  const frame = html => { $('screen-vt-play').innerHTML = backBtn() + html; };
  function good() { V.score++; app.awardSharedReward(1); }
  function end(extra) {
    const pct = V.total ? V.score / V.total : 0, pass = pct >= .8;
    let prize = ''; if (pass) { prize = app.prizeBoxHtml(app.awardPrize('dragons'), 'dr-prize'); conf({ particleCount: 110, spread: 80, origin: { y: .6 } }); }
    frame(`<div class="vt-box" style="text-align:center;"><div class="vt-big">${pass ? '🏆' : '💪'}</div><h2>${pass ? '¡Muy bien!' : '¡Buen intento!'}</h2><p style="font-size:1.1rem;">Has acertado <b>${V.score}</b> de <b>${V.total}</b>.</p>${extra || ''}${prize}<p style="color:#64748B;font-size:.9rem;">${pass ? '' : 'Con el 80% de aciertos consigues un premio. ¡Inténtalo otra vez!'}</p><button class="btn btn-primary" style="width:100%;margin:6px 0;" onclick="app.vtGame('${V.group}','${V.kind}')">🔁 Jugar otra vez</button></div>`);
  }

  // --- juego de elegir (quién soy, clasificar, partes, lectura, clasifica general) ---
  function choice() {
    const r = V.rounds[V.i]; if (!r) return end();
    const prog = `<div class="vt-bar"><span>Pregunta ${V.i + 1} de ${V.rounds.length}</span><span>⭐ ${V.score}</span></div>`;
    const clues = r.clues ? `<div id="vt-clues">${r.clues.slice(0, V.clue || 1).map(c => `<p>💡 ${esc(c)}</p>`).join('')}</div>${(V.clue || 1) < r.clues.length ? '<button class="btn" style="margin:4px 0;" onclick="app.vtClue()">💡 Otra pista</button>' : ''}` : '';
    frame(`${prog}<div class="vt-box">${r.pre || ''}<div class="vt-q">${r.q}</div>${clues}<div id="vt-opts">${r.opts.map((o, k) => `<button class="vt-opt" onclick="app.vtPick(${k})">${esc(o.t)}</button>`).join('')}</div><div id="vt-fb"></div></div>`);
  }
  function mkRounds(list) { return list.map(r => Object.assign({}, r, { opts: sh(r.opts) })); }
  Object.assign(app, {
    vtHome: home, vtGroup: group,
    vtClue() { V.clue = (V.clue || 1) + 1; const r = V.rounds[V.i], c = $('vt-clues'); c.innerHTML = r.clues.slice(0, V.clue).map(x => `<p>💡 ${esc(x)}</p>`).join(''); if (V.clue >= r.clues.length) c.nextElementSibling && c.nextElementSibling.tagName === 'BUTTON' && c.nextElementSibling.remove(); },
    vtPick(k) {
      if (V.locked) return; V.locked = true; const r = V.rounds[V.i], bs = document.querySelectorAll('#vt-opts .vt-opt');
      bs.forEach((b, j) => { if (r.opts[j].ok) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
      const ok = r.opts[k].ok; if (ok) { good(); conf({ particleCount: 40, spread: 60, origin: { y: .7 } }); }
      $('vt-fb').innerHTML = `<div class="feedback-box ${ok ? 'feedback-correct' : 'feedback-wrong'}" style="margin-top:8px;"><b>${ok ? '¡Correcto! 🎉' : 'Casi…'}</b> ${r.why ? esc(r.why) : ''}</div><button class="btn btn-primary" style="width:100%;margin-top:8px;" onclick="app.vtNext()">${V.i + 1 >= V.rounds.length ? 'Ver resultado' : 'Siguiente ➡️'}</button>`;
    },
    vtNext() { V.i++; V.locked = false; V.clue = 1; if (V.i >= V.rounds.length) { if (V.after) return V.after(); end(); } else choice(); },
    vtGame(g, kind) { start(g, kind); GAME[kind](g); }
  });

  const GAME = {
    video(g) { const d = G[g]; frame(`<h2 style="margin:4px 0 8px;">🎬 ${d.n}</h2>${d.v.map((id, k) => `<iframe class="vt-vid" style="margin-bottom:6px;" src="https://www.youtube-nocookie.com/embed/${id}?rel=0" allowfullscreen loading="lazy" title="Vídeo ${k + 1}"></iframe><p style="color:#64748B;font-size:.85rem;margin:0 0 12px;">Si no se ve, necesitas Internet. <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Abrir en YouTube</a></p>`).join('')}<button class="btn btn-primary" style="width:100%;" onclick="app.vtGroup('${g}')">✅ Ya lo he visto: ¡a jugar!</button>`); },
    clasif(g) {
      if (g === 'clasif') { const l = sh(ANI).slice(0, 10); V.rounds = mkRounds(l.map(a => ({ pre: `<div class="vt-big">${a[1]}</div>`, q: `¿A qué grupo pertenece <b>${a[0]}</b>?`, opts: ORDER.map(x => ({ t: GN[x], ok: x === a[2] })), why: `${a[0]} es ${GN[a[2]].toLowerCase().replace(/s$/, '')}.` }))); }
      else { const d = G[g]; V.rounds = mkRounds(sh(d.items).slice(0, 10).map(it => ({ pre: `<div class="vt-big">${it[1]}</div>`, q: `<b>${it[0]}</b>: ¿en qué caja va?`, opts: d.box.map((b, k) => ({ t: b, ok: k === it[2] })) }))); }
      V.total = V.rounds.length; choice();
    },
    quien(g) { V.rounds = mkRounds(sh(G[g].who).slice(0, 10).map(w => ({ clues: w[1], q: '¿Qué animal soy?', opts: [{ t: w[0], ok: true }].concat(w[2].map(t => ({ t, ok: false }))), why: `Soy ${w[0].toLowerCase()}.` }))); V.total = V.rounds.length; V.clue = 1; choice(); },
    partes(g) {
      const svg = n => `<svg viewBox="0 0 300 160" style="width:100%;max-width:340px;display:block;margin:0 auto;"><polygon points="235,80 285,45 285,115" fill="#38BDF8"/><ellipse cx="150" cy="80" rx="90" ry="40" fill="#7DD3FC"/><path d="M120,42 Q150,8 188,42Z" fill="#38BDF8"/><path d="M140,88 Q122,118 152,110Z" fill="#38BDF8"/><path d="M165,115 Q164,138 187,130Z" fill="#38BDF8"/><path d="M195,112 Q205,138 228,124Z" fill="#38BDF8"/><path d="M106,56 Q94,80 106,104" fill="none" stroke="#0369A1" stroke-width="4"/><circle cx="82" cy="72" r="5" fill="#0F172A"/>${PEZ.map((p, k) => `<circle cx="${p[1]}" cy="${p[2]}" r="${k === n ? 9 : 4}" fill="${k === n ? '#DC2626' : '#94A3B8'}" stroke="#fff" stroke-width="2"/>`).join('')}</svg>`;
      V.rounds = mkRounds(sh(PEZ.map((p, i) => i)).map(n => ({ pre: svg(n), q: '¿Cómo se llama la parte marcada en rojo?', opts: sh(PEZ.map((p, i) => i).filter(i => i !== n)).slice(0, 3).map(i => ({ t: PEZ[i][0], ok: false })).concat([{ t: PEZ[n][0], ok: true }]), why: `Es la ${PEZ[n][0].toLowerCase()}.` }))); V.total = V.rounds.length; choice();
    },
    lect(g) { V.rounds = mkRounds(LECT.q.map(q => ({ pre: `<div class="vt-read">${LECT.t}</div>`, q: q[0], opts: [{ t: q[1], ok: true }].concat(q[2].map(t => ({ t, ok: false }))) }))); V.total = V.rounds.length; choice(); },

    huecos(g) {
      const d = G[g]; const tx = d.txts ? d.txts[Math.floor(Math.random() * d.txts.length)] : { txt: d.txt, bank: d.bank }; V.blanks = []; let html = '';
      tx.txt.forEach(p => { if (typeof p === 'string') html += esc(p); else { html += `<span class="vt-blank" id="vb${V.blanks.length}" onclick="app.vtUnfill(${V.blanks.length})">&nbsp;&nbsp;&nbsp;</span>`; V.blanks.push({ a: p[0], v: null }); } });
      V.bank = sh(V.blanks.map(b => b.a).concat(tx.bank)).map(w => ({ w, used: false })); V.total = V.blanks.length; V.checked = false;
      frame(`<h2 style="margin:4px 0;">🧩 ${d.n}</h2><p style="color:#64748B;font-size:.9rem;">Toca una palabra para ponerla en el siguiente hueco. Toca un hueco para quitarla.</p><div class="vt-box" style="line-height:2.2;font-size:1.05rem;">${html}</div><div id="vt-bank"></div><div id="vt-chk"></div>`); bank();
    },
    pares(g) {
      const d = G[g]; V.pr = sh(d.pairs).slice(0, 6).map((p, i) => ({ i, a: p[0], b: p[1] })); V.l = sh(V.pr.map(p => p.i)); V.r = sh(V.pr.map(p => p.i)); V.sel = null; V.done = {}; V.err = 0; V.total = V.pr.length;
      pairsUI();
    },
    meta(g) {
      V.order = sh(META.map((m, i) => i)); V.next = 0; V.err = 0; V.total = META.length; V.done = {}; metaUI();
    },
    sopa() { sopaStart(); }
  };

  // --- huecos ---
  function bank() {
    $('vt-bank').innerHTML = V.bank.map((b, i) => `<button class="vt-chip ${b.used ? 'used' : ''}" onclick="app.vtFill(${i})">${esc(b.w)}</button>`).join('');
    V.blanks.forEach((b, k) => { const e = $('vb' + k); e.textContent = b.v || '   '; e.className = 'vt-blank' + (V.checked ? (b.v === b.a ? ' ok' : ' bad') : ''); });
    $('vt-chk').innerHTML = !V.checked && V.blanks.every(b => b.v) ? '<button class="btn btn-primary" style="width:100%;margin-top:10px;" onclick="app.vtCheck()">✅ Comprobar</button>' : '';
  }
  Object.assign(app, {
    vtFill(i) { if (V.checked || V.bank[i].used) return; const k = V.blanks.findIndex(b => !b.v); if (k < 0) return; V.blanks[k].v = V.bank[i].w; V.blanks[k].bi = i; V.bank[i].used = true; bank(); },
    vtUnfill(k) { if (V.checked || !V.blanks[k].v) return; V.bank[V.blanks[k].bi].used = false; V.blanks[k].v = null; bank(); },
    vtCheck() {
      V.checked = true; V.blanks.forEach(b => { if (b.v === b.a) good(); }); bank();
      const wrong = V.blanks.filter(b => b.v !== b.a);
      $('vt-chk').innerHTML = `<div class="feedback-box ${wrong.length ? 'feedback-wrong' : 'feedback-correct'}" style="margin-top:10px;">${wrong.length ? 'Las palabras correctas eran: <b>' + wrong.map(b => esc(b.a)).join(', ') + '</b>.' : '¡Todo correcto! 🎉'}</div><button class="btn btn-primary" style="width:100%;margin-top:8px;" onclick="app.vtEnd()">Ver resultado</button>`;
    },
    vtEnd() { end(); }
  });

  // --- relacionar ---
  function pairsUI() {
    const col = (arr, side) => arr.map(i => { const p = V.pr[i], dn = V.done[i], t = side === 'a' ? p.a : p.b; return `<button class="${dn ? 'done' : ''} ${V.sel && V.sel.s === side && V.sel.i === i ? 'sel' : ''}" ${dn ? 'disabled' : ''} onclick="app.vtPair('${side}',${i})">${esc(t)}</button>`; }).join('');
    frame(`<div class="vt-bar"><span>Une cada pareja</span><span>⭐ ${V.score}</span></div><div class="vt-box"><div class="vt-pairs"><div style="display:grid;gap:8px;">${col(V.l, 'a')}</div><div style="display:grid;gap:8px;">${col(V.r, 'b')}</div></div></div>`);
  }
  app.vtPair = function (s, i) {
    if (!V.sel) { V.sel = { s, i }; return pairsUI(); }
    if (V.sel.s === s) { V.sel = { s, i }; return pairsUI(); }
    const ok = V.sel.i === i; V.sel = null;
    if (ok) { V.done[i] = 1; if (!V.errThis) { good(); } V.errThis = false; pairsUI(); if (Object.keys(V.done).length === V.total) { V.score = Math.max(0, V.total - V.err); window.setTimeout(end, 500); } }
    else { V.err++; V.errThis = true; pairsUI(); document.querySelectorAll('.vt-pairs button:not(.done)').forEach(b => { b.classList.add('no'); }); }
  };

  // --- metamorfosis ---
  function metaUI() {
    frame(`<div class="vt-bar"><span>Toca los cambios en orden: del huevo a la rana</span><span>${V.next}/${V.total}</span></div><div class="vt-box">${V.order.map(i => `<button class="vt-opt ${V.done[i] ? 'ok' : ''}" ${V.done[i] ? 'disabled' : ''} onclick="app.vtMeta(${i})">${V.done[i] ? (V.done[i]) + '. ' : ''}${META_E[i]} ${esc(META[i])}</button>`).join('')}</div>`);
  }
  app.vtMeta = function (i) {
    if (i === V.next) { V.done[i] = V.next + 1; V.next++; if (V.err === 0) good(); metaUI(); if (V.next >= V.total) { V.score = Math.max(0, V.total - V.err); window.setTimeout(() => end('<p>Así se llama la <b>metamorfosis</b>.</p>'), 600); } }
    else { V.err++; const b = document.querySelectorAll('.vt-opt:not(.ok)')[V.order.filter(x => !V.done[x]).indexOf(i)]; if (b) { b.classList.add('bad'); window.setTimeout(() => b.classList.remove('bad'), 500); } }
  };

  // --- sopa de letras ---
  function sopaStart() {
    const N = 10, words = sh(SOPA).slice(0, 8), grid = Array.from({ length: N }, () => Array(N).fill('')), dirs = [[0, 1], [1, 0], [1, 1]];
    for (const w of words.slice().sort((a, b) => b[0].length - a[0].length)) {
      let placed = false;
      for (let t = 0; t < 300 && !placed; t++) {
        const d = dirs[Math.floor(Math.random() * 3)], r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), L = w[0].length, er = r + d[0] * (L - 1), ec = c + d[1] * (L - 1);
        if (er >= N || ec >= N) continue; let ok = true;
        for (let k = 0; k < L; k++) { const v = grid[r + d[0] * k][c + d[1] * k]; if (v && v !== w[0][k]) { ok = false; break; } }
        if (!ok) continue; for (let k = 0; k < L; k++) grid[r + d[0] * k][c + d[1] * k] = w[0][k]; placed = true;
      }
    }
    const AB = 'ABCDEFGHIJLMNOPRSTUV'; grid.forEach(row => row.forEach((v, c) => { if (!v) row[c] = AB[Math.floor(Math.random() * AB.length)]; }));
    V.grid = grid; V.words = words; V.found = {}; V.start = null; V.cells = {}; V.total = 8; sopaUI();
  }
  function sopaUI() {
    const N = 10;
    frame(`<div class="vt-bar"><span>Encuentra los animales</span><span>⭐ ${V.score}</span></div><div class="vt-box"><div class="vt-sopa">${V.grid.map((row, r) => row.map((ch, c) => { const k = r * N + c; return `<button class="${V.cells[k] ? 'f' : V.start === k ? 's' : ''}" onclick="app.vtCell(${k})">${ch}</button>`; }).join('')).join('')}</div><div class="vt-words">${V.words.map(w => `<span class="${V.found[w[0]] ? 'f' : ''}">${V.found[w[0]] ? w[1] : '???'}</span>`).join('')}</div><p style="color:#64748B;font-size:.85rem;">Toca la primera letra y luego la última de cada animal.</p></div>`);
  }
  app.vtCell = function (k) {
    const N = 10; if (V.start === null) { V.start = k; return sopaUI(); }
    const r1 = Math.floor(V.start / N), c1 = V.start % N, r2 = Math.floor(k / N), c2 = k % N, dr = Math.sign(r2 - r1), dc = Math.sign(c2 - c1), L = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1)) + 1;
    let s = '', cells = [];
    if ((r2 - r1 === 0 || c2 - c1 === 0 || Math.abs(r2 - r1) === Math.abs(c2 - c1)) && L > 1) for (let i = 0; i < L; i++) { const rr = r1 + dr * i, cc = c1 + dc * i; s += V.grid[rr][cc]; cells.push(rr * N + cc); }
    const rev = s.split('').reverse().join(''), w = V.words.find(x => !V.found[x[0]] && (x[0] === s || x[0] === rev));
    V.start = null;
    if (w) { V.found[w[0]] = 1; cells.forEach(c => V.cells[c] = 1); good(); sopaUI(); if (Object.keys(V.found).length === 8) window.setTimeout(sopaClass, 600); } else sopaUI();
  };
  function sopaClass() {
    V.rounds = mkRounds(V.words.map(w => ({ q: `¡Los has encontrado todos! Ahora clasifica: <b>${w[1]}</b> es…`, opts: ORDER.map(x => ({ t: GN[x], ok: x === w[2] })), why: `${w[1]}: ${GN[w[2]].toLowerCase()}.` })));
    V.i = 0; V.locked = false; V.base = V.score; V.after = () => { V.total = 16; end(); }; V.total = 16; choice();
  }
  window.addEventListener('beforeunload', () => {});
  window.VT_PUB = { G, ANI, META, META_E, LECT, PEZ, ORDER, GN };
  const prev = app.goToAcademyMenu.bind(app);
  app.goToAcademyMenu = function () { ['screen-vt-home', 'screen-vt-group', 'screen-vt-play'].forEach(id => $(id).classList.add('hidden')); return prev.apply(app, arguments); };
})();
