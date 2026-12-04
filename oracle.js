/* Candadismo — Oráculo. Tarot de Marsella, 22 arcanos mayores, tirada de tres cartas. */
(function () {
  var C = [
    ['0', 'LE MAT', 'El Loco · Sagitario',
     'La locura sagrada. Sin número fijo, la figura camina por el borde del ala sobre la noche, con el pelo encendido por el viento y las luces de una ciudad muy abajo. No mira al suelo: confía en el vuelo. Es el espíritu de Sagitario, el viaje sin mapa, la libertad de lanzarse a lo desconocido. Lo que se abre aquí no pide certeza: pide movimiento.',
     'Sacred madness. With no fixed number, the figure walks the edge of the wing above the night, hair set alight by the wind, the lights of a city far below. She doesn’t look down: she trusts the flight. It is the spirit of Sagittarius, the journey without a map, the freedom to leap into the unknown. What opens here asks not for certainty but for movement.'],
    ['I', 'LE BATELEUR', 'El Mago',
     'La atracción. Todo está sobre la mesa y todo gira a su alrededor: cuchillos, cucharas, platos. No los persigue, los atrae. Es la intuición aguda, el instante en que lo que deseas empieza a obedecerte. Una energía lunar, nocturna y magnética: confía en lo que sientes antes de saberlo y empieza ya con lo que tienes.',
     'Attraction. Everything is on the table and everything spins around her: knives, spoons, platters. She doesn’t chase them; she draws them in. It is intuition honed to an edge, the instant what you desire starts to obey you. A lunar energy, nocturnal and magnetic: trust what you feel before you know it, and begin now with what you have.'],
    ['II', 'LA PAPESSE', 'La Papisa',
     'La gestación. Cubierta con un velo blanco, la figura reza tumbada ante un altar de oro y velas, y a su lado esperan los huevos. En el Marsella, junto a la Papisa hay un huevo: lo que se incuba en silencio, en lo más hondo, antes de salir al mundo. Los pollitos que caminan alrededor ya han nacido; el resto todavía se está formando. Es el saber callado, la fe en lo que aún no se ve. No tengas prisa: lo que guardas está creciendo.',
     'Gestation. Covered in a white veil, the figure prays lying before an altar of gold and candles, and beside her the eggs are waiting. In the Marseille deck there is an egg next to the High Priestess: what incubates in silence, in the deepest place, before coming out into the world. The chicks walking around have already hatched; the rest is still taking shape. This is quiet knowledge, faith in what cannot yet be seen. Do not hurry: what you are keeping is growing.'],
    ['III', 'L’IMPÉRATRICE', 'La Emperatriz',
     'La creación desbordada. La melena roja brilla como fuego y se derrama por el suelo, el cuerpo envuelto en pelo naranja como una fiera recién nacida. La Emperatriz es la explosión creativa, la fertilidad, la sensualidad que no se esconde: todo crece a su alrededor sin pedir permiso. No es cálculo, es impulso y belleza. Deja que tus ideas se multipliquen: es tiempo de crear, de seducir y de florecer.',
     'Overflowing creation. The red mane shines like fire and spills across the floor, the body wrapped in orange fur like a newborn wild creature. The Empress is creative explosion, fertility, sensuality that does not hide: everything grows around her without asking permission. It is not calculation, it is impulse and beauty. Let your ideas multiply: it is a time to create, to seduce and to bloom.'],
    ['IIII', 'DIY', 'El Emperador',
     'DIY: construirse a una misma. La figura se fabrica su propia armadura con lo que tiene a mano: un corsé de cartón ajustado a su medida, lazos y brazaletes de cinta plateada. El Emperador es quien construye y gobierna su territorio; aquí el trono se levanta con materiales pobres y manos propias. Con las tijeras se corta el pelo que ya no le sirve: cada cambio de ciclo empieza con un corte. Lo que levantas tú, aunque sea de cartón, es tuyo y te sostiene.',
     'DIY: building yourself. The figure makes her own armour from whatever is at hand: a cardboard corset fitted to her measure, bows and cuffs of silver tape. The Emperor is the one who builds and governs his territory; here the throne is raised from humble materials and her own hands. With the scissors she cuts the hair that no longer serves her: every new cycle begins with a cut. What you raise yourself, even from cardboard, is yours and holds you up.'],
    ['V', 'LE PAPE', 'El Papa',
     'Exposición al mundo. En mitad del bosque, la figura pincha y los ciervos se acercan a escuchar, como los discípulos ante el Papa. Es el momento de mostrarte: enseñar lo que sabes, compartir tu música y tu forma de ver, y descubrir que no estás sola, que hay quien se acerca a aprender contigo. Los platos son su altar y la música su enseñanza; el bosque hace de catedral. Abre lo que sabes al mundo: transmitir también es una forma de estar acompañada.',
     'Exposure to the world. In the middle of the forest, the figure plays and the deer draw near to listen, like the disciples before the Pope. It is the moment to show yourself: to teach what you know, to share your music and your way of seeing, and to discover that you are not alone, that there are those who come close to learn with you. The decks are her altar and the music her teaching; the forest becomes a cathedral. Open what you know to the world: passing it on is also a way of being accompanied.'],
    ['VI', 'L’AMOUREUX', 'El Enamorado · Géminis',
     'La elección. Dos miradas casi idénticas observan desde detrás de una reja: todavía no juegan, miran el tablero desde fuera. Cada pieza blanca tiene su sombra negra. Es la carta de Géminis: la dualidad que juega consigo misma, el placer de la estrategia, el vínculo entre dos que se reflejan. Antes de mover, toma distancia y mira las dos caras de lo que deseas: la elección verdadera es la que te hace sentir viva.',
     'The choice. Two almost identical gazes watch from behind a railing: they aren’t playing yet, they look at the board from outside. Every white piece has its black shadow. This is the Gemini card: duality playing with itself, the pleasure of strategy, the bond between two who mirror each other. Before you move, step back and look at both faces of what you desire: the true choice is the one that makes you feel alive.'],
    ['VII', 'LE CHARIOT', 'El Carro',
     'La voluntad en movimiento. En el Marsella, la figura del carro no lleva riendas: los caballos avanzan porque ella avanza. Aquí no hay carro, solo un caballo y un cuerpo sobre la nieve: tumbados juntos, montando a pelo, dejando huellas en un paisaje en blanco. Es la alianza entre el instinto y la voluntad; nada se doma a la fuerza, todo se conduce desde dentro. El frío no la detiene y el pelo le arde como fuego. El momento pide avanzar con decisión y abrir camino donde todavía no lo hay.',
     'Will in motion. In the Marseille deck the charioteer holds no reins: the horses move because she moves. Here there is no chariot, only a horse and a body in the snow: lying side by side, riding bareback, leaving tracks across a blank landscape. It is the alliance between instinct and will; nothing is tamed by force, everything is guided from within. The cold does not stop her and her hair burns like fire. The moment asks you to move forward with resolve and open a path where there is none yet.'],
    ['VIII', 'LA JUSTICE', 'La Justicia',
     'Tu lugar. Sentada en el centro de un monumento, entre dos leones dorados y bajo un arco, la figura ocupa el sitio del trono como la Justicia del Marsella entre sus dos columnas. La escena hace referencia al escudo de la bandera de Andalucía, donde Hércules aparece entre dos columnas y dos leones: aquí es ella quien ocupa su lugar. Es el orgullo de raíz: la justicia empieza por reconocer de dónde vienes y darte el lugar que te corresponde. Equilibrio, claridad y firmeza. Siéntate en tu sitio sin pedir permiso: lo que mereces te pertenece.',
     'Your place. Seated at the centre of a monument, between two golden lions and beneath an arch, the figure takes the place of the throne like the Marseille Justice between her two columns. The scene refers to the coat of arms on the flag of Andalusia, where Hercules stands between two columns and two lions: here she is the one who takes his place. It is pride in your roots: justice begins by recognising where you come from and giving yourself the place you deserve. Balance, clarity and firmness. Take your seat without asking permission: what you deserve belongs to you.'],
    ['VIIII', 'L’HERMITE', 'El Ermitaño',
     'El encierro. En un cuarto desnudo de cemento, la figura se sienta sola sobre un colchón mientras el agua cubre el suelo y los cisnes negros nadan a su alrededor. El Ermitaño se retira del mundo para escucharse: no huye, se recoge. La soledad es su lámpara; en el silencio aparece lo que el ruido tapaba. Y al escucharte con claridad, atraes energías compatibles con la tuya: los cisnes no la invaden, la acompañan. Enciérrate un tiempo contigo: lo que buscas está dentro, y lo que es para ti sabrá encontrarte.',
     'Seclusion. In a bare concrete room, the figure sits alone on a mattress while water covers the floor and black swans swim around her. The Hermit withdraws from the world to listen to himself: he does not flee, he gathers inward. Solitude is his lamp; in the silence appears what the noise was covering. And when you listen to yourself clearly, you attract energies compatible with yours: the swans do not invade her, they keep her company. Shut yourself in with yourself for a while: what you are looking for is inside, and what is meant for you will know how to find you.'],
    ['X', 'LA ROUE DE FORTUNE', 'La Rueda de Fortuna',
     'El giro. Los dos platos giran bajo su mano como la rueda del Marsella, cuya manivela no sujeta nadie: aquí es ella quien la hace girar. Los relojes marcan el tiempo del Conejo Blanco, las cartas reparten la suerte y los conejos suben y bajan como las criaturas de la rueda. Como Alicia al caer por la madriguera, todo cambia de tamaño: las setas hacen crecer, el pelo se expande hasta los bordes y el mundo se queda pequeño. Un ciclo termina y otro empieza. No esperes a que la suerte gire sola: pon la mano y muévela tú.',
     'The turn. The two decks spin beneath her hand like the Marseille wheel, whose crank no one is holding: here she is the one who turns it. The clocks keep the White Rabbit’s time, the cards deal out luck, and the rabbits climb and fall like the creatures on the wheel. Like Alice tumbling down the rabbit hole, everything changes size: the mushrooms make you grow, her hair spreads to the edges and the world becomes too small. One cycle ends and another begins. Do not wait for luck to turn on its own: put your hand on it and turn it yourself.'],
    ['XI', 'LA FORCE', 'La Fuerza',
     'Fuerza para ser rara. Sentada en el bosque, la figura tiene a su lado un lince blanco, como el lince ibérico leucístico que apareció en los montes de Jaén: un ser casi imposible, con mirada de otro planeta. El pelo se recoge en dos lazos sobre la cabeza, como el sombrero en forma de infinito de La Fuerza. Mirarlo es ver algo que sientes que no debería ser visto: secretos que salen a la luz, lo oculto que por fin se muestra. Es la autoestima de lo diferente: saberte rara y estar contenta de serlo, cuidar lo local, lo propio, lo nicho. La fuerza no está en encajar, sino en sostener tu rareza con calma. Ámala, cuídala y no la escondas: lo que te hace distinta es justo lo que te hace brillar.',
     'Strength to be strange. Sitting in the forest, the figure has a white lynx beside her, like the leucistic Iberian lynx that appeared in the hills of Jaén: an almost impossible creature with the gaze of a being from another planet. Her hair is gathered into two loops on her head, like Strength’s infinity-shaped hat. Looking at it is seeing something you feel should not be seen: secrets coming to light, the hidden finally showing itself. This is the self-esteem of being different: knowing you are strange and being happy to be so, caring for the local, your own, the niche. Strength is not in fitting in but in holding your strangeness with calm. Love it, care for it and do not hide it: what makes you different is exactly what makes you shine.'],
    ['XII', 'LE PENDU', 'El Colgado',
     'La inversión. Colgada boca abajo frente a una iglesia de piedra en llamas, la figura mira de frente mientras el dinero sale volando entre chispas. El Colgado ve el mundo del revés, y por eso lo ve de verdad: lo que todos persiguen arde y se dispersa, y ella no hace nada por atraparlo. Es la pausa voluntaria, la entrega, el sacrificio que libera. Dale la vuelta a lo que creías importante: desde abajo, todo se ordena distinto.',
     'Inversion. Hanging upside down in front of a burning stone church, the figure looks straight ahead while money flies off among the sparks. The Hanged Man sees the world the wrong way up, and that is why he sees it truly: what everyone chases burns and scatters, and she makes no move to catch it. This is the chosen pause, surrender, the sacrifice that sets free. Turn what you thought mattered upside down: from below, everything falls into a different order.'],
    ['XIII', '', '',
     'La transformación. La figura yace en la arena con los ojos cerrados, y los peces que el mar ha devuelto se ordenan a su alrededor como una corona de rayos plateados: todavía brillan, aunque ya no respiran. Es el arcano que no tiene nombre: no anuncia una muerte, sino un final necesario, la limpieza que deja sitio a lo nuevo. Ella sigue entera en el centro. Deja ir lo que ya no respira: lo que termina aquí abona lo que está por nacer.',
     'Transformation. The figure lies on the sand with her eyes closed, and the fish the sea has given back arrange themselves around her like a crown of silver rays: they still shine, though they no longer breathe. This is the arcanum with no name: it does not announce a death but a necessary ending, the cleansing that makes room for the new. She remains whole at the centre. Let go of what no longer breathes: what ends here feeds what is about to be born.'],
    ['XIIII', 'TEMPÉRANCE', 'Templanza',
     'Calma y luz propia. En una cocina llena de sol, la figura vierte leche despacio sobre una torre de discos, con la tranquilidad de quien no tiene prisa. Es el gesto del ángel de Templanza, que pasa el líquido de un recipiente a otro sin derramarlo: la medida justa, el flujo sereno. La luz que entra por la ventana trae algo de El Sol: claridad, calidez, confianza. Y la leche es lo más tuyo, lo que solo tú puedes añadir: la marca personal que vuelcas sobre tu música y tus creaciones. Hazlo con calma y ponle tu esencia a todo lo que tocas.',
     'Calm and your own light. In a kitchen full of sun, the figure slowly pours milk over a tower of discs, with the tranquillity of someone in no hurry. It is the gesture of the angel of Temperance, who passes the liquid from one vessel to another without spilling it: the right measure, the serene flow. The light coming through the window brings something of the Sun: clarity, warmth, trust. And the milk is what is most yours, what only you can add: the personal mark you pour over your music and your creations. Do it calmly and put your essence into everything you touch.'],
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
     'Technology, niche and play. A whole universe fits inside one room: walls covered in images, plush toys all around, the controller and the screen within reach. At the centre the figure sits like the dancer of the World inside her wreath, surrounded by everything that shapes her. This is the energy of Aquarius: the mind that invents and runs ahead, a niche of one’s own, the strange turned into a language. And a spark of Gemini: the curiosity that tries everything, discovering the way one plays. The room is flooded: the water of emotion surrounds everything, technology included, and keeps this world alive. Explore without fear of the strange and without ceasing to feel: what you have gathered is already a complete world.'],
    /* Carta propia de Candadismo (fuera de los 22 arcanos) */
    ['XXII', 'LUNARES', 'Lunares · Autosabotaje',
     'Autosabotaje y delicadeza. Con un vestido blanco y una aguja en la mano, la figura aparece cubierta de manchas rojas que se han vuelto lunares: las heridas que una misma se hace sin darse cuenta acaban formando parte del vestido. Es el autosabotaje, el gesto pequeño y repetido que mancha lo limpio; y también la delicadeza, la fragilidad que no se esconde. Inspirada en <a href="https://youtu.be/0_URdfJnQP4" target="_blank" rel="noopener">«Lunares» (2004)</a>, la performance de Pilar Albarracín en la que la artista atraviesa con una aguja su traje blanco de flamenca hasta llenarlo de lunares de sangre. Mira con dulzura dónde te pones la zancadilla: verlo es el primer paso para dejar de hacerlo.',
     'Self-sabotage and delicacy. In a white dress, needle in hand, the figure appears covered in red stains that have turned into polka dots: the wounds you inflict on yourself without noticing end up becoming part of the dress. This is self-sabotage, the small repeated gesture that stains what was clean; and also delicacy, a fragility that does not hide. Inspired by <a href="https://youtu.be/0_URdfJnQP4" target="_blank" rel="noopener">“Lunares” (2004)</a>, the performance by Pilar Albarracín in which the artist pierces her white flamenco dress with a needle until it is covered in polka dots of blood. Look gently at where you trip yourself up: seeing it is the first step to stopping.'],
    ['XXIII', 'OBSESIÓN', 'Obsesión',
     'Obsesión. Con peluca roja o vestida de arlequín, la figura vive rodeada de dálmatas: se abraza a uno de peluche, cena con otro sentado a la mesa, los pasea de noche atados a su mano. Blanco y negro, manchas por todas partes: la dualidad de Géminis, el juego de ser dos a la vez. Es el amor que se vuelve obsesión, el vínculo tóxico, la rutina que se repite y los malos hábitos que se cuelan en el día a día. Pero también es la parte luminosa de mirarlo de frente: reconocer lo bueno y lo malo que tienes, enseñarlo al mundo y que te dé igual lo que piensen. Lo que expones deja de dominarte.',
     'Obsession. In a red wig or dressed as a harlequin, the figure lives surrounded by Dalmatians: she hugs a stuffed one, dines with another sitting at the table, walks them at night tied to her hand. Black and white, spots everywhere: the duality of Gemini, the game of being two at once. This is love turned into obsession, the toxic bond, the routine that repeats itself and the bad habits that slip into everyday life. But it is also the bright side of facing it: recognising the good and the bad in you, showing it to the world and not caring what anyone thinks. What you expose no longer rules you.'],
    ['555', 'ABUNDANCIA', 'Abundancia',
     'Abundancia y deseo. Sentada en la orilla bajo la luna, con los brazos cubiertos de oro y relojes, la figura deja las uvas a sus pies mientras los billetes se esparcen por la arena. En numerología, el 555 anuncia un cambio grande: la señal de que estás saltando de línea temporal y lo que deseabas empieza a llegar. Es el deseo sin culpa, el placer, la abundancia que se derrama. Pero la carta pregunta: cuando llegue, ¿qué vas a hacer con ella? Prepárate para recibir y decide desde ahora quién quieres ser con lo que viene.',
     'Abundance and desire. Seated on the shore beneath the moon, arms covered in gold and watches, the figure leaves the grapes at her feet while banknotes scatter across the sand. In numerology, 555 announces a big change: the sign that you are jumping timelines and what you wished for is starting to arrive. This is desire without guilt, pleasure, abundance overflowing. But the card asks: when it comes, what will you do with it? Get ready to receive, and decide now who you want to be with what is coming.']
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
    'XI': 'assets/img/tarot/xi.webp?v=2',
    'XVII': 'assets/img/tarot/xvii.webp?v=1',
    'VII': 'assets/img/tarot/vii.webp?v=1',
    'XXI': 'assets/img/tarot/xxi.webp?v=1',
    'XXII': 'assets/img/tarot/xxii.webp?v=1',
    'XXIII': 'assets/img/tarot/xxiii.webp?v=1',
    '555': 'assets/img/tarot/555.webp?v=1',
    'XVI': 'assets/img/tarot/xvi.webp?v=2',
    'X': 'assets/img/tarot/x.webp?v=1',
    'XIII': 'assets/img/tarot/xiii.webp?v=1',
    'XVIII': 'assets/img/tarot/xviii.webp?v=1',
    'VIII': 'assets/img/tarot/viii.webp?v=2',
    'II': 'assets/img/tarot/ii.webp?v=1',
    'III': 'assets/img/tarot/iii.webp?v=2',
    'IIII': 'assets/img/tarot/iiii.webp?v=2',
    'V': 'assets/img/tarot/v.webp?v=2',
    'VIIII': 'assets/img/tarot/viiii.webp?v=2',
    'XII': 'assets/img/tarot/xii.webp?v=1',
    'XIIII': 'assets/img/tarot/xiiii.webp?v=1',
    'XV': 'assets/img/tarot/xv.webp?v=1',
    'XVIIII': 'assets/img/tarot/xviiii.webp?v=1',
    'XX': 'assets/img/tarot/xx.webp?v=1'
  };
  /* Cartas con vídeo (el webp de IMG hace de póster) */
  var VID = { 'VII': 'assets/img/tarot/vii.mp4?v=1', 'XVI': 'assets/img/tarot/xvi.mp4?v=1', 'XX': 'assets/img/tarot/xx.mp4?v=1', 'XXIII': 'assets/img/tarot/xxiii.mp4?v=1' };
  var ALIAS = {};
  /* Otras versiones de la misma carta (foto o vídeo de Candadismo con su propio texto); sale una al azar */
  var ALT = {
    '555': [
      { img: 'assets/img/tarot/555-b.webp?v=1',
        es: 'Abundancia. Los relojes de oro se amontonan en sus muñecas y los billetes flotan en el agua a su alrededor mientras la mano aprieta un racimo de uvas. 555: el tiempo se acelera, las líneas temporales se cruzan y saltas a una versión de tu vida en la que lo que pedías ya está aquí. El deseo es motor y es fuego. La abundancia llega; la pregunta es qué harás cuando la tengas: que no te posea, úsala para crecer.',
        en: 'Abundance. Gold watches pile up on her wrists and banknotes float in the water around her while her hand squeezes a bunch of grapes. 555: time speeds up, timelines cross and you leap into a version of your life where what you asked for is already here. Desire is an engine and a fire. Abundance is coming; the question is what you will do once you have it: do not let it own you, use it to grow.' }
    ],
    'X': [
      { img: 'assets/img/tarot/x-b.webp?v=1',
        es: 'El azar. Rodeada de dados gigantes de colores, apilados y caídos por el suelo, la figura se queda quieta en medio de la tirada. La Rueda de Fortuna gira sin pedir permiso: lo que estaba arriba baja, lo que estaba abajo sube. Ningún número es definitivo. Juega tu jugada con estilo: la suerte también se provoca.',
        en: 'Chance. Surrounded by giant coloured dice, stacked up and tumbled on the ground, the figure stands still in the middle of the throw. The Wheel of Fortune turns without asking permission: what was up comes down, what was down rises. No number is final. Play your hand with style: luck can also be provoked.' }
    ],
    'XI': [
      { img: 'assets/img/tarot/xi-b.webp?v=2',
        es: 'La calma salvaje. Agachada entre dos tigres blancos, la figura abraza a uno con naturalidad mientras sus platos descansan en el suelo. La Fuerza no domina a la fiera: la reconoce como parte de sí. No hay miedo ni lucha, solo una alianza. El poder verdadero es tranquilo: mira de frente a lo que asusta y hazlo tuyo.',
        en: 'Wild calm. Crouched between two white tigers, the figure hugs one of them as if it were nothing, her decks resting on the ground. Strength does not dominate the beast: it recognises it as part of itself. There is no fear and no struggle, only an alliance. True power is quiet: look straight at what frightens you and make it yours.' }
    ],
    'XII': [
      { img: 'assets/img/tarot/xii-b.webp?v=1',
        es: 'Suspendida. La figura queda atrapada entre ramas secas, con los brazos abiertos y el pelo rojo flotando, como si el árbol la sostuviera en el aire. En el Marsella, el Colgado cuelga entre dos árboles podados. No lucha por soltarse: espera dentro de la red. Hay momentos en que no avanzar es la única forma de crecer. Déjate sostener mientras algo madura.',
        en: 'Suspended. The figure is caught among dry branches, arms open and red hair floating, as if the tree were holding her in the air. In the Marseille deck the Hanged Man hangs between two pruned trees. She does not struggle to break free: she waits inside the net. There are moments when not moving forward is the only way to grow. Let yourself be held while something ripens.' }
    ],
    'XIII': [
      { img: 'assets/img/tarot/xiii-b.webp?v=1',
        es: 'El paso. Bajo un olivo cargado de ojos azules contra el mal de ojo, un caballo negro lleva su propio esqueleto pintado sobre la piel. El arcano sin nombre recuerda que todo lo vivo lleva dentro su final, y que eso no es una amenaza: es lo que lo hace avanzar. Los ojos protegen el tránsito. Atraviesa el cambio sin miedo: estás protegida mientras cruzas.',
        en: 'The passage. Beneath an olive tree hung with blue eyes against the evil eye, a black horse wears its own skeleton painted on its skin. The arcanum with no name reminds us that everything alive carries its ending within, and that this is not a threat: it is what moves it forward. The eyes protect the crossing. Go through the change without fear: you are protected as you cross.' }
    ],
    'XIIII': [
      { img: 'assets/img/tarot/xiiii-b.webp?v=1', vid: 'assets/img/tarot/xiiii-b.mp4?v=1',
        es: 'La protección. En mitad de la nevada, a la figura le nacen alas blancas mientras los búhos aletean a sus pies. Es el ángel de Templanza, que baja a la tierra para traer calma: después del frío llega la medida justa. Lo que se había congelado vuelve a circular. Respira, cuida tu ritmo y deja que la protección te envuelva.',
        en: 'Protection. In the middle of the snowfall, white wings grow from the figure while owls flutter at her feet. This is the angel of Temperance, who comes down to earth to bring calm: after the cold comes the right measure. What had frozen begins to flow again. Breathe, keep your rhythm and let protection surround you.' }
    ],
    'XVIII': [
      { img: 'assets/img/tarot/xviii-c.webp?v=1',
        es: 'Lo que tiene que salir. Con la piel plateada como la luz de la luna, la figura se recuesta sobre las rocas y mira hacia un lado, atenta a algo que solo ella percibe. La Luna es el magnetismo, la intuición, lo que se mueve por dentro antes de tener nombre. Una pierna se tuerce y se enreda en cintas, como un camino que no va recto: lo que viene no sigue la lógica, sigue el instinto. Entre las piedras asoma una planta verde que empuja hacia fuera. Deja salir lo que llevas dentro, aunque todavía no sepas qué forma tiene.',
        en: 'What has to come out. Her skin silver like moonlight, the figure leans back on the rocks and looks aside, alert to something only she can sense. The Moon is magnetism, intuition, what moves inside before it has a name. One leg twists and tangles in ribbons, like a path that does not run straight: what is coming does not follow logic, it follows instinct. Between the stones a green plant pushes up and out. Let out what you carry inside, even if you do not yet know what shape it has.' }
    ]
  };
  /* Lectura según la posición (fue / es / se abre) + esencia y consejo para el mensaje final */
  var MSG = {
    '0': { e: ['la libertad de lanzarte a lo desconocido', 'the freedom to leap into the unknown'],
      p: [['Hubo un salto al vacío: te fuiste sin mapa y esa locura sagrada te trajo hasta aquí.',
           'Ahora te toca moverte: no necesitas certezas, necesitas confiar en el vuelo.',
           'Se abre un viaje, real o interior: algo te invita a lanzarte sin saber exactamente adónde.'],
          ['There was a leap into the void: you set off without a map, and that sacred madness brought you here.',
           'Right now it is time to move: you do not need certainty, you need to trust the flight.',
           'A journey opens, outward or inward: something invites you to leap without knowing exactly where.']],
      a: ['Lánzate: el camino aparece al caminarlo.', 'Leap: the path appears as you walk it.'] },
    'I': { e: ['la intuición que atrae lo que deseas', 'the intuition that draws in what you desire'],
      p: [['Empezaste algo con lo poco que tenías y lo atrajiste con pura intuición: esa fuerza sigue contigo.',
           'Ahora lo tienes todo sobre la mesa: confía en tu intuición y empieza ya con lo que tienes.',
           'Llega un tiempo magnético: lo que deseas empezará a responderte en cuanto des el primer paso.'],
          ['You started something with very little and drew it in through pure intuition: that power is still with you.',
           'Right now everything is on the table: trust your intuition and begin with what you have.',
           'A magnetic time is coming: what you desire will start to answer you as soon as you take the first step.']],
      a: ['Empieza hoy con lo que tienes.', 'Begin today with what you have.'] },
    'II': { e: ['la paciencia de lo que se gesta en silencio', 'the patience of what grows in silence'],
      p: [['Hubo un tiempo de silencio y espera en el que algo se fue formando dentro de ti.',
           'Ahora algo se está incubando: no lo enseñes todavía, protégelo y deja que madure.',
           'Se abre un periodo de gestación: lo que siembres en silencio nacerá a su tiempo.'],
          ['There was a time of silence and waiting in which something slowly took shape inside you.',
           'Something is incubating right now: do not show it yet, protect it and let it ripen.',
           'A period of gestation opens: what you sow in silence will be born in its own time.']],
      a: ['No tengas prisa: lo que guardas está creciendo.', 'Do not hurry: what you are keeping is growing.'] },
    'III': { e: ['la creación que se desborda', 'creation overflowing'],
      p: [['Viviste una explosión creativa: ideas, deseo y energía que te hicieron crecer sin pedir permiso.',
           'Ahora estás en plena floración: crea, seduce y deja que tus ideas se multipliquen.',
           'Llega una etapa fértil: lo que empieces ahora tiene fuerza para crecer y dar fruto.'],
          ['You lived through a creative explosion: ideas, desire and energy that made you grow without asking permission.',
           'Right now you are in full bloom: create, seduce and let your ideas multiply.',
           'A fertile stage is coming: whatever you begin now has the strength to grow and bear fruit.']],
      a: ['Crea sin pedir permiso.', 'Create without asking permission.'] },
    'IIII': { e: ['la fuerza de construirte con tus propias manos', 'the strength of building yourself with your own hands'],
      p: [['Te construiste con lo que tenías a mano: esa base hecha por ti es la que hoy te sostiene.',
           'Ahora te toca levantar tu propia estructura: hazlo tú misma, aunque sea con materiales pobres.',
           'Se abre un nuevo ciclo que empieza con un corte: suelta lo que no te sirve y construye a tu medida.'],
          ['You built yourself from whatever was at hand: that self-made base is what holds you up today.',
           'Now it is time to raise your own structure: do it yourself, even from humble materials.',
           'A new cycle opens with a cut: let go of what no longer serves you and build to your own measure.']],
      a: ['Hazlo tú misma: lo que levantas es tuyo.', 'Do it yourself: what you raise is yours.'] },
    'V': { e: ['la exposición al mundo y el saber compartido', 'exposure to the world and shared knowledge'],
      p: [['Compartiste lo que sabías y alguien se acercó a escucharte: esa compañía dejó huella.',
           'Ahora es momento de mostrarte: enseña lo que sabes y deja que otros se acerquen.',
           'Se abre una etapa de exposición: tu forma de transmitir reunirá a gente afín a tu alrededor.'],
          ['You shared what you knew and someone came close to listen: that company left its mark.',
           'Now is the moment to show yourself: teach what you know and let others come close.',
           'A stage of exposure opens: your way of passing things on will gather like-minded people around you.']],
      a: ['Comparte lo que sabes: no estás sola.', 'Share what you know: you are not alone.'] },
    'VI': { e: ['la elección entre dos caminos', 'the choice between two paths'],
      p: [['Hubo una elección entre dos caminos, y mirarla desde fuera te ayudó a decidir.',
           'Ahora estás ante una elección: mira las dos caras del tablero antes de mover ficha.',
           'Se acerca una decisión importante: elige lo que te haga sentir viva, no lo que toca.'],
          ['There was a choice between two paths, and seeing it from outside helped you decide.',
           'Right now you face a choice: look at both sides of the board before making your move.',
           'An important decision is coming: choose what makes you feel alive, not what is expected.']],
      a: ['Elige lo que te haga sentir viva.', 'Choose what makes you feel alive.'] },
    'VII': { e: ['la voluntad que avanza', 'will moving forward'],
      p: [['Avanzaste con decisión donde no había camino, y esa voluntad te trajo hasta aquí.',
           'Ahora toca avanzar: guía tu fuerza desde dentro, sin riendas y sin miedo al frío.',
           'Se abre un avance: un tiempo de movimiento en el que abrirás camino donde aún no lo hay.'],
          ['You moved forward with resolve where there was no path, and that will brought you here.',
           'Now is the time to move forward: guide your strength from within, without reins and without fear of the cold.',
           'A breakthrough opens: a time of movement in which you will open paths where there are none yet.']],
      a: ['Avanza con decisión.', 'Move forward with resolve.'] },
    'VIII': { e: ['el orgullo de raíz y el lugar que te corresponde', 'pride in your roots and the place you deserve'],
      p: [['Reconocer de dónde vienes te dio un lugar firme: tus raíces fueron tu trono.',
           'Ahora te toca ocupar tu sitio: equilibrio, claridad y nada de pedir permiso.',
           'Se acerca un tiempo de justicia: recibirás lo que te corresponde si te sientas en tu lugar.'],
          ['Recognising where you come from gave you solid ground: your roots were your throne.',
           'Now it is time to take your seat: balance, clarity and no asking for permission.',
           'A time of justice is coming: you will receive what you deserve if you take your place.']],
      a: ['Siéntate en tu sitio sin pedir permiso.', 'Take your seat without asking permission.'] },
    'VIIII': { e: ['el recogimiento que atrae energías afines', 'the retreat that draws in kindred energies'],
      p: [['Hubo un tiempo de encierro en el que aprendiste a escucharte, y eso atrajo a quien vibraba como tú.',
           'Ahora te hace falta recogerte: aléjate del ruido y escúchate con claridad.',
           'Se abre una etapa de introspección: al estar contigo atraerás energías compatibles con la tuya.'],
          ['There was a time of seclusion in which you learned to listen to yourself, and it drew in those who vibrate like you.',
           'Right now you need to withdraw: step away from the noise and listen to yourself clearly.',
           'A stage of introspection opens: by being with yourself you will attract energies compatible with yours.']],
      a: ['Escúchate: lo que es para ti te encontrará.', 'Listen to yourself: what is meant for you will find you.'] },
    'X': { e: ['el giro de la suerte', 'the turn of fortune'],
      p: [['La rueda giró y todo cambió de tamaño: aquel cambio de ciclo te trajo hasta aquí.',
           'Ahora la rueda está girando: pon la mano y muévela tú, no esperes a que la suerte decida.',
           'Se acerca un giro: un ciclo termina y otro empieza, y la suerte se puede provocar.'],
          ['The wheel turned and everything changed size: that change of cycle brought you here.',
           'The wheel is turning right now: put your hand on it and turn it yourself, do not wait for luck to decide.',
           'A turn is coming: one cycle ends and another begins, and luck can be provoked.']],
      a: ['Pon la mano en la rueda y muévela tú.', 'Put your hand on the wheel and turn it yourself.'] },
    'XI': { e: ['la fuerza de amar tu rareza', 'the strength to love your strangeness'],
      p: [['Aprendiste a sostener tu rareza con calma, y esa diferencia se convirtió en tu poder.',
           'Ahora te toca amar lo que te hace distinta: no lo escondas, es justo lo que te hace brillar.',
           'Se abre un tiempo en el que lo oculto sale a la luz: tu rareza será tu mayor fuerza.'],
          ['You learned to hold your strangeness with calm, and that difference became your power.',
           'Now it is time to love what makes you different: do not hide it, it is exactly what makes you shine.',
           'A time opens in which hidden things come to light: your strangeness will be your greatest strength.']],
      a: ['Ama tu rareza y no la escondas.', 'Love your strangeness and do not hide it.'] },
    'XII': { e: ['la pausa que cambia la mirada', 'the pause that changes your view'],
      p: [['Hubo una pausa obligada que te dio la vuelta: ver las cosas del revés te enseñó qué importaba.',
           'Ahora no es momento de forzar: suelta el control y mira la situación desde otro ángulo.',
           'Se acerca una pausa necesaria: algo madurará mientras esperas, y lo verás todo distinto.'],
          ['There was an enforced pause that turned you upside down: seeing things the wrong way up taught you what mattered.',
           'This is not the time to force things: let go of control and look at the situation from another angle.',
           'A necessary pause is coming: something will ripen while you wait, and you will see everything differently.']],
      a: ['Suelta el control y cambia el ángulo.', 'Let go of control and change your angle.'] },
    'XIII': { e: ['la transformación profunda', 'deep transformation'],
      p: [['Algo terminó y lo dejaste ir: aquel final necesario limpió el terreno para lo que eres ahora.',
           'Ahora estás en plena transformación: deja ir lo que ya no respira, aunque todavía brille.',
           'Se abre un cambio profundo: un final que, lejos de ser una amenaza, abona lo que está por nacer.'],
          ['Something ended and you let it go: that necessary ending cleared the ground for who you are now.',
           'You are in the middle of a transformation: let go of what no longer breathes, even if it still shines.',
           'A deep change opens: an ending that, far from being a threat, feeds what is about to be born.']],
      a: ['Deja ir lo que ya no respira.', 'Let go of what no longer breathes.'] },
    'XIIII': { e: ['la calma y tu toque personal', 'calm and your personal touch'],
      p: [['Encontraste la medida justa con calma, y le pusiste tu esencia a lo que creabas.',
           'Ahora te toca ir despacio: mezcla con paciencia y ponle tu sello a todo lo que tocas.',
           'Se acerca un tiempo sereno y luminoso: tus creaciones llevarán tu marca más personal.'],
          ['You found the right measure calmly, and put your essence into what you were creating.',
           'Now it is time to go slowly: blend with patience and put your mark on everything you touch.',
           'A serene, luminous time is coming: your creations will carry your most personal mark.']],
      a: ['Hazlo con calma y ponle tu esencia.', 'Do it calmly and put your essence into it.'] },
    'XV': { e: ['la fuerza del deseo y sus lazos', 'the power of desire and its ties'],
      p: [['El deseo te ató con fuerza a algo: aquella pasión te dio energía y también te enseñó qué te sujeta.',
           'Ahora mira qué te ata: esa pasión puede ser tu prisión o tu motor.',
           'Se acerca un tiempo intenso de deseo y creatividad: úsalo sin dejar que te posea.'],
          ['Desire tied you strongly to something: that passion gave you energy and also showed you what holds you.',
           'Right now, look at what ties you: that passion can be your prison or your engine.',
           'An intense time of desire and creativity is coming: use it without letting it own you.']],
      a: ['Mira qué te ata y conviértelo en fuerza.', 'Look at what ties you and turn it into strength.'] },
    'XVI': { e: ['la expansión que rompe las paredes', 'the expansion that breaks the walls'],
      p: [['Creciste tanto que rompiste la casa: aquella ruptura te liberó.',
           'Ahora algo se te queda pequeño: no intentes volver a caber, deja que las paredes cedan.',
           'Se acerca una liberación repentina: lo que se rompa dejará salir lo que necesitaba salir.'],
          ['You grew so much you broke the house: that rupture set you free.',
           'Something is becoming too small for you right now: do not try to fit back in, let the walls give way.',
           'A sudden release is coming: whatever breaks will let out what needed to get out.']],
      a: ['No intentes volver a caber.', 'Do not try to fit back in.'] },
    'XVII': { e: ['el fluir que te lleva a tu lugar', 'the flow that leads you to your place'],
      p: [['Dejaste correr lo que guardabas y eso te ayudó a encontrar tu lugar en el mundo.',
           'Ahora te toca fluir: suelta sin retener y deja que tu guía brille aunque esté lejos.',
           'Se abre un tiempo de esperanza: estás cerca de encontrar tu lugar en el mundo.'],
          ['You let what you were holding flow, and it helped you find your place in the world.',
           'Now it is time to flow: let go without holding back and let your guide shine even from afar.',
           'A time of hope opens: you are close to finding your place in the world.']],
      a: ['Fluye y confía en tu estrella.', 'Flow and trust your star.'] },
    'XVIII': { e: ['la intuición que ve en la oscuridad', 'the intuition that sees in the dark'],
      p: [['Atravesaste un tiempo a oscuras guiada solo por la intuición, y no te equivocaste.',
           'Ahora no todo se ve claro: confía en lo que sientes aunque todavía no puedas verlo.',
           'Se acerca algo que tiene que salir: sueños, instinto y magnetismo te guiarán.'],
          ['You crossed a dark time guided only by intuition, and you were not wrong.',
           'Not everything is clear right now: trust what you feel even if you cannot see it yet.',
           'Something that has to come out is approaching: dreams, instinct and magnetism will guide you.']],
      a: ['Confía en lo que sientes aunque no lo veas.', 'Trust what you feel even if you cannot see it.'] },
    'XVIIII': { e: ['la luz y la alegría sencilla', 'light and simple joy'],
      p: [['Hubo luz después de la noche: una alegría sencilla que te devolvió la confianza.',
           'Ahora todo está a la vista y todo está bien: sal afuera y deja que te dé la luz.',
           'Se abre una etapa luminosa: claridad, calor y un nuevo comienzo con el corazón abierto.'],
          ['There was light after the night: a simple joy that gave you back your trust.',
           'Everything is in plain sight right now and everything is well: step outside and let the light reach you.',
           'A luminous stage opens: clarity, warmth and a new beginning with an open heart.']],
      a: ['Sal afuera y deja que te vean.', 'Step outside and let yourself be seen.'] },
    'XX': { e: ['la llamada de tu vocación', 'the call of your vocation'],
      p: [['Algo te llamó y respondiste: aquel despertar fue un renacer.',
           'Ahora hay algo que ya no puedes ignorar: escucha lo que te llama y levántate.',
           'Se acerca un renacer: una vocación que despierta y te pide que respondas.'],
          ['Something called you and you answered: that awakening was a rebirth.',
           'There is something you can no longer ignore: listen to what is calling you and rise.',
           'A rebirth is coming: a vocation awakening and asking you to answer.']],
      a: ['Responde a lo que te llama.', 'Answer what is calling you.'] },
    'XXI': { e: ['un mundo propio, raro y completo', 'a world of your own, strange and complete'],
      p: [['Construiste un mundo propio lleno de tus referencias, y en él aprendiste a jugar y a descubrir.',
           'Ahora lo tienes todo: explora sin miedo a lo extraño y sin dejar de sentir.',
           'Se abre un tiempo de realización: tu nicho, tu tecnología y tus emociones formarán un mundo completo.'],
          ['You built a world of your own full of your references, and in it you learned to play and discover.',
           'Right now you have it all: explore without fear of the strange and without ceasing to feel.',
           'A time of fulfilment opens: your niche, your technology and your emotions will form a complete world.']],
      a: ['Explora sin miedo a lo extraño.', 'Explore without fear of the strange.'] },
    'XXII': { e: ['la delicadeza de mirar tus propias heridas', 'the delicacy of looking at your own wounds'],
      p: [['Te pusiste alguna zancadilla sin darte cuenta, y esas marcas hoy forman parte de tu vestido.',
           'Ahora mira con dulzura dónde te haces daño: verlo es el primer paso para dejar de hacerlo.',
           'Se abre un tiempo de cuidado: tu fragilidad, mostrada sin miedo, será tu belleza.'],
          ['You tripped yourself up without noticing, and those marks are part of your dress today.',
           'Right now, look gently at where you hurt yourself: seeing it is the first step to stopping.',
           'A time of care opens: your fragility, shown without fear, will be your beauty.']],
      a: ['Trátate con delicadeza.', 'Treat yourself with delicacy.'] },
    'XXIII': { e: ['la obsesión que te enseña quién eres', 'the obsession that shows you who you are'],
      p: [['Hubo una obsesión, un vínculo que no soltabas, y gracias a ella conociste lo bueno y lo malo que tienes.',
           'Ahora revisa tus rutinas y tus malos hábitos: enseña al mundo lo que eres, manchas incluidas.',
           'Se acerca un tiempo de exponerte sin filtro: lo que muestres dejará de dominarte.'],
          ['There was an obsession, a bond you would not let go of, and through it you came to know the good and the bad in you.',
           'Right now, look at your routines and bad habits: show the world who you are, spots included.',
           'A time of exposing yourself unfiltered is coming: what you show will no longer rule you.']],
      a: ['Enséñate tal como eres y que te dé igual.', 'Show yourself as you are and do not care.'] },
    '555': { e: ['la promesa de abundancia', 'the promise of abundance'],
      p: [['Saltaste de línea temporal: algo que deseabas empezó a llegar y cambió tu forma de recibir.',
           'Ahora la abundancia está en camino: decide qué harás con ella cuando llegue.',
           'Se abre un tiempo de abundancia y deseo: prepárate para recibir y elige quién quieres ser.'],
          ['You jumped timelines: something you wished for began to arrive and changed the way you receive.',
           'Abundance is on its way: decide what you will do with it when it comes.',
           'A time of abundance and desire opens: get ready to receive and choose who you want to be.']],
      a: ['Prepárate para recibir y decide qué harás con ello.', 'Get ready to receive and decide what you will do with it.'] }
  };
  /* "de el" → "del", "a el" → "al" */
  function de_(x) { return x.indexOf('el ') === 0 ? 'del ' + x.slice(3) : 'de ' + x; }
  function a_(x) { return x.indexOf('el ') === 0 ? 'al ' + x.slice(3) : 'a ' + x; }
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  var SUM = [
    [function (e) { return 'Vienes de un tiempo marcado por ' + e[0] + '. Hoy todo gira en torno ' + a_(e[1]) + '. Y lo que se abre trae ' + e[2] + '.'; },
     function (e) { return 'You come from a time marked by ' + e[0] + '. Today everything revolves around ' + e[1] + '. And what opens ahead brings ' + e[2] + '.'; }],
    [function (e) { return 'Atrás queda ' + e[0] + '. En el centro de tu presente está ' + e[1] + '. Y delante se abre ' + e[2] + '.'; },
     function (e) { return 'Behind you lies ' + e[0] + '. At the heart of your present is ' + e[1] + '. And ahead, ' + e[2] + ' is opening up.'; }],
    [function (e) { return 'Tu tirada dibuja un camino: ' + de_(e[0]) + ' pasaste ' + a_(e[1]) + ', y ahora te espera ' + e[2] + '.'; },
     function (e) { return 'Your spread traces a path: from ' + e[0] + ' you moved to ' + e[1] + ', and now ' + e[2] + ' awaits you.'; }]
  ];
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
        '<span class="tc__img"><img src="' + v.img + '" alt="' + (v.name || c[0]) + '" draggable="false">' +
        (v.vid ? '<video src="' + v.vid + '" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>' : '') + '</span>' +
        (c[1] ? '<span class="tc__name">' + c[1] + (v.alias ? '<small class="tc__alias">' + v.alias + '</small>' : '') + '</span>'
              : '<span class="tc__name is-empty" aria-hidden="true">&nbsp;</span>') + '</div>';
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

    var sumT = -1;
    function deal() {
      sumT = -1;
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
      var L = lang(), li = L ? 0 : 1;
      if (sumT < 0) sumT = Math.floor(Math.random() * SUM.length);
      readEl.innerHTML = picked.map(function (p, k) {
        var c = C[p.i], v = p.v, m = MSG[c[0]];
        return '<article class="or-read"><p class="mono or-read__pos">' + POS[k][L ? 0 : 1] + '</p>' +
          '<h3 class="display or-read__title">' + c[0] + (c[1] ? ' · ' + c[1] : '') + '</h3>' +
          (v.name && v.name.toUpperCase() !== c[1] ? '<p class="or-read__es-name">' + v.name + '</p>' : '') +
          (m ? '<p class="or-read__msg">' + m.p[li][k] + '</p>' : '') +
          '<p class="or-read__text">' + (L ? v.es : v.en) + '</p></article>';
      }).join('') + summary(li);
      readEl.classList.add('is-on'); againBtn.hidden = false; hint.hidden = true; root.classList.add('is-read');
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function summary(li) {
      var ms = picked.map(function (p) { return MSG[C[p.i][0]]; });
      if (ms.some(function (m) { return !m; })) return '';
      var e = ms.map(function (m) { return m.e[li]; });
      return '<section class="or-sum"><p class="mono or-read__pos">' + (li ? 'Your reading’s message' : 'Mensaje de la tirada') + '</p>' +
        '<p class="or-sum__text">' + SUM[sumT][li](e) + '</p>' +
        '<p class="or-sum__adv"><span class="mono">' + (li ? 'The cards’ advice' : 'El consejo de las cartas') + '</span><b>' + ms[2].a[li] + '</b></p></section>';
    }
    againBtn.onclick = function () { deal(); root.scrollIntoView({ behavior: 'smooth' }); };
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () { if (picked.length === 3) setTimeout(read, 0); });
    deal();
  };
})();
