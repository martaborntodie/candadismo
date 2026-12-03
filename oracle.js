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
     'La gestación. Cubierta con un velo blanco, la figura reza tumbada ante un altar de oro y velas, y a su lado esperan los huevos. En el Marsella, junto a la Papisa hay un huevo: lo que se incuba en silencio, en lo más hondo, antes de salir al mundo. Los pollitos que caminan alrededor ya han nacido; el resto todavía se está formando. Es el saber callado, la fe en lo que aún no se ve. No tengas prisa: lo que guardas está creciendo.',
     'Gestation. Covered in a white veil, the figure prays lying before an altar of gold and candles, and beside her the eggs are waiting. In the Marseille deck there is an egg next to the High Priestess: what incubates in silence, in the deepest place, before coming out into the world. The chicks walking around have already hatched; the rest is still taking shape. This is quiet knowledge, faith in what cannot yet be seen. Do not hurry: what you are keeping is growing.'],
    ['III', 'L’IMPÉRATRICE', 'La Emperatriz',
     'La abundancia. Sentada de frente en la orilla, bajo la luna, la figura lleva los brazos cubiertos de oro y relojes y sostiene un racimo de uvas a sus pies. Los billetes quedan esparcidos por la arena como hojas: no los persigue, le llegan. Es La Emperatriz: la fertilidad, la creación que se desborda, el placer de tener y de dar. Lo que siembras ahora da fruto; recíbelo sin culpa.',
     'Abundance. Seated facing forward on the shore beneath the moon, the figure wears arms covered in gold and watches and holds a bunch of grapes at her feet. Banknotes lie scattered across the sand like leaves: she does not chase them, they come to her. This is the Empress: fertility, creation overflowing, the pleasure of having and of giving. What you sow now bears fruit; receive it without guilt.'],
    ['IIII', 'L’EMPEREUR', 'El Emperador',
     'La estructura. Sentada con firmeza en la orilla, como el Emperador en su trono, la figura deja que el mar moje los billetes a su alrededor sin moverse. Los relojes de oro marcan su tiempo y su valor; la mano sujeta las uvas sin dejarlas caer. Es el poder material, la estabilidad que se construye y se defiende. Ponle precio a lo que haces, pisa firme y ordena tu territorio.',
     'Structure. Sitting firmly on the shore, like the Emperor on his throne, the figure lets the sea soak the banknotes around her without moving. Gold watches mark her time and her worth; her hand holds the grapes without letting them fall. This is material power, stability that is built and defended. Put a price on what you do, stand firm and set your territory in order.'],
    ['V', 'LE PAPE', 'El Papa',
     'La transmisión. Figuras con cabeza de zorro y hábito de monje rodean a la figura y tiran de una trenza como de una cuerda. En el Marsella, el Papa bendice a dos discípulos: aquí el rito es un juego de astucia, y lo que se enseña pasa de mano en mano, de una generación a otra. Es el puente entre lo de arriba y lo de abajo, el maestro y la tradición. Escucha a quien sabe, pero quédate con lo que te sirve.',
     'Transmission. Fox-headed figures in monks’ habits surround the figure and pull on a braid as if it were a rope. In the Marseille deck the Pope blesses two disciples: here the rite is a game of cunning, and what is taught passes from hand to hand, from one generation to the next. This is the bridge between above and below, the master and tradition. Listen to those who know, but keep what serves you.'],
    ['VI', 'L’AMOUREUX', 'El Enamorado · Géminis',
     'La elección. Dos miradas casi idénticas observan desde detrás de una reja: todavía no juegan, miran el tablero desde fuera. Cada pieza blanca tiene su sombra negra. Es la carta de Géminis: la dualidad que juega consigo misma, el placer de la estrategia, el vínculo entre dos que se reflejan. Antes de mover, toma distancia y mira las dos caras de lo que deseas: la elección verdadera es la que te hace sentir viva.',
     'The choice. Two almost identical gazes watch from behind a railing: they aren’t playing yet, they look at the board from outside. Every white piece has its black shadow. This is the Gemini card: duality playing with itself, the pleasure of strategy, the bond between two who mirror each other. Before you move, step back and look at both faces of what you desire: the true choice is the one that makes you feel alive.'],
    ['VII', 'LE CHARIOT', 'El Carro',
     'La voluntad en movimiento. En el Marsella, la figura del carro no lleva riendas: los caballos avanzan porque ella avanza. Aquí no hay carro, solo un caballo y un cuerpo sobre la nieve: tumbados juntos, montando a pelo, dejando huellas en un paisaje en blanco. Es la alianza entre el instinto y la voluntad; nada se doma a la fuerza, todo se conduce desde dentro. El frío no la detiene y el pelo le arde como fuego. El momento pide avanzar con decisión y abrir camino donde todavía no lo hay.',
     'Will in motion. In the Marseille deck the charioteer holds no reins: the horses move because she moves. Here there is no chariot, only a horse and a body in the snow: lying side by side, riding bareback, leaving tracks across a blank landscape. It is the alliance between instinct and will; nothing is tamed by force, everything is guided from within. The cold does not stop her and her hair burns like fire. The moment asks you to move forward with resolve and open a path where there is none yet.'],
    ['VIII', 'LA JUSTICE', 'La Justicia',
     'Hazlo tú misma. La figura se construye su propio cuerpo con lo que tiene a mano: un corsé de cartón ajustado a su medida, lazos y brazaletes de cinta plateada. No espera a que nadie la vista. Con las tijeras en la mano, como la espada de la Justicia, se corta el pelo: lo que sobra cae sobre la mesa entre recortes y rollos de cinta. Es la carta del equilibrio justo: darte exactamente lo que necesitas y soltar lo que ya no te corresponde. Un ciclo se cierra con un corte limpio. Lo que construyes con tus manos, aunque sea con materiales pobres, te sostiene.',
     'Do it yourself. The figure builds her own body with whatever is at hand: a cardboard corset fitted to her measure, bows and cuffs of silver tape. She does not wait for anyone to dress her. Scissors in hand, like the sword of Justice, she cuts her own hair: what is left over falls onto the table among scraps and rolls of tape. This is the card of right balance: giving yourself exactly what you need and letting go of what no longer belongs to you. A cycle closes with a clean cut. What you build with your own hands, even from humble materials, holds you up.'],
    ['VIIII', 'L’HERMITE', 'El Ermitaño',
     'La búsqueda. De noche y sobre la nieve, la figura camina encogida dentro de un abrigo blanco mientras los búhos la observan. El Ermitaño avanza solo, con la lámpara en alto, por un camino que nadie más ve. Los búhos son la sabiduría que mira en la oscuridad. Es la retirada voluntaria, el invierno que enseña, la experiencia que ilumina. Aléjate del ruido: lo que buscas se encuentra caminando sola.',
     'The search. At night, on the snow, the figure walks hunched inside a white coat while the owls watch her. The Hermit moves forward alone, lamp held high, along a path no one else can see. The owls are the wisdom that sees in the dark. This is the chosen retreat, the winter that teaches, experience that gives light. Step away from the noise: what you are looking for is found by walking alone.'],
    ['X', 'LA ROUE DE FORTUNE', 'La Rueda de Fortuna',
     'El giro. Los dos platos giran bajo su mano como la rueda del Marsella, cuya manivela no sujeta nadie: aquí es ella quien la hace girar. Los relojes marcan el tiempo del Conejo Blanco, las cartas reparten la suerte y los conejos suben y bajan como las criaturas de la rueda. Como Alicia al caer por la madriguera, todo cambia de tamaño: las setas hacen crecer, el pelo se expande hasta los bordes y el mundo se queda pequeño. Un ciclo termina y otro empieza. No esperes a que la suerte gire sola: pon la mano y muévela tú.',
     'The turn. The two decks spin beneath her hand like the Marseille wheel, whose crank no one is holding: here she is the one who turns it. The clocks keep the White Rabbit’s time, the cards deal out luck, and the rabbits climb and fall like the creatures on the wheel. Like Alice tumbling down the rabbit hole, everything changes size: the mushrooms make you grow, her hair spreads to the edges and the world becomes too small. One cycle ends and another begins. Do not wait for luck to turn on its own: put your hand on it and turn it yourself.'],
    ['XI', 'LA FORCE', 'La Fuerza',
     'Orgullo de raíz. Como en el escudo de Andalucía, la figura se sienta entre dos leones y ocupa el lugar de Hércules: no los vence, los acompaña. La fuerza nace de saber de dónde vienes y llevarlo encima sin pedir permiso. Instinto y tierra se vuelven una sola energía: un nuevo comienzo que se apoya en lo que ya eres.',
     'Pride in your roots. As on the Andalusian coat of arms, the figure sits between two lions in Hercules’ place: she doesn’t defeat them, she keeps them company. Strength is born from knowing where you come from and carrying it without asking permission. Instinct and land become one energy — a new beginning resting on what you already are.'],
    ['XII', 'LE PENDU', 'El Colgado',
     'La inversión. Colgada boca abajo frente a una iglesia de piedra en llamas, la figura mira de frente mientras el dinero sale volando entre chispas. El Colgado ve el mundo del revés, y por eso lo ve de verdad: lo que todos persiguen arde y se dispersa, y ella no hace nada por atraparlo. Es la pausa voluntaria, la entrega, el sacrificio que libera. Dale la vuelta a lo que creías importante: desde abajo, todo se ordena distinto.',
     'Inversion. Hanging upside down in front of a burning stone church, the figure looks straight ahead while money flies off among the sparks. The Hanged Man sees the world the wrong way up, and that is why he sees it truly: what everyone chases burns and scatters, and she makes no move to catch it. This is the chosen pause, surrender, the sacrifice that sets free. Turn what you thought mattered upside down: from below, everything falls into a different order.'],
    ['XIII', 'ARCANE SANS NOM', 'El Arcano sin nombre',
     'La transformación. La figura yace en la arena con los ojos cerrados, y los peces que el mar ha devuelto se ordenan a su alrededor como una corona de rayos plateados: todavía brillan, aunque ya no respiran. Es el arcano que no tiene nombre: no anuncia una muerte, sino un final necesario, la limpieza que deja sitio a lo nuevo. Ella sigue entera en el centro. Deja ir lo que ya no respira: lo que termina aquí abona lo que está por nacer.',
     'Transformation. The figure lies on the sand with her eyes closed, and the fish the sea has given back arrange themselves around her like a crown of silver rays: they still shine, though they no longer breathe. This is the arcanum with no name: it does not announce a death but a necessary ending, the cleansing that makes room for the new. She remains whole at the centre. Let go of what no longer breathes: what ends here feeds what is about to be born.'],
    ['XIIII', 'TEMPÉRANCE', 'Templanza',
     'La mezcla. En una cocina llena de sol, la figura vierte leche de una jarra sobre una torre de CDs, con la calma de quien prepara algo delicado. Es el gesto del ángel de Templanza, que pasa el líquido de un recipiente a otro sin derramarlo: la medida justa, el flujo que no se corta. La música y el alimento se mezclan en una sola alquimia. Cuida lo que te nutre y mezcla con paciencia: lo suave también transforma.',
     'The blend. In a kitchen full of sun, the figure pours milk from a jug onto a tower of CDs, with the calm of someone preparing something delicate. It is the gesture of the angel of Temperance, who passes the liquid from one vessel to another without spilling it: the right measure, the flow that does not break. Music and nourishment blend into a single alchemy. Look after what nourishes you and blend with patience: gentleness also transforms.'],
    ['XV', 'LE DIABLE', 'El Diablo',
     'Los lazos. Sentada en el centro, la figura deja que cuatro zorros le tiren del pelo y lo trencen hacia todos lados. En el Marsella, el Diablo sujeta a dos pequeños seres con cuerdas al cuello; aquí las cuerdas son su propio pelo, y los zorros son el deseo, la astucia y el instinto que la atan y la adornan a la vez. Es la energía creativa más profunda, la pasión y también la dependencia. Mira qué te ata: puede ser tu prisión o tu fuerza.',
     'Bonds. Seated in the centre, the figure lets four foxes pull her hair and braid it in every direction. In the Marseille deck the Devil holds two small beings by ropes around their necks; here the ropes are her own hair, and the foxes are desire, cunning and instinct, binding and adorning her at once. This is the deepest creative energy, passion and also dependence. Look at what ties you: it can be your prison or your strength.'],
    ['XVI', 'LA MAISON DIEU', 'La Casa Dios · La Torre',
     'La casa loca. La figura ya no cabe: las piernas salen por la ventana de la torre, las manos empujan las paredes, el cuerpo se estira de muro a muro por los pasillos. Dentro todo se desordena y se multiplica: pincha sobre la encimera, se baña vestida, se cruza con otras versiones de sí misma en el salón, y al fondo una pared se abre a una playa pintada. Es La Casa Dios: la torre no se derrumba por castigo, se abre porque lo que había dentro necesitaba salir. Creces tanto que rompes la casa. No intentes volver a caber: celebra la locura que te libera.',
     'The mad house. The figure no longer fits: her legs come out through the tower window, her hands push against the walls, her body stretches from wall to wall along the corridors. Inside everything comes undone and multiplies: she DJs on the kitchen counter, bathes fully dressed, runs into other versions of herself in the living room, and at the back a wall opens onto a painted beach. This is the House of God, the Tower: it does not fall as punishment, it opens because what was inside needed to get out. You grow so much you break the house. Do not try to fit back in: celebrate the madness that sets you free.'],
    ['XVII', 'L’ÉTOILE', 'La Estrella',
     'Encontrar tu lugar en el mundo. Rodeada de cántaros, la figura deja que el agua corra sin retenerla: lo que guardaba vuelve a la tierra y la fecunda. Un pie en la fuente y otro en el aire, entregada al fluir. Generosidad, limpieza y una guía que brilla desde lejos.',
     'Finding your place in the world. Surrounded by jars, the figure lets the water run without holding it back: what she kept returns to the earth and makes it fertile. One foot in the fountain, the other in the air, surrendered to the flow. Generosity, cleansing and a guide shining from afar.'],
    ['XVIII', 'LA LUNE', 'La Luna',
     'La intuición. Con los ojos vendados, la figura descansa sobre la tierra de noche mientras en el cielo la luna tapa al sol y solo queda un anillo de luz. No necesita ver para saber: lo que la guía ahora viene de dentro, del instinto, de los sueños, de lo que no tiene palabras. Las ramas se curvan sobre ella como un umbral. Es La Luna: lo oculto, lo receptivo, la noche que enseña lo que el día no muestra. Confía en lo que sientes aunque todavía no puedas verlo.',
     'Intuition. Blindfolded, the figure rests on the ground at night while in the sky the moon covers the sun and only a ring of light remains. She does not need to see in order to know: what guides her now comes from within, from instinct, from dreams, from what has no words. The branches bend over her like a threshold. This is the Moon: the hidden, the receptive, the night that reveals what the day does not show. Trust what you feel even if you cannot see it yet.'],
    ['XVIIII', 'LE SOLEIL', 'El Sol',
     'La luz. Bajo un cielo azul intenso, la figura se abraza en mitad de un campo de flores blancas mientras el viento le levanta el pelo hacia el sol. Es El Sol: la claridad después de la noche, la alegría sencilla, el calor que hace crecer todo lo que toca. No hace falta esconder nada: aquí todo se ve y todo está bien. Sal afuera, deja que te dé la luz y empieza de nuevo con el corazón abierto.',
     'Light. Beneath an intense blue sky, the figure holds herself in the middle of a field of white flowers while the wind lifts her hair towards the sun. This is the Sun: clarity after the night, simple joy, the warmth that makes everything it touches grow. There is no need to hide anything: here everything is visible and everything is well. Step outside, let the light reach you and begin again with an open heart.'],
    ['XX', 'LE JUGEMENT', 'El Juicio',
     'El llamado. Las palomas blancas llegan y se posan sobre la figura, que se deja coronar por ellas. Entre velas, conchas y ramas de olivo, algo despierta. En el Marsella, un ángel toca la trompeta y los cuerpos se levantan de la tierra: es el renacer, la vocación que ya no puede ignorarse. Escucha lo que te llama desde arriba y levántate: es tu momento de renacer.',
     'The call. White doves arrive and settle on the figure, who lets them crown her. Among candles, shells and olive branches, something awakens. In the Marseille deck an angel blows a trumpet and bodies rise from the earth: it is rebirth, the vocation that can no longer be ignored. Listen to what calls you from above and rise: it is your time to be reborn.'],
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
    'XVI': 'assets/img/tarot/xvi.webp?v=2',
    'X': 'assets/img/tarot/x.webp?v=1',
    'XIII': 'assets/img/tarot/xiii.webp?v=1',
    'XVIII': 'assets/img/tarot/xviii.webp?v=1',
    'VIII': 'assets/img/tarot/viii.webp?v=1',
    'II': 'assets/img/tarot/ii.webp?v=1',
    'III': 'assets/img/tarot/iii.webp?v=1',
    'IIII': 'assets/img/tarot/iiii.webp?v=1',
    'V': 'assets/img/tarot/v.webp?v=1',
    'VIIII': 'assets/img/tarot/viiii.webp?v=1',
    'XII': 'assets/img/tarot/xii.webp?v=1',
    'XIIII': 'assets/img/tarot/xiiii.webp?v=1',
    'XV': 'assets/img/tarot/xv.webp?v=1',
    'XVIIII': 'assets/img/tarot/xviiii.webp?v=1',
    'XX': 'assets/img/tarot/xx.webp?v=1'
  };
  /* Cartas con vídeo (el webp de IMG hace de póster) */
  var VID = { 'VII': 'assets/img/tarot/vii.mp4?v=1', 'XVI': 'assets/img/tarot/xvi.mp4?v=1', 'VIIII': 'assets/img/tarot/viiii.mp4?v=1', 'XX': 'assets/img/tarot/xx.mp4?v=1' };
  var ALIAS = { 'I': 'AFILÁ' };
  /* Otras versiones de la misma carta (foto o vídeo de Candadismo con su propio texto); sale una al azar */
  var ALT = {
    '0': [
      { img: 'assets/img/tarot/0-b.webp?v=1', vid: 'assets/img/tarot/0-b.mp4?v=1', name: 'El Loco',
        es: 'El juego. Con peluca roja o vestida de arlequín, la figura vive rodeada de dálmatas: se abraza a uno de peluche, cena con otro sentado a la mesa, los pasea de noche. En el Marsella, al Loco lo acompaña un perro que le tira de la ropa: el instinto fiel que lo sigue a todas partes. Es la libertad de no tomarse en serio, la ternura y el disfraz. Sigue jugando: tu locura tiene quien la acompañe.',
        en: 'Play. In a red wig or dressed as a harlequin, the figure lives surrounded by Dalmatians: she hugs a stuffed one, dines with another sitting at the table, walks them at night. In the Marseille deck the Fool is followed by a dog tugging at his clothes: the faithful instinct that goes with him everywhere. This is the freedom of not taking yourself seriously, tenderness and disguise. Keep playing: your madness has company.' }
    ],
    'VIIII': [
      { img: 'assets/img/tarot/viiii-b.webp?v=1',
        es: 'La luz en el bosque. Lejos de todo, la figura pincha entre los árboles y los ciervos se acercan sin miedo. Como el Ermitaño con su lámpara, lleva su propia luz a la espesura: la música es la señal que guía en la penumbra. La soledad aquí no es aislamiento, es escucha. Retírate a tu bosque y deja que lo salvaje venga a ti.',
        en: 'Light in the forest. Far from everything, the figure plays among the trees and the deer come close without fear. Like the Hermit with his lamp, she carries her own light into the thicket: music is the signal that guides through the half-dark. Solitude here is not isolation, it is listening. Retreat into your forest and let the wild come to you.' }
    ],
    'X': [
      { img: 'assets/img/tarot/x-b.webp?v=1',
        es: 'El azar. Rodeada de dados gigantes de colores, apilados y caídos por el suelo, la figura se queda quieta en medio de la tirada. La Rueda de Fortuna gira sin pedir permiso: lo que estaba arriba baja, lo que estaba abajo sube. Ningún número es definitivo. Juega tu jugada con estilo: la suerte también se provoca.',
        en: 'Chance. Surrounded by giant coloured dice, stacked up and tumbled on the ground, the figure stands still in the middle of the throw. The Wheel of Fortune turns without asking permission: what was up comes down, what was down rises. No number is final. Play your hand with style: luck can also be provoked.' }
    ],
    'XI': [
      { img: 'assets/img/tarot/xi-b.webp?v=1',
        es: 'La calma salvaje. Agachada entre dos tigres blancos, la figura abraza a uno con naturalidad mientras sus platos descansan en el suelo. La Fuerza no domina a la fiera: la reconoce como parte de sí. No hay miedo ni lucha, solo una alianza. El poder verdadero es tranquilo: mira de frente a lo que asusta y hazlo tuyo.',
        en: 'Wild calm. Crouched between two white tigers, the figure hugs one of them as if it were nothing, her decks resting on the ground. Strength does not dominate the beast: it recognises it as part of itself. There is no fear and no struggle, only an alliance. True power is quiet: look straight at what frightens you and make it yours.' },
      { img: 'assets/img/tarot/xi-c.webp?v=1',
        es: 'La alianza. Sentada en el bosque, la figura tiene a su lado un lince que mira de frente, tranquilo. Su pelo se recoge en dos lazos sobre la cabeza, como el sombrero en forma de infinito de La Fuerza. No hay correa ni jaula: se acompañan. La fuerza verdadera no domestica, conversa con lo salvaje. Confía en tu instinto: camina contigo.',
        en: 'Alliance. Sitting in the forest, the figure has a lynx beside her, staring straight ahead, calm. Her hair is gathered into two loops on her head, like Strength’s infinity-shaped hat. No leash, no cage: they keep each other company. True strength does not tame, it converses with the wild. Trust your instinct: it walks beside you.' }
    ],
    'XII': [
      { img: 'assets/img/tarot/xii-b.webp?v=1',
        es: 'Suspendida. La figura queda atrapada entre ramas secas, con los brazos abiertos y el pelo rojo flotando, como si el árbol la sostuviera en el aire. En el Marsella, el Colgado cuelga entre dos árboles podados. No lucha por soltarse: espera dentro de la red. Hay momentos en que no avanzar es la única forma de crecer. Déjate sostener mientras algo madura.',
        en: 'Suspended. The figure is caught among dry branches, arms open and red hair floating, as if the tree were holding her in the air. In the Marseille deck the Hanged Man hangs between two pruned trees. She does not struggle to break free: she waits inside the net. There are moments when not moving forward is the only way to grow. Let yourself be held while something ripens.' },
      { img: 'assets/img/tarot/xii-c.webp?v=1',
        es: 'La entrega. Con la piel plateada como una estatua y las piernas atadas con cintas, la figura se recuesta sobre las piedras sin intentar levantarse. Como en el Colgado, las piernas se cruzan y se dejan sujetar: la quietud es una forma de transformación. Entre las rocas asoma una planta verde. Acepta la pausa: mientras no te mueves, algo en ti está cambiando de materia.',
        en: 'Surrender. Her skin silver like a statue and her legs bound with ribbons, the figure leans back on the stones without trying to rise. As in the Hanged Man, the legs cross and allow themselves to be held: stillness is a form of transformation. A green plant pushes up between the rocks. Accept the pause: while you are not moving, something in you is changing its substance.' }
    ],
    'XIII': [
      { img: 'assets/img/tarot/xiii-b.webp?v=1',
        es: 'El paso. Bajo un olivo cargado de ojos azules contra el mal de ojo, un caballo negro lleva su propio esqueleto pintado sobre la piel. El arcano sin nombre recuerda que todo lo vivo lleva dentro su final, y que eso no es una amenaza: es lo que lo hace avanzar. Los ojos protegen el tránsito. Atraviesa el cambio sin miedo: estás protegida mientras cruzas.',
        en: 'The passage. Beneath an olive tree hung with blue eyes against the evil eye, a black horse wears its own skeleton painted on its skin. The arcanum with no name reminds us that everything alive carries its ending within, and that this is not a threat: it is what moves it forward. The eyes protect the crossing. Go through the change without fear: you are protected as you cross.' }
    ],
    'XIIII': [
      { img: 'assets/img/tarot/xiiii-b.webp?v=1', vid: 'assets/img/tarot/xiiii-b.mp4?v=1',
        es: 'La protección. En mitad de la nevada, a la figura le nacen alas blancas mientras los búhos aletean a sus pies. Es el ángel de Templanza, que baja a la tierra para traer calma: después del frío llega la medida justa. Lo que se había congelado vuelve a circular. Respira, cuida tu ritmo y deja que la protección te envuelva.',
        en: 'Protection. In the middle of the snowfall, white wings grow from the figure while owls flutter at her feet. This is the angel of Temperance, who comes down to earth to bring calm: after the cold comes the right measure. What had frozen begins to flow again. Breathe, keep your rhythm and let protection surround you.' },
      { img: 'assets/img/tarot/xiiii-c.webp?v=1',
        es: 'Coser la herida. Con el vestido blanco manchado de rojo, la figura enhebra una aguja y tira del hilo con paciencia. No esconde las marcas: las repara. Templanza es el arte de unir lo separado, de hacer circular lo que se estancó hasta que vuelva a fluir. La cura no es rápida, es precisa. Puntada a puntada, lo que dolió se convierte en costura.',
        en: 'Stitching the wound. In a white dress stained with red, the figure threads a needle and pulls the thread with patience. She does not hide the marks: she mends them. Temperance is the art of joining what was separated, of moving what had stagnated until it flows again. Healing is not fast, it is precise. Stitch by stitch, what hurt becomes a seam.' }
    ],
    'XV': [
      { img: 'assets/img/tarot/xv-b.webp?v=1',
        es: 'El instinto. Con una melena roja que brilla como fuego y el cuerpo envuelto en pelo naranja, la figura se arrastra por el suelo como un animal que acecha. El Diablo es la fuerza que viene de abajo: el deseo, la tentación, la energía que no pide permiso. No es el mal: es lo que escondes y te da poder. Abraza tu parte salvaje sin dejar que te gobierne.',
        en: 'Instinct. With a red mane that shines like fire and her body wrapped in orange fur, the figure crawls across the floor like an animal on the prowl. The Devil is the force that comes from below: desire, temptation, energy that asks no permission. It is not evil: it is what you hide and what gives you power. Embrace your wild side without letting it rule you.' }
    ],
    'XVI': [
      { img: 'assets/img/tarot/xvi-b.webp?v=1',
        es: 'El fuego. Detrás arde una casa y uno de los platos está en llamas, pero la figura sigue pinchando con un brazo de armadura y un vestido de metal. La Casa Dios es la estructura que se quema para liberar lo que tenía dentro. No apaga el fuego: lo usa. Lo que se derrumba a tu alrededor no te detiene; sigue tocando mientras todo cambia.',
        en: 'Fire. Behind her a house is burning and one of the decks is in flames, but the figure keeps playing with an armoured arm and a dress of metal. The House of God is the structure that burns to free what it held inside. She does not put out the fire: she uses it. What collapses around you does not stop you; keep playing while everything changes.' }
    ],
    'XVIII': [
      { img: 'assets/img/tarot/xviii-b.webp?v=1',
        es: 'Las aguas profundas. En un cuarto de cemento inundado, la figura se sienta en una cama rodeada de agua mientras los cisnes negros nadan a su alrededor. La Luna gobierna las mareas de dentro: la melancolía, los sueños, lo que se mueve bajo la superficie. Los cisnes son la belleza de lo oscuro. No tengas miedo de quedarte un rato en tus aguas: también ahí se aprende a nadar.',
        en: 'Deep waters. In a flooded concrete room, the figure sits on a bed surrounded by water while black swans swim around her. The Moon governs the tides within: melancholy, dreams, what moves beneath the surface. The swans are the beauty of darkness. Do not be afraid to stay a while in your own waters: that is also where you learn to swim.' }
    ],
    'XVIIII': [
      { img: 'assets/img/tarot/xviiii-b.webp?v=1',
        es: 'Música al sol. A pleno día, la figura pincha sobre una balsa en mitad de un estanque verde, con el agua quieta reflejando el cielo. En el Marsella, bajo el Sol dos niños juegan en un jardín protegido: es la alegría sin sombra, el verano, la confianza. Todo flota y nada se hunde. Deja que te vean: es momento de brillar y compartir tu calor.',
        en: 'Music in the sun. In broad daylight, the figure plays on a raft in the middle of a green pond, the still water reflecting the sky. In the Marseille deck, beneath the Sun two children play in a sheltered garden: joy without shadow, summer, trust. Everything floats and nothing sinks. Let yourself be seen: it is time to shine and share your warmth.' }
    ]
  };
  function versions(c) {
    var k = c[0];
    var base = { img: IMG[k], vid: VID[k], alias: ALIAS[k], name: c[2], es: c[3], en: c[4] };
    return [base].concat((ALT[k] || []).map(function (a) {
      return { img: a.img, vid: a.vid, name: a.name || c[2], es: a.es, en: a.en };
    }));
  }
  function face(c, v) {
    if (v && v.img) {
      return '<div class="tc__face tc__front has-img"><span class="tc__num">' + c[0] + '</span>' +
        '<span class="tc__img"><img src="' + v.img + '" alt="' + v.name + '" draggable="false">' +
        (v.vid ? '<video src="' + v.vid + '" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>' : '') + '</span>' +
        '<span class="tc__name">' + c[1] + (v.alias ? '<small class="tc__alias">' + v.alias + '</small>' : '') + '</span></div>';
    }
    return '<div class="tc__face tc__front"><span class="tc__num">' + c[0] + '</span>' +
      '<span class="tc__orn" aria-hidden="true">✶</span>' +
      '<span class="tc__name">' + c[1] + '</span></div>';
  }

  window.initOracle = function () {
    var root = document.getElementById('oraculo');
    if (!root) return;
    Object.keys(IMG).forEach(function (k) { var im = new Image(); im.src = IMG[k]; });
    setTimeout(function () {
      Object.keys(ALT).forEach(function (k) { ALT[k].forEach(function (a) { var im = new Image(); im.src = a.img; }); });
    }, 1500);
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
      var c = C[idx], vs = versions(c), f = window.ORACLE_V;
      var v = vs[(typeof f === 'number' && vs[f]) ? f : Math.floor(Math.random() * vs.length)];
      var k = picked.length; picked.push({ i: idx, v: v });
      var holder = slots[k].querySelector('.or-slot__card');
      holder.innerHTML = '<div class="tc tc--big"><div class="tc__inner">' + '<div class="tc__face tc__back"></div>' + face(c, v) + '</div></div>';
      slots[k].classList.add('is-filled');
      setTimeout(function () { holder.querySelector('.tc').classList.add('is-flipped'); }, 60);
      var v = holder.querySelector('video');
      if (v) { v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      if (picked.length === 3) setTimeout(read, 900);
    }
    function read() {
      var L = lang();
      readEl.innerHTML = picked.map(function (p, k) {
        var c = C[p.i], v = p.v;
        return '<article class="or-read"><p class="mono or-read__pos">' + POS[k][L ? 0 : 1] + '</p>' +
          '<h3 class="display or-read__title">' + c[0] + ' · ' + c[1] + '</h3>' +
          '<p class="or-read__es-name">' + v.name + '</p>' +
          '<p class="or-read__text">' + (L ? v.es : v.en) + '</p></article>';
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
