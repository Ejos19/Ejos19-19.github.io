// js/lessons/c006.js
const c006 = {
  id: "C006",
  date: "2026-12-16",
  title: "Atelier Pro: Área vs. Perímetro, Cadenas de Vida y Precisión",
  subtitle:
    "Consolidamos perímetro y área, redacción con punto y seguido, cadenas alimentarias, Venezuela e inglés.",
  sections: [
    {
      id: "lectura",
      icon: "📖",
      title: "Lectura y comprensión atenta",
      min: 15,
      theme: "lec",
      intro:
        "Lee con calma este texto y responde con oraciones claras, revisando ortografía y puntuación antes de pasar a la siguiente pregunta.",
      cards: [
        {
          visual: "🧵📐",
          title: "Orden en el corte",
          desc: "Contorno vs. superficie",
        },
        {
          visual: "🌱🦊",
          title: "Equilibrio natural",
          desc: "Cada ser cumple un rol",
        },
        {
          visual: "✅🔍",
          title: "Revisión final",
          desc: "Leer lo escrito mejora todo",
        },
      ],
      story: [
        "El rincón de los patrones en la casa de Nicolle",
        "Para preparar su nueva colección, Nicolle organizó una mesa de trabajo con buena luz y espacio suficiente. Primero midió el borde de la mesa para saber cuánto espacio tenía alrededor y calculó la superficie rectangular donde extendería sus pliegues de tela. Luego anotó sus observaciones paso a paso y leyó en voz alta lo que escribió para asegurarse de que cada frase se entendiera sin tropiezos.",
        "✂️ 📏 👗 ✨",
      ],
      acts: [
        [
          "Comprensión y revisión",
          "Responde con oraciones completas y revisa que no te falten letras ni puntos.",
          [
            [
              "c006_lec1",
              "¿Cómo preparó Nicolle su espacio de trabajo antes de extender los pliegues de tela?",
              "area",
            ],
            [
              "c006_lec2",
              "¿Por qué leyó en voz alta lo que escribió y qué beneficio tiene hacer eso?",
              "area",
            ],
            [
              "c006_lec3",
              "Escribe un título creativo para este relato y explica en una frase por qué va bien con la historia.",
              "text",
            ],
          ],
          "Recuerda leer tu respuesta una vez terminada para evitar errores de teclado o letras omitidas.",
        ],
      ],
    },
    {
      id: "matematica",
      icon: "📐",
      title: "Matemática: Perímetro, Área y Multiplicación Decimal",
      min: 35,
      theme: "mat",
      intro:
        "El PERÍMETRO es el borde o contorno total de una figura (se mide en m o cm). El ÁREA de un rectángulo es la superficie interior y se calcula multiplicando largo por ancho (se mide en m² o cm²).",
      cards: [
        { visual: "📏⬜", title: "Perímetro", desc: "Suma de todos los lados" },
        { visual: "✖️🟦", title: "Área (Rectángulo)", desc: "Largo × Ancho" },
        {
          visual: "💲🔢",
          title: "Decimal × Entero",
          desc: "Multiplica y cuenta decimales",
        },
      ],
      acts: [
        [
          "A. Diferencio perímetro y área",
          "Resuelve paso a paso y escribe la unidad correcta en cada caso.",
          [
            [
              "c006_mat1",
              "Una mesa de corte rectangular mide 2 m de largo y 1 m de ancho. ¿Cuál es su perímetro y cuál es su área?",
              "area",
            ],
            [
              "c006_mat2",
              "Si un retazo cuadrado mide 0,5 m de cada lado, ¿cuánto mide su perímetro (la suma de sus 4 lados)?",
              "text",
            ],
          ],
          "En 0,5 m + 0,5 m + 0,5 m + 0,5 m, sumar cuatro mitades da 2,0 m (2 metros).",
        ],
        [
          "B. Cálculos del taller con decimales",
          "Muestra tu procedimiento y resultado con claridad.",
          [
            [
              "c006_mat3",
              "Si cada metro de encaje cuesta $2,50 y compras 3 metros, ¿cuánto pagas en total?",
              "area",
            ],
            [
              "c006_mat4",
              "Tenías $15,00 para materiales. Gastas $7,50 en telas y $2,50 en hilos. ¿Cuánto dinero te queda?",
              "area",
            ],
          ],
        ],
      ],
    },
    {
      id: "lenguaje",
      icon: "✍️",
      title: "Lenguaje: Punto y Seguido y Ortografía",
      min: 25,
      theme: "len",
      intro:
        "Cuando terminas una idea completa dentro de un párrafo, coloca un PUNTO Y SEGUIDO y comienza la siguiente oración con MAYÚSCULA.",
      cards: [
        {
          visual: "🔵✍️",
          title: "Punto y seguido",
          desc: "Separa oraciones en un mismo párrafo",
        },
        {
          visual: "🔤📖",
          title: "Tildes claras",
          desc: "Árbol, diseño, lápiz, también",
        },
      ],
      acts: [
        [
          "A. Mejoro la puntuación y las tildes",
          "Reescribe cada texto usando mayúsculas, tildes y punto y seguido donde corresponda.",
          [
            [
              "c006_len1",
              "Corrige: 'el arbol de algodon crece con luz y agua los animales cuidan el bosque'",
              "area",
            ],
            [
              "c006_len2",
              "Corrige: 'nicolle dibujo su boceto digital despues reviso las medidas y guardo el archivo'",
              "area",
            ],
          ],
        ],
        [
          "B. Redacción con punto y seguido",
          "Escribe un párrafo de 5 oraciones separadas por punto y seguido sobre cómo cuidas tus materiales y tu espacio de estudio.",
          [
            ["c006_len3", "Título de tu párrafo:", "text"],
            ["c006_len4", "Escribe tu párrafo aquí:", "tall"],
          ],
        ],
      ],
    },
    {
      id: "ciencias",
      icon: "🌿",
      title: "Ciencias Naturales: Relaciones en el Ecosistema",
      min: 15,
      theme: "cie",
      intro:
        "En un ecosistema, las plantas producen alimento con la luz del sol, los animales se alimentan de plantas u otros animales, y los descomponedores ayudan a devolver nutrientes al suelo.",
      cards: [
        {
          visual: "☀️🌿",
          title: "Productores",
          desc: "Plantas que fabrican alimento",
        },
        {
          visual: "🦌🐾",
          title: "Consumidores",
          desc: "Obtienen energía de otros seres",
        },
        {
          visual: "🍄🍂",
          title: "Descomponedores",
          desc: "Reciclan materia en el suelo",
        },
      ],
      acts: [
        [
          "Cadena alimentaria y cuidado ambiental",
          "Responde conectando las ideas del ecosistema.",
          [
            [
              "c006_cie1",
              "Con base en tu dibujo del ecosistema del bosque, menciona un ser vivo que actúe como productor y uno que actúe como consumidor.",
              "area",
            ],
            [
              "c006_cie2",
              "¿Qué pasaría en un bosque o río si se cortan demasiados árboles o se tira basura sin control?",
              "area",
            ],
            [
              "c006_cie3",
              "Dibuja un esquema sencillo de una cadena alimentaria (por ejemplo: planta -> herbívoro -> carnívoro o entorno natural).",
              "note",
            ],
          ],
        ],
      ],
    },
    {
      id: "sociales",
      icon: "🇻🇪",
      title: "Ciencias Sociales: Venezuela y Convivencia",
      min: 10,
      theme: "soc",
      intro:
        "Venezuela está organizada en estados y un Distrito Capital, con una historia y cultura compartida.",
      acts: [
        [
          "Nuestro país y nuestra comunidad",
          "Responde con claridad.",
          [
            [
              "c006_soc1",
              "¿Cuál es la capital de Venezuela y qué representa el mapa de nuestro país para los ciudadanos?",
              "area",
            ],
            [
              "c006_soc2",
              "Menciona una acción concreta que puedas hacer esta semana para ayudar en tu hogar o comunidad.",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "ingles",
      icon: "🌎",
      title: "English Time: Simple Sentences About Style",
      min: 15,
      theme: "eng",
      intro: "¡Practice simple sentences in English without extra words!",
      cards: [
        {
          visual: "👗🎨",
          title: "I design dresses.",
          desc: "Yo diseño vestidos.",
        },
        {
          visual: "📏✨",
          title: "The size is small.",
          desc: "La talla es pequeña.",
        },
      ],
      acts: [
        [
          "A. Meaning in Spanish",
          "Elige el significado correcto.",
          [
            [
              "c006_eng1",
              "Size",
              "select",
              ["Talla / Tamaño", "Color", "Puerta", "Lluvia"],
            ],
            [
              "c006_eng2",
              "Pattern",
              "select",
              ["Patrón / Molde", "Zapato", "Libro", "Mesa"],
            ],
            [
              "c006_eng3",
              "Small",
              "select",
              ["Pequeño/a", "Grande", "Rápido", "Azul"],
            ],
          ],
        ],
        [
          "B. Write short sentences",
          "Completa y traduce.",
          [
            [
              "c006_eng4",
              "Complete: 'Every day I practice...' (escribe solo 1 o 2 palabras, ej: drawing o English)",
              "text",
            ],
            [
              "c006_eng5",
              "Translate to Spanish: 'My sketch is ready.'",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "tecnologia",
      icon: "💻",
      title: "Tecnología: Cálculos en Tablas",
      min: 10,
      theme: "tec",
      intro:
        "En hojas de cálculo o tablas de datos, multiplicar la cantidad por el precio unitario permite obtener el total automáticamente sin equivocarse.",
      acts: [
        [
          "Datos que ayudan a decidir",
          "Responde con lógica práctica.",
          [
            [
              "c006_tec1",
              "En una tabla de compras para tu taller, si tienes una columna 'Cantidad' y otra 'Precio unitario', ¿qué nombre le pondrías a la columna del resultado?",
              "text",
            ],
            [
              "c006_tec2",
              "¿Por qué es importante revisar los datos de una tabla antes de usarlos para tomar una decisión?",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "reflexion",
      icon: "⭐",
      title: "Mi reflexión final",
      min: 10,
      theme: "ref",
      intro: "Cierra tu jornada reconociendo tus avances sin apuros.",
      acts: [
        [
          "Balance de la clase",
          "Completa tus respuestas.",
          [
            ["c006_ref1", "Hoy comprendí con mayor claridad...", "text"],
            ["c006_ref2", "La actividad que más me gustó hoy fue...", "text"],
            [
              "c006_ref3",
              "En la próxima clase quiero practicar más...",
              "text",
            ],
          ],
        ],
      ],
    },
  ],
};

export default c006;
