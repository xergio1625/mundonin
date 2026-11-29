/* Guía de regalos por edad: /regalos/ y una página por tramo (/regalos/<slug>/).
   Son consejos generales de juego y seguridad; no mencionan marcas, precios ni stock.
   En "ideas", el tercer valor es el slug de una categoría (ver categories.mjs). */
export const EDADES = [
  {
    slug: "bebes", em: "🍼", label: "bebé de 0 a 12 meses", short: "0 a 12 meses",
    h1: "Qué regalar a un bebé de 0 a 12 meses", sub: "Ideas seguras para descubrir el mundo con los sentidos.",
    title: "Regalos para bebés de 0 a 12 meses: ideas seguras | Mundonin",
    desc: "Qué regalar a un bebé de 0 a 12 meses: peluches suaves, sonajeros y juguetes seguros. Qué mirar y qué evitar al elegir, con ayuda en Ovalle.",
    intro: "En el primer año todo se descubre con las manos, los ojos y la boca. Les llaman la atención los colores fuertes, los sonidos suaves y las texturas. Al elegir, lo más importante es que el juguete sea seguro y resistente.",
    como: ["Llevan todo a la boca: conviene que las piezas sean grandes y resistentes.", "Disfrutan los sonidos suaves, como un sonajero.", "Les gustan las texturas distintas y los colores con contraste.", "Se calman con peluches suaves, siempre con un adulto cerca."],
    ideas: [
      ["Peluches", "Suaves, livianos y sin piezas que se puedan soltar. Mejor con ojos y nariz bordados.", "peluches"],
      ["Animales", "A esta edad conviene elegir figuras blandas o muy grandes, y evitar las pequeñas.", "animales"]
    ],
    formula: { pequeno: "Un sonajero o un mordedor.", principal: "Un peluche suave y lavable.", compartir: "Un libro de tela o de cartón grueso para mirar juntos." },
    evitar: ["Piezas pequeñas que quepan en la boca.", "Cordones o cintas largas.", "Pilas botón e imanes: no son para bebés.", "Juguetes duros o pesados que puedan golpearlo."],
    faqs: [
      ["¿Puedo dejar un peluche en la cuna?", "Para dormir, las recomendaciones pediátricas suelen sugerir una cuna sin peluches ni objetos blandos durante el primer año. Úsalo para jugar acompañado. Ante cualquier duda, consulta a su pediatra."],
      ["¿Qué miro en un peluche para un bebé?", "Revisa ojos, nariz y botones: si parecen sueltos, no es para un bebé. Elige los bordados y las costuras firmes."],
      ["¿Qué regalo casi nunca falla?", "Un peluche suave y lavable, pensando siempre en la seguridad."]
    ]
  },
  {
    slug: "1-ano", em: "🚗", label: "niño o niña de 1 año", short: "1 año",
    h1: "Qué regalar a un niño o niña de 1 año", sub: "Para empujar, apilar, imitar y explorar con seguridad.",
    title: "Qué regalar a un niño de 1 año: ideas y consejos | Mundonin",
    desc: "Ideas de regalo para un niño o niña de 1 año: autos grandes, animales de una pieza y peluches. Qué mirar y qué evitar, con ayuda en Ovalle.",
    intro: "Alrededor del primer año empiezan a pararse y a caminar, a empujar, a apilar y a imitar lo que ven en casa. Todavía lo exploran con la boca, así que la seguridad sigue siendo lo primero.",
    como: ["Empujan, arrastran y llevan cosas de un lado a otro.", "Imitan sonidos de animales y de autos.", "Disfrutan apilar y botar.", "Les encanta repetir el mismo juego una y otra vez."],
    ideas: [
      ["Autos y carritos", "Autos y camiones grandes, de una pieza y fáciles de empujar.", "autos-y-carritos"],
      ["Animales", "Figuras grandes y de una sola pieza, para nombrarlas e imitar sus sonidos.", "animales"],
      ["Peluches", "Un compañero para abrazar y “cuidar”.", "peluches"]
    ],
    formula: { pequeno: "Un animal grande o un auto fácil de empujar.", principal: "Un camión o auto grande y resistente.", compartir: "Un libro de cartón con dibujos grandes." },
    evitar: ["Piezas pequeñas o que se puedan desarmar.", "Juegos de mesa con fichas pequeñas.", "Bordes filosos o pintura que se descascare."],
    faqs: [
      ["¿Es mejor un auto o un peluche?", "Los dos sirven. El auto motiva a moverse y el peluche acompaña. Si dudas, regala uno pequeño de un tipo y uno principal del otro."],
      ["¿Sirven los animales de plástico?", "Sí, si son grandes y de una sola pieza: así no hay partes que se suelten."],
      ["¿Cuántos juguetes necesita?", "Pocos y bien elegidos. Guardar algunos y rotarlos cada semana hace que parezcan nuevos."]
    ]
  },
  {
    slug: "2-anos", em: "🐘", label: "niño o niña de 2 años", short: "2 años",
    h1: "Qué regalar a un niño o niña de 2 años", sub: "Camiones, animales y peluches para el juego de imitar.",
    title: "Qué regalar a un niño de 2 años: ideas y consejos | Mundonin",
    desc: "Qué regalar a un niño o niña de 2 años: camiones, animales de granja y peluches para el juego de imitar. Consejos de seguridad y qué evitar.",
    intro: "A los 2 años corren, saltan y quieren hacerlo todo solos. Empieza el juego de imitar: dar de comer al peluche, empujar el auto, armar torres. Siguen necesitando juguetes sin piezas pequeñas.",
    como: ["Imitan lo que hacen los adultos: cocinar, manejar, cuidar.", "Les gusta transportar, llenar y vaciar.", "Empiezan a nombrar animales y objetos.", "Cambian rápido de juego, y eso está bien."],
    ideas: [
      ["Autos y carritos", "Camiones y autos de carga: les encanta llenarlos y vaciarlos.", "autos-y-carritos"],
      ["Animales", "Granjas grandes para nombrar animales y hacer sus sonidos.", "animales"],
      ["Peluches", "Un amigo para el juego de imitar: dar de comer, abrigar, hacer dormir.", "peluches"],
      ["Mochilas", "Una mochila pequeña puede ser un regalo muy divertido para jugar a “salir de paseo”.", "mochilas"]
    ],
    formula: { pequeno: "Un animal grande o un auto resistente.", principal: "Un camión de carga grande.", compartir: "Un set de animales de granja para jugar en familia." },
    evitar: ["Piezas pequeñas que puedan tragar.", "Juegos con reglas complicadas.", "Demasiados juguetes a la vez."],
    faqs: [
      ["¿Les sirve un juego de mesa?", "Todavía es temprano para los juegos con reglas; mejor esperar a los 5 o 6 años. A esta edad funcionan mejor los juegos de imitar y de moverse."],
      ["¿Qué tamaño de peluche elijo?", "Uno que pueda abrazar con los dos brazos, resistente y fácil de lavar."],
      ["¿Qué regalo es seguro si no sé qué tiene?", "Un camión grande o un set de animales grandes: sirven mucho y no tienen piezas diminutas."]
    ]
  },
  {
    slug: "3-anos", em: "🧸", label: "niño o niña de 3 años", short: "3 años",
    h1: "Qué regalar a un niño o niña de 3 años", sub: "La edad de la imaginación: casi todo se convierte en juego.",
    title: "Qué regalar a un niño de 3 años: ideas y consejos | Mundonin",
    desc: "Ideas de regalo para un niño o niña de 3 años: animales, autos, peluches y lápices de colores. Qué mirar y qué evitar, con ayuda en Ovalle.",
    intro: "A los 3 años la imaginación se despierta: inventan historias, hablan con sus juguetes y juegan a ser otros. Es una edad muy agradecida para regalar, porque casi todo se convierte en juego.",
    como: ["Inventan historias con peluches, animales y autos.", "Juegan a roles: la tienda, el doctor, el viaje.", "Hacen preguntas todo el día.", "Empiezan a compartir, con ayuda."],
    ideas: [
      ["Animales", "Granjas y zoológicos: inventar rescates y ordenarlos por tamaño.", "animales"],
      ["Autos y carritos", "Camiones, autos y rampas para transportar, chocar y hacer carreras.", "autos-y-carritos"],
      ["Peluches", "Para el té de peluches, el hospital o la hora de dormir.", "peluches"],
      ["Librería", "Lápices de colores gruesos y hojas para dibujar.", "libreria"],
      ["Mochilas", "Una mochila pequeña para “ir de aventura” o para el jardín.", "mochilas"]
    ],
    formula: { pequeno: "Lápices de colores gruesos o un animal.", principal: "Un set de animales o un camión grande.", compartir: "Un juego de memoria o un rompecabezas simple para hacer en familia." },
    evitar: ["Piezas pequeñas si aún se llevan cosas a la boca.", "Juegos de mesa con reglas largas: es pronto para ludo o dominó.", "Juguetes que dependen de pilas para funcionar."],
    faqs: [
      ["¿Qué regalar para su primer día de jardín?", "Una mochila pequeña y lápices de colores gruesos. Son útiles y los hacen sentir grandes."],
      ["¿Ya puedo regalar un juego de mesa?", "Los clásicos con reglas funcionan mejor desde los 5 o 6 años. A los 3 es más entretenido el juego de imaginar."],
      ["¿Los autos son solo para niños?", "No. Los autos y camiones gustan a cualquier niño o niña; fíjate en lo que le llama la atención."]
    ]
  },
  {
    slug: "4-y-5-anos", em: "🎲", label: "niño o niña de 4 o 5 años", short: "4 y 5 años",
    h1: "Qué regalar a un niño o niña de 4 o 5 años", sub: "Para imaginar, compartir y empezar a jugar con reglas simples.",
    title: "Qué regalar a un niño de 4 o 5 años: ideas y consejos | Mundonin",
    desc: "Ideas de regalo para niños de 4 y 5 años: juegos de mesa simples, animales, autos con pista, lápices y mochila para el kínder. Consejos para elegir.",
    intro: "Entre los 4 y 5 años les encanta imaginar, compartir y empezar a jugar con reglas simples. Arman historias largas, dibujan y quieren jugar con otros niños. Es una edad ideal para regalos que se juegan entre varios.",
    como: ["Juegan con otros niños y empiezan a respetar turnos.", "Arman historias con varios personajes.", "Dibujan y colorean con más precisión.", "Los primeros juegos con reglas simples empiezan a gustarles."],
    ideas: [
      ["Juegos de mesa", "Ludo, damas o dominó con ayuda de un adulto: reglas simples y partidas cortas.", "juegos-de-mesa"],
      ["Animales", "Granjas y zoológicos más grandes, con varias especies.", "animales"],
      ["Autos y carritos", "Pistas, rampas y autos para hacer carreras.", "autos-y-carritos"],
      ["Librería", "Lápices de colores, estuche y cuadernos para dibujar.", "libreria"],
      ["Mochilas", "Para el kínder: pequeña, liviana y fácil de abrir y cerrar solos.", "mochilas"]
    ],
    formula: { pequeno: "Un set de lápices de colores o un estuche.", principal: "Un set de animales o autos con pista.", compartir: "Un juego de mesa simple, como el ludo." },
    evitar: ["Juegos con reglas largas o que requieran leer.", "Piezas diminutas si hay hermanos menores en casa.", "Regalos que solo se usan solos: mejor los que se comparten."],
    faqs: [
      ["¿Desde qué edad pueden jugar juegos de mesa?", "Con ayuda de un adulto, desde los 5 años. A los 6 o 7 ya juegan casi solos con los clásicos."],
      ["¿Qué regalar para el kínder?", "Una mochila pequeña, un estuche y lápices de colores. Se usan todos los días."],
      ["¿Qué es mejor, un regalo para jugar solo o acompañado?", "Los que se juegan entre varios duran más: juegos de mesa, pistas con autos, granjas para armar entre todos."]
    ]
  },
  {
    slug: "6-y-7-anos", em: "✏️", label: "niño o niña de 6 o 7 años", short: "6 y 7 años",
    h1: "Qué regalar a un niño o niña de 6 o 7 años", sub: "Juegos con reglas, colecciones y sus primeras cosas propias.",
    title: "Qué regalar a un niño de 6 o 7 años: ideas y consejos | Mundonin",
    desc: "Qué regalar a un niño o niña de 6 o 7 años: juegos de mesa clásicos, estuche y lápices, mochila y animales para coleccionar. Consejos para elegir.",
    intro: "A los 6 y 7 años empiezan el colegio de verdad: leen, escriben y les gusta coleccionar y jugar con reglas. Disfrutan los desafíos y los juegos en grupo, y también inventar sus propios juegos.",
    como: ["Aprenden a leer y escribir, y les gusta mostrarlo.", "Coleccionan animales, figuras o láminas.", "Juegan con reglas y toleran mejor perder.", "Quieren tener sus propias cosas, como su estuche o su mochila."],
    ideas: [
      ["Juegos de mesa", "Los clásicos funcionan muy bien: ludo, damas y dominó, para jugar con la familia.", "juegos-de-mesa"],
      ["Librería", "Un estuche con diseño, lápices de colores y cuadernos para estrenar.", "libreria"],
      ["Mochilas", "Cómoda, resistente y con el diseño que le gusta.", "mochilas"],
      ["Autos y carritos", "Carreras, pistas y circuitos armados por ellos.", "autos-y-carritos"],
      ["Animales", "Sets con varias especies para coleccionar y armar escenas.", "animales"]
    ],
    formula: { pequeno: "Lápices de colores o una goma con diseño.", principal: "Una mochila o un estuche completo.", compartir: "Un juego de mesa clásico para toda la familia." },
    evitar: ["Juguetes pensados para más pequeños.", "Regalos muy específicos de una serie o personaje: pueden repetirse.", "Juegos con demasiadas piezas si no tienen dónde guardarlos."],
    faqs: [
      ["¿Qué regalar para el regreso a clases?", "Una mochila, un estuche y lápices de colores. Mira nuestra guía de regreso a clases para armar la lista sin gastar de más."],
      ["¿Qué juego de mesa elijo?", "Los clásicos son la apuesta segura: se entienden en minutos y juegan abuelos, padres e hijos."],
      ["¿Les gusta coleccionar?", "Mucho. Un set de animales o figuras que puedan ir completando suele ser un acierto."]
    ]
  },
  {
    slug: "8-a-10-anos", em: "🧩", label: "niño o niña de 8 a 10 años", short: "8 a 10 años",
    h1: "Qué regalar a un niño o niña de 8 a 10 años", sub: "Estrategia, colecciones y cosas propias que reflejen sus gustos.",
    title: "Qué regalar a un niño de 8 a 10 años: ideas y consejos | Mundonin",
    desc: "Ideas de regalo para niños de 8 a 10 años: juegos de estrategia, útiles con estilo, mochila y animales para coleccionar. Consejos para acertar.",
    intro: "Entre los 8 y 10 años les gusta pensar, crear y coleccionar. Juegan en grupo, tienen sus propios gustos y empiezan a valorar tener cosas propias. Los juegos de estrategia y los útiles que les gustan son muy bien recibidos.",
    como: ["Piensan estrategias y disfrutan ganar, y también perder.", "Coleccionan y organizan sus cosas.", "Prefieren jugar con amigos y con la familia.", "Les gusta dibujar, crear y construir."],
    ideas: [
      ["Juegos de mesa", "Dominó, damas y otros juegos con estrategia para jugar en grupo.", "juegos-de-mesa"],
      ["Librería", "Sets de lápices, estuches y cuadernos con su estilo.", "libreria"],
      ["Mochilas", "Con más capacidad, cuidando siempre el peso que carga.", "mochilas"],
      ["Animales", "Para coleccionar y armar escenas completas.", "animales"]
    ],
    formula: { pequeno: "Un set de lápices o un cuaderno con diseño.", principal: "Una mochila o un juego de estrategia.", compartir: "Un juego de mesa para jugar con amigos o hermanos." },
    evitar: ["Juguetes que se vean “de más chico”: pueden sentirse avergonzados.", "Regalar sin preguntar si ya lo tiene.", "Juegos muy largos si no tienen con quién jugar."],
    faqs: [
      ["¿Qué regalar si ya tiene de todo?", "Algo para compartir: un juego de mesa o un set para crear junto a su familia suele ser distinto a lo que ya tiene."],
      ["¿Un regalo para el colegio?", "Un estuche o una mochila con el diseño que le guste. Los usa todos los días y se siente propio."],
      ["¿Cómo sé qué le gusta?", "Pregunta a sus papás o mira qué dibuja y con qué juega. Si dudas, los clásicos casi nunca fallan."]
    ]
  },
  {
    slug: "11-anos-o-mas", em: "🎒", label: "niño o niña de 11 años o más", short: "11 años o más",
    h1: "Qué regalar a un niño o niña de 11 años o más", sub: "Útiles, mochila y juegos para compartir con amigos.",
    title: "Qué regalar a un niño de 11 años o más: ideas y consejos | Mundonin",
    desc: "Qué regalar a un niño o niña de 11 años o más: útiles propios, buena mochila y juegos de mesa para jugar con amigos. Consejos para acertar.",
    intro: "A partir de los 11 años ya no quieren regalos “de niño”. Valoran lo que muestra su personalidad: útiles propios, una buena mochila y juegos para jugar con amigos. Lo mejor es preguntar qué le gusta o regalar algo práctico y bonito.",
    como: ["Quieren cosas que los representen.", "Disfrutan los juegos de mesa con amigos.", "Usan mucho la mochila y los útiles.", "Prefieren elegir por sí mismos."],
    ideas: [
      ["Mochilas", "Una mochila resistente y con estilo, que aguante el uso diario.", "mochilas"],
      ["Librería", "Útiles propios: lápices, destacadores y cuadernos con diseño.", "libreria"],
      ["Juegos de mesa", "Juegos para jugar con amigos y con la familia.", "juegos-de-mesa"]
    ],
    formula: { pequeno: "Un set de lápices o destacadores.", principal: "Una mochila o un estuche con estilo.", compartir: "Un juego de mesa para jugar con amigos." },
    evitar: ["Juguetes de menos edad, salvo que coleccione.", "Regalar sin preguntar sus gustos.", "Cosas demasiado infantiles en el diseño."],
    faqs: [
      ["¿Y si no sé qué le gusta?", "Un juego de mesa para jugar con amigos o útiles con buen diseño casi nunca fallan. También puedes preguntar a sus papás."],
      ["¿Un peluche es buena idea?", "Depende: si colecciona o le gustan, sí; si no, mejor otra cosa."],
      ["¿Qué regalar para el regreso a clases?", "Mochila, estuche y útiles con su estilo. Mira nuestra guía de regreso a clases."]
    ]
  }
];
