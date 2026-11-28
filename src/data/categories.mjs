/* Categorías del sitio: una página por cada una (/categorias/<slug>/).
   Los textos son guías generales; no mencionan marcas, precios ni stock.
   "cat" debe coincidir con el campo cat de los artículos para enlazarlos. */
export const CATEGORIES = [
  {
    slug: "peluches", name: "Peluches", em: "🧸", cat: "Peluches",
    h1: "Peluches en Ovalle", sub: "Cómo elegir un peluche que acompañe de verdad.",
    title: "Peluches en Ovalle: cómo elegir el ideal | Mundonin",
    desc: "Peluches en la Feria Modelo de Ovalle. Te contamos cómo elegir uno según la edad y qué mirar en costuras, ojos y materiales.",
    short: "Compañeros para abrazar, cuidar e inventar historias.",
    intro: "Un peluche suele ser el primer amigo de un niño o una niña: lo abraza para dormir, lo cuida y le cuenta sus cosas. En Mundonin tenemos peluches. Llegan en pocas unidades y muchos no se reponen, así que si uno te gusta, consúltalo pronto.",
    ages: [
      ["0 a 1 año", "Peluches suaves y livianos, sin piezas pequeñas que se puedan soltar. Mejor con ojos y nariz bordados."],
      ["2 a 3 años", "Un tamaño que puedan abrazar con los dos brazos, resistente y fácil de lavar."],
      ["4 a 6 años", "Compañeros de juego: les dan de comer, los cuidan y arman té de peluches e historias."],
      ["7 años o más", "Para coleccionar, decorar o regalar con cariño. A esta edad pesa más el diseño que les gusta."]
    ],
    tips: [
      "Revisa que las costuras estén firmes y que no queden hilos sueltos.",
      "Para menores de 3 años, ojos y nariz bien sujetos; mejor si están bordados.",
      "Mira la etiqueta: indica los materiales y cómo lavarlo.",
      "Si dudas entre varios, fíjate en cuál toma primero el niño o la niña."
    ],
    faqs: [
      ["¿Desde qué edad puedo regalar un peluche?", "Desde recién nacido, siempre que no tenga piezas pequeñas que se puedan soltar. Para menores de 3 años, elige ojos y nariz bordados y costuras firmes."],
      ["¿Cómo se lava un peluche?", "Lo más seguro es seguir la etiqueta del fabricante. Si algo no queda claro, escríbenos por WhatsApp y te orientamos."],
      ["¿Qué peluches tienen hoy?", "Cambia seguido, porque llegan en pocas unidades. Escríbenos por WhatsApp y te contamos qué hay."]
    ]
  },
  {
    slug: "animales", name: "Animales", em: "🐘", cat: "Animales",
    h1: "Animales de juguete en Ovalle", sub: "Figuras y sets de animales para jugar, aprender e inventar historias.",
    title: "Animales de juguete en Ovalle: sets y figuras | Mundonin",
    desc: "Animales de juguete para todas las edades en Ovalle. Cómo elegir figuras seguras y entretenidas, y por qué son un regalo que dura.",
    short: "Figuras para armar granjas, zoológicos y aventuras.",
    intro: "Los animales de juguete sirven a los 2 años y siguen sirviendo a los 8: primero se nombran y se imitan sus sonidos, y después se arman granjas, zoológicos y aventuras enteras. En Mundonin tenemos animales de juguete. Llegan en pocas unidades y muchos no se reponen.",
    ages: [
      ["1 a 2 años", "Figuras grandes, de una sola pieza y sin partes pequeñas."],
      ["3 a 4 años", "Granjas y zoológicos: ordenarlos por tamaño, por dónde viven o por el sonido que hacen."],
      ["5 a 8 años", "Historias con rescates y viajes. Los sets con varias especies dan más juego."],
      ["9 años o más", "Coleccionar y aprender de dónde viene cada animal."]
    ],
    tips: [
      "Para menores de 3 años, figuras de un solo cuerpo y sin partes que se desprendan.",
      "Busca variedad de tamaños: el juego se vuelve más rico.",
      "Revisa que no tengan bordes filosos ni pintura que se descascare.",
      "Elige figuras que resistan golpes: se van a caer muchas veces."
    ],
    faqs: [
      ["¿Es un buen regalo si no sé qué le gusta al niño?", "Sí. Gustan a casi todas las edades, no necesitan pilas y se combinan con lo que ya tiene en casa."],
      ["¿Sirven para bebés?", "Para menores de 3 años elige figuras grandes y de una pieza, y evita las muy pequeñas."],
      ["¿Cómo se juega con ellos?", "Prueba ordenarlos por tamaño, armar un zoológico en el living o inventar un cuento con tres animales."]
    ]
  },
  {
    slug: "juegos-de-mesa", name: "Juegos de mesa", em: "🎲", cat: "Juegos de mesa",
    h1: "Juegos de mesa en Ovalle", sub: "Para jugar en familia, con reglas simples y un rato compartido.",
    title: "Juegos de mesa en Ovalle: para toda la familia | Mundonin",
    desc: "Juegos de mesa para jugar en familia en Ovalle. Cómo elegir según la edad y la cantidad de jugadores, y por qué los clásicos nunca fallan.",
    short: "Clásicos y juegos para pasar un buen rato en familia.",
    intro: "Un juego de mesa logra algo difícil: que todos levanten la mirada de la pantalla. En Mundonin tenemos juegos de mesa. Llegan en pocas unidades y muchos no se reponen.",
    ages: [
      ["5 a 6 años", "Reglas simples y partidas cortas."],
      ["7 a 9 años", "Más estrategia y partidas más largas."],
      ["10 años o más", "Juegos con retos, por equipos o para jugar con amigos."],
      ["Toda la familia", "Los clásicos, que juegan abuelos, padres e hijos en igualdad."]
    ],
    tips: [
      "Elige según cuántas personas van a jugar; la caja indica el mínimo y el máximo.",
      "Fíjate en la edad recomendada de la caja: ayuda a que el juego no frustre ni aburra.",
      "Los clásicos, como ludo, dominó o damas, se entienden en dos minutos.",
      "Pongan reglas de la casa antes de empezar y guarden las piezas en bolsitas."
    ],
    faqs: [
      ["¿Desde qué edad se puede jugar?", "Con reglas simples, desde los 5 o 6 años. La edad recomendada viene indicada en la caja."],
      ["¿Qué juego sirve para jugar con los abuelos?", "Los clásicos: se entienden rápido y juegan todas las edades."],
      ["¿Cuántas personas pueden jugar?", "Depende del juego y lo indica la caja. Si nos cuentas cuántos son, te orientamos por WhatsApp."]
    ]
  },
  {
    slug: "autos-y-carritos", name: "Autos y carritos", em: "🚗", cat: "Autos y carritos",
    h1: "Autos y carritos de juguete en Ovalle", sub: "Desde el primer auto hasta las carreras en grupo.",
    title: "Autos y carritos de juguete en Ovalle | Mundonin",
    desc: "Autos, camiones y carritos de juguete en Ovalle. Qué mirar según la edad, de 1 a 6 años, y cómo elegir uno resistente.",
    short: "Para rodar, cargar, hacer carreras e inventar ciudades.",
    intro: "Los autos son de los juguetes que más rápido se hacen amigos de un niño o una niña. Los hay para rodar, cargar, hacer carreras o inventar ciudades. En Mundonin tenemos autos y carritos. Llegan en pocas unidades y muchos no se reponen.",
    ages: [
      ["1 a 2 años", "Autos grandes, de una pieza, sin partes pequeñas y fáciles de empujar."],
      ["3 a 4 años", "Camiones y autos de carga: les gusta transportar cosas y llenarlos."],
      ["5 a 6 años", "Aparecen las carreras, las pistas y el juego en grupo."],
      ["7 años o más", "Coleccionar y armar circuitos."]
    ],
    tips: [
      "Revisa que las ruedas estén firmes.",
      "Que no tenga bordes filosos ni piezas que se suelten.",
      "Elige uno resistente a golpes: van a chocar mucho.",
      "Si es para regalar, mejor uno que se pueda jugar entre varios niños."
    ],
    faqs: [
      ["¿Qué auto regalar a un niño de 2 años?", "Uno grande, de una pieza y sin partes pequeñas que se puedan soltar."],
      ["¿Sirven también para las niñas?", "Claro. Los autos y los camiones gustan a cualquier niño o niña; fíjate en lo que le llama la atención."],
      ["¿Cómo hacer una carrera en casa?", "Armen una rampa con un libro o una tabla y midan hasta dónde llega cada auto."]
    ]
  },
  {
    slug: "mochilas", name: "Mochilas", em: "🎒", cat: "Mochilas",
    h1: "Mochilas escolares en Ovalle", sub: "Cómo elegir una mochila cómoda, resistente y que se quieran poner.",
    title: "Mochilas escolares en Ovalle: cómo elegir bien | Mundonin",
    desc: "Mochilas para el colegio en Ovalle. Qué mirar: espalda acolchada, tirantes anchos, tamaño y peso. Consejos para elegir y consulta por WhatsApp.",
    short: "Cómodas, resistentes y con el diseño que les gusta.",
    intro: "Una buena mochila acompaña al niño o la niña todos los días, así que importa que sea cómoda y que le guste. En Mundonin tenemos mochilas. Llegan en pocas unidades y muchos modelos no se reponen, por eso conviene consultar con tiempo antes del regreso a clases.",
    ages: [
      ["4 a 6 años", "Tamaño pequeño, liviana y fácil de abrir y cerrar solos."],
      ["7 a 9 años", "Espacio para cuadernos y estuche, con tirantes anchos."],
      ["10 a 12 años", "Más capacidad, cuidando siempre el peso que carga."]
    ],
    tips: [
      "Espalda acolchada y tirantes anchos y ajustables.",
      "Cierres firmes y que el niño o la niña pueda ponérsela solo.",
      "Como referencia, cargada no debería pasar del 10% de su peso.",
      "Que tenga el diseño que le gusta: se la querrá poner.",
      "Marca la mochila con su nombre."
    ],
    faqs: [
      ["¿Qué tamaño elijo?", "Como referencia, que no sea más ancha que sus hombros y que quede pegada a la espalda, sin colgar por debajo de la cintura."],
      ["¿Cuánto peso puede cargar?", "Como referencia, no más del 10% del peso del niño o la niña."],
      ["¿Cuándo conviene comprarla?", "Con tiempo antes del regreso a clases: de cada modelo hay pocas unidades y muchos no se reponen."]
    ]
  },
  {
    slug: "libreria", name: "Librería", em: "✏️", cat: "Librería",
    h1: "Útiles escolares y librería en Ovalle", sub: "Lápices, estuches y lo esencial para el colegio y para crear en casa.",
    title: "Útiles escolares y librería en Ovalle | Mundonin",
    desc: "Útiles escolares y artículos de librería en Ovalle: lápices, estuches y más. Cómo armar la lista sin gastar de más y qué comprar primero.",
    short: "Lápices, estuches y lo esencial para el colegio.",
    intro: "Lápices, estuches y artículos para el colegio, para dibujar o para regalar. En Mundonin tenemos artículos de librería. Llegan en pocas unidades y muchos no se reponen.",
    ages: [
      ["4 a 6 años", "Lápices de colores gruesos, hojas y juegos para dibujar."],
      ["7 a 10 años", "Estuche completo, lápices de colores y lo que pida la lista del colegio."],
      ["11 años o más", "Útiles propios, destacadores y lo que pida cada asignatura."],
      ["Para regalar", "Sets de lápices, estuches con diseño y packs de dos o tres artículos."]
    ],
    tips: [
      "Revisa la lista oficial del colegio antes de salir a comprar.",
      "Compra primero lo esencial y completa con calma.",
      "Marca todo con el nombre: un estuche sin nombre es un estuche perdido.",
      "Los lápices de colores y los estuches se pueden ir completando durante el año."
    ],
    faqs: [
      ["¿Puedo enviar la lista de mi colegio?", "Sí. Escríbenos por WhatsApp o usa el formulario de regreso a clases y te contamos qué tenemos."],
      ["¿Qué compro primero?", "Lo esencial de la lista: cuadernos, lápices y estuche. Lo demás puede ir llegando."],
      ["¿Se pueden armar packs de regalo?", "Sí, combinando dos o tres productos pequeños. Mira nuestra guía de packs y pregúntanos qué hay hoy."]
    ]
  }
];
