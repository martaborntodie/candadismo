/* Candadismo — Oráculo. Tarot de Marsella, 22 arcanos mayores, tirada de tres cartas. */
(function () {
  var C = [
    ['0', 'LE MAT', 'El Loco · Sagitario',
     'La locura sagrada. Sin número fijo, la figura camina por el borde del ala sobre la noche, con el pelo encendido por el viento y las luces de una ciudad muy abajo. No mira al suelo: confía en el vuelo. Es el espíritu de Sagitario, el viaje sin mapa, la libertad de lanzarse a lo desconocido. Lo que se abre aquí no pide certeza: pide movimiento.',
     'Sacred madness. With no fixed number, the figure walks the edge of the wing above the night, hair set alight by the wind, the lights of a city far below. She doesn’t look down: she trusts the flight. It is the spirit of Sagittarius, the journey without a map, the freedom to leap into the unknown. What opens here asks not for certainty but for movement.'],
    ['I', 'LE BATELEUR', 'El Mago · «Afilá»',
     'Afilá. Todo está sobre la mesa y todo gira a su alrededor: cuchillos, cucharas, platos. No los persigue, los atrae. Es la intuición afilada, el instante en que lo que deseas empieza a obedecerte. Una energía lunar, nocturna y magnética: confía en lo que sientes antes de saberlo y empieza ya con lo que tienes.',
     'Afilá — sharpened. Everything is on the table and everything spins around her: knives, spoons, platters. She doesn’t chase them; she draws them in. It is intuition honed to an edge, the instant what you desire starts to obey you. A lunar energy, nocturnal and magnetic: trust what you feel before you know it, and begin now with what you have.'],
    ['II', 'LA PAPESSE', 'La Papisa',
     'La acumulación silenciosa. Un libro abierto que se lee hacia dentro. Algo está incubándose y necesita recogimiento antes de nacer.',
     'Silent accumulation. An open book read inwards. Something is incubating and needs stillness before it can be born.'],
    ['III', 'L’IMPÉRATRICE', 'La Emperatriz',
     'La explosión creativa. Lo que estaba guardado brota sin plan, con fertilidad y deseo. Es el momento de producir antes de juzgar.',
     'The creative explosion. What was held bursts out without a plan, fertile and full of desire. Make first, judge later.'],
    ['IIII', 'L’EMPEREUR', 'El Emperador',
     'La estabilidad. El trono es cuadrado y el pie firme: estructura, orden, materia. Lo que construyas ahora tendrá cimientos.',
     'Stability. A square throne and a planted foot: structure, order, matter. What you build now will have foundations.'],
    ['V', 'LE PAPE', 'El Papa',
     'El puente entre dos mundos. Una enseñanza que se transmite, un vínculo entre quien sabe y quien busca. Escucha la voz que señala un ideal.',
     'The bridge between two worlds. A teaching passed on, a bond between the one who knows and the one who seeks. Listen to the voice pointing to an ideal.'],
    ['VI', 'L’AMOUREUX', 'El Enamorado · Géminis',
     'La elección. Dos miradas casi idénticas observan desde detrás de una reja: todavía no juegan, miran el tablero desde fuera. Cada pieza blanca tiene su sombra negra. Es la carta de Géminis: la dualidad que juega consigo misma, el placer de la estrategia, el vínculo entre dos que se reflejan. Antes de mover, toma distancia y mira las dos caras de lo que deseas: la elección verdadera es la que te hace sentir viva.',
     'The choice. Two almost identical gazes watch from behind a railing: they aren’t playing yet, they look at the board from outside. Every white piece has its black shadow. This is the Gemini card: duality playing with itself, the pleasure of strategy, the bond between two who mirror each other. Before you move, step back and look at both faces of what you desire: the true choice is the one that makes you feel alive.'],
    ['VII', 'LE CHARIOT', 'El Carro',
     'La voluntad en movimiento. En el Marsella, la figura del carro no lleva riendas: los caballos avanzan porque ella avanza. Aquí no hay carro, solo un caballo y un cuerpo sobre la nieve: tumbados juntos, montando a pelo, dejando huellas en un paisaje en blanco. Es la alianza entre el instinto y la voluntad; nada se doma a la fuerza, todo se conduce desde dentro. El frío no la detiene y el pelo le arde como fuego. El momento pide avanzar con decisión y abrir camino donde todavía no lo hay.',
     'Will in motion. In the Marseille deck the charioteer holds no reins: the horses move because she moves. Here there is no chariot, only a horse and a body in the snow: lying side by side, riding bareback, leaving tracks across a blank landscape. It is the alliance between instinct and will; nothing is tamed by force, everything is guided from within. The cold does not stop her and her hair burns like fire. The moment asks you to move forward with resolve and open a path where there is none yet.'],
    ['VIII', 'LA JUSTICE', 'La Justicia',
     'El equilibrio perfecto. La balanza pesa y la espada corta lo que sobra. Recibes exactamente lo que das: ni más, ni menos.',
     'Perfect balance. The scales weigh and the sword cuts what is excess. You receive exactly what you give: no more, no less.'],
    ['VIIII', 'L’HERMITE', 'El Ermitaño',
     'La crisis que ilumina. Camina hacia atrás, con la lámpara en alto, dejando atrás un ciclo. La sabiduría llega en soledad.',
     'The crisis that illuminates. He walks backwards, lamp raised, leaving a cycle behind. Wisdom arrives in solitude.'],
    ['X', 'LA ROUE DE FORTUNE', 'La Rueda de Fortuna',
     'El final de un ciclo y el principio de otro. La rueda está detenida y espera una mano que la mueva. Acepta lo que sube y lo que baja.',
     'The end of one cycle and the start of another. The wheel stands still, waiting for a hand to turn it. Accept what rises and what falls.'],
    ['XI', 'LA FORCE', 'La Fuerza',
     'Orgullo de raíz. Como en el escudo de Andalucía, la figura se sienta entre dos leones y ocupa el lugar de Hércules: no los vence, los acompaña. La fuerza nace de saber de dónde vienes y llevarlo encima sin pedir permiso. Instinto y tierra se vuelven una sola energía: un nuevo comienzo que se apoya en lo que ya eres.',
     'Pride in your roots. As on the Andalusian coat of arms, the figure sits between two lions in Hercules’ place: she doesn’t defeat them, she keeps them company. Strength is born from knowing where you come from and carrying it without asking permission. Instinct and land become one energy — a new beginning resting on what you already are.'],
    ['XII', 'LE PENDU', 'El Colgado',
     'La pausa voluntaria. Colgado del pie, con las manos ocultas, ve el mundo del revés. No hacer también es una forma de entrega profunda.',
     'The voluntary pause. Hanging by one foot, hands hidden, seeing the world upside down. Not acting is also a form of deep surrender.'],
    ['XIII', 'ARCANE SANS NOM', 'El Arcano sin nombre',
     'La transformación radical. La guadaña siega lo muerto para que crezca lo nuevo. No es un final: es la limpieza que precede a la vida.',
     'Radical transformation. The scythe mows down what is dead so the new can grow. Not an ending: the clearing that comes before life.'],
    ['XIIII', 'TEMPÉRANCE', 'Templanza',
     'La circulación. Un ángel pasa el agua de un vaso a otro sin derramarla. Sanación, protección, la mezcla justa de los opuestos.',
     'Circulation. An angel pours water from one vessel to another without spilling. Healing, protection, the right blend of opposites.'],
    ['XV', 'LE DIABLE', 'El Diablo',
     'El deseo y lo oculto. Energía creativa enorme que viene de lo más profundo, con sus lazos y sus pactos. Mira de frente lo que te ata y lo que te enciende.',
     'Desire and the hidden. Enormous creative energy rising from the depths, with its bonds and pacts. Look straight at what binds you and what sets you alight.'],
    ['XVI', 'LA MAISON DIEU', 'La Casa Dios · La Torre',
     'La expansión. Como Alicia en la casa del Conejo Blanco, la figura crece tanto que el espacio ya no la contiene: el pelo se derrama hasta los bordes, las setas que hacen crecer brotan a su alrededor, y los conejos, los relojes y las cartas giran como un mundo que ya se le queda pequeño. Es La Casa Dios, la Torre: no se derrumba por castigo, se abre porque lo que había dentro necesitaba salir. Crecer rompe las paredes que se habían quedado estrechas. No intentes volver a caber: lo que se rompe ahora te deja espacio para seguir creciendo.',
     'Expansion. Like Alice in the White Rabbit’s house, the figure grows until the space can no longer hold her: her hair spills to the edges, the mushrooms that make you grow sprout all around, and the rabbits, clocks and cards spin like a world that has become too small for her. This is the House of God, the Tower: it does not fall as punishment, it opens because what was inside needed to get out. Growing breaks the walls that had become too narrow. Do not try to fit back in: what breaks now leaves you room to keep growing.'],
    ['XVII', 'L’ÉTOILE', 'La Estrella',
     'Encontrar tu lugar en el mundo. Rodeada de cántaros, la figura deja que el agua corra sin retenerla: lo que guardaba vuelve a la tierra y la fecunda. Un pie en la fuente y otro en el aire, entregada al fluir. Generosidad, limpieza y una guía que brilla desde lejos.',
     'Finding your place in the world. Surrounded by jars, the figure lets the water run without holding it back: what she kept returns to the earth and makes it fertile. One foot in the fountain, the other in the air, surrendered to the flow. Generosity, cleansing and a guide shining from afar.'],
    ['XVIII', 'LA LUNE', 'La Luna',
     'Lo receptivo y lo misterioso. Intuición, sueños, la noche que lo transforma todo. Hay algo que solo puede verse sin luz directa.',
     'The receptive and the mysterious. Intuition, dreams, the night that transforms everything. Some things can only be seen without direct light.'],
    ['XVIIII', 'LE SOLEIL', 'El Sol',
     'El nuevo construir. Dos figuras se apoyan bajo una luz que lo baña todo. Calor, claridad, unión y un muro que se levanta juntos.',
     'Building anew. Two figures support each other beneath a light that bathes everything. Warmth, clarity, union, and a wall raised together.'],
    ['XX', 'LE JUGEMENT', 'El Juicio',
     'El llamado. Una trompeta despierta lo que estaba dormido y algo renace desde abajo. Un deseo irresistible de ser quien eres.',
     'The call. A trumpet wakes what was asleep and something rises again from below. An irresistible desire to become who you are.'],
    ['XXI', 'LE MONDE', 'El Mundo · Acuario',
     'Tecnología, nicho y juego. Un universo entero cabe en una habitación: las paredes cubiertas de imágenes, los peluches alrededor, la controladora y la pantalla al alcance de la mano. En el centro, la figura se sienta como la bailarina del Mundo dentro de su corona, rodeada de todo lo que la forma. Es la energía de Acuario: la mente que inventa y se adelanta, el nicho propio, lo raro convertido en lenguaje. Y una chispa de Géminis: la curiosidad que lo prueba todo, descubrir como quien juega. El cuarto está inundado: el agua de las emociones lo envuelve todo, incluso la tecnología, y hace que este mundo esté vivo. Explora sin miedo a lo extraño y sin dejar de sentir: lo que has reunido ya es un mundo completo.',
     'Technology, niche and play. A whole universe fits inside one room: walls covered in images, plush toys all around, the controller and the screen within reach. At the centre the figure sits like the dancer of the World inside her wreath, surrounded by everything that shapes her. This is the energy of Aquarius: the mind that invents and runs ahead, a niche of one’s own, the strange turned into a language. And a spark of Gemini: the curiosity that tries everything, discovering the way one plays. The room is flooded: the water of emotion surrounds everything, technology included, and keeps this world alive. Explore without fear of the strange and without ceasing to feel: what you have gathered is already a complete world.']
  ];
  var POS = [
    ['Lo que fue', 'What was'],
    ['Lo que es', 'What is'],
    ['Lo que se abre', 'What opens']
  ];

  function lang() { return document.documentElement.getAttribute('data-lang') === 'es' ? 1 : 0; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Cartas con foto propia de Candadismo (número romano -> imagen) */
  var IMG = {
    '0': 'assets/img/tarot/0.webp?v=2',
    'VI': 'assets/img/tarot/vi.webp?v=1',
    'I': 'assets/img/tarot/i.webp?v=1',
    'XI': 'assets/img/tarot/xi.webp?v=1',
    'XVII': 'assets/img/tarot/xvii.webp?v=1',
    'VII': 'assets/img/tarot/vii.webp?v=1',
    'XXI': 'assets/img/tarot/xxi.webp?v=1',
    'XVI': 'assets/img/tarot/xvi.webp?v=1'
  };
  /* Cartas con vídeo (el webp de IMG hace de póster) */
  var VID = { 'VII': 'assets/img/tarot/vii.mp4?v=1' };
  var ALIAS = { 'I': 'AFILÁ' };
  function face(c) {
    var img = IMG[c[0]];
    if (img) {
      return '<div class="tc__face tc__front has-img"><span class="tc__num">' + c[0] + '</span>' +
        '<span class="tc__img"><img src="' + img + '" alt="' + c[2] + '" draggable="false">' +
        (VID[c[0]] ? '<video src="' + VID[c[0]] + '" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>' : '') + '</span>' +
        '<span class="tc__name">' + c[1] + (ALIAS[c[0]] ? '<small class="tc__alias">' + ALIAS[c[0]] + '</small>' : '') + '</span></div>';
    }
    return '<div class="tc__face tc__front"><span class="tc__num">' + c[0] + '</span>' +
      '<span class="tc__orn" aria-hidden="true">✶</span>' +
      '<span class="tc__name">' + c[1] + '</span></div>';
  }

  window.initOracle = function () {
    Object.keys(IMG).forEach(function (k) { var im = new Image(); im.src = IMG[k]; });
    var root = document.getElementById('oraculo');
    if (!root) return;
    var deckEl = root.querySelector('.or-deck'), slots = root.querySelectorAll('.or-slot'),
        readEl = root.querySelector('.or-reading'), againBtn = root.querySelector('.or-again'),
        hint = root.querySelector('.or-hint');
    var picked = [];

    function deal() {
      picked = [];
      root.classList.remove('is-read');
      readEl.innerHTML = ''; readEl.classList.remove('is-on');
      againBtn.hidden = true; hint.hidden = false;
      Array.prototype.forEach.call(slots, function (s) { s.querySelector('.or-slot__card').innerHTML = ''; s.classList.remove('is-filled'); });
      deckEl.innerHTML = '';
      shuffle(C.map(function (_, i) { return i; })).forEach(function (idx, n) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'tc tc--deck'; b.style.setProperty('--n', n); b.setAttribute('data-card', C[idx][0]);
        b.setAttribute('aria-label', 'Carta ' + (n + 1));
        b.innerHTML = '<div class="tc__face tc__back"></div>';
        b.addEventListener('click', function () { pick(b, idx); });
        deckEl.appendChild(b);
      });
    }
    function pick(b, idx) {
      if (picked.length >= 3 || b.classList.contains('is-taken')) return;
      b.classList.add('is-taken');
      var k = picked.length; picked.push(idx);
      var c = C[idx], holder = slots[k].querySelector('.or-slot__card');
      holder.innerHTML = '<div class="tc tc--big"><div class="tc__inner">' + '<div class="tc__face tc__back"></div>' + face(c) + '</div></div>';
      slots[k].classList.add('is-filled');
      setTimeout(function () { holder.querySelector('.tc').classList.add('is-flipped'); }, 60);
      var v = holder.querySelector('video');
      if (v) { v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      if (picked.length === 3) setTimeout(read, 900);
    }
    function read() {
      var L = lang();
      readEl.innerHTML = picked.map(function (idx, k) {
        var c = C[idx];
        return '<article class="or-read"><p class="mono or-read__pos">' + POS[k][L ? 0 : 1] + '</p>' +
          '<h3 class="display or-read__title">' + c[0] + ' · ' + c[1] + '</h3>' +
          '<p class="or-read__es-name">' + c[2] + '</p>' +
          '<p class="or-read__text">' + c[L ? 3 : 4] + '</p></article>';
      }).join('');
      readEl.classList.add('is-on'); againBtn.hidden = false; hint.hidden = true; root.classList.add('is-read');
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    againBtn.onclick = function () { deal(); root.scrollIntoView({ behavior: 'smooth' }); };
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () { if (picked.length === 3) setTimeout(read, 0); });
    deal();
  };
})();
