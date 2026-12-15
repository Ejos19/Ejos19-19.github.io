// js/lessons/c005.js
const c005 = {
  id: "C005",
  date: "2026-12-15",
  title: "Atelier Pro: Presupuestos, Perímetros, Biodiversidad y Estilo",
  subtitle:
    "Avanzamos con más contenido: decimales y perímetros, tildes y redacción, biodiversidad, Venezuela e inglés.",
  sections: [
    {
      id: "lectura",
      icon: "📖",
      title: "Lectura y comprensión crítica",
      min: 15,
      theme: "lec",
      intro:
        "Lee con calma este relato y responde con argumentos claros, mayúsculas iniciales y punto final.",
      cards: [
        {
          visual: "📐🧵",
          title: "Precisión",
          desc: "Medir bien ahorra material",
        },
        { visual: "🌿🦋", title: "Biodiversidad", desc: "Respeto por la vida" },
        {
          visual: "💻📊",
          title: "Organización",
          desc: "Datos claros para decidir",
        },
      ],
      story: [
        "El encargo especial del taller de Nicolle",
        "Nicolle recibió el encargo de diseñar un conjunto moderno para una exposición escolar sobre la naturaleza de Venezuela. Primero midió el contorno del patrón para calcular cuánta cinta necesitaba en el borde y comparó los precios de dos telas para elegir la más conveniente sin salirse del presupuesto. Al finalizar su boceto, anotó cada paso en su bitácora para poder explicarlo con seguridad ante todos.",
        "✂️ 📐 👗 ✨",
      ],
      acts: [
        [
          "Análisis de lectura",
          "Responde con oraciones completas y explica el 'por qué' de tus ideas.",
          [
            [
              "c005_lec1",
              "¿Qué encargo recibió Nicolle y cuál fue el propósito del diseño?",
              "area",
            ],
            [
              "c005_lec2",
              "¿Qué pasos siguió antes de presentar su trabajo y por qué ayudaron a que saliera bien?",
              "area",
            ],
            [
              "c005_lec3",
              "Crea un título creativo para esta historia y justifica por qué lo elegiste.",
              "text",
            ],
          ],
          "Fíjate en cómo conecta las medidas, el presupuesto y la explicación final.",
        ],
      ],
    },
    {
      id: "matematica",
      icon: "📐",
      title: "Matemática: Decimales, Fracciones y Perímetro",
      min: 35,
      theme: "mat",
      intro:
        "En 5.º y 6.º grado conectamos fracciones, decimales y medidas geométricas (como el perímetro: suma de todos los lados de una figura).",
      cards: [
        {
          visual: "¼ = 0,25",
          title: "Cuarta parte",
          desc: "1/4 equivale a 0,25",
        },
        {
          visual: "¾ = 0,75",
          title: "Tres cuartos",
          desc: "3/4 equivale a 0,75",
        },
        { visual: "⬜➕", title: "Perímetro", desc: "Suma de todos los lados" },
      ],
      acts: [
        [
          "A. Fracciones, decimales y equivalencias",
          "Relaciona fracciones comunes con su expresión decimal y ordena cantidades.",
          [
            [
              "c005_mat1",
              "¿Qué número decimal representa 1/4 y qué decimal representa 3/4?",
              "text",
            ],
            [
              "c005_mat2",
              "Escribe dos fracciones equivalentes a 1/3 (por ejemplo, ___/6 y ___/9).",
              "text",
            ],
            [
              "c005_mat3",
              "Ordena de mayor a menor: 0,50 m  -  1,25 m  -  0,25 m  -  1,05 m.",
              "text",
            ],
          ],
          "Recuerda que 1,25 es mayor que 1,05 porque 25 centésimos superan a 5 centésimos.",
        ],
        [
          "B. Perímetro y presupuesto del taller",
          "Muestra cada operación con claridad y anota la unidad correspondiente.",
          [
            [
              "c005_mat4",
              "Un mantel rectangular mide 1,5 m de largo y 0,8 m de ancho. ¿Cuál es su perímetro (la suma de sus 4 lados)?",
              "area",
            ],
            [
              "c005_mat5",
              "Si compras 2 metros de tela a $3,50 cada metro, ¿cuánto pagas en total? Si pagas con un billete de $10, ¿cuánto te devuelven?",
              "area",
            ],
          ],
          "En un rectángulo hay dos lados largos y dos lados cortos: Perímetro = largo + largo + ancho + ancho.",
        ],
      ],
    },
    {
      id: "lenguaje",
      icon: "✍️",
      title: "Lenguaje: Tildes, Ortografía y Redacción",
      min: 25,
      theme: "len",
      intro:
        "Escribir bien también es cuidar las tildes (como 'diseñó', 'mágico', 'lápiz', 'tú') y evitar comas innecesarias antes de la conjunción 'y' al cerrar una lista simple.",
      cards: [
        {
          visual: "🔤✨",
          title: "Tildes y acentos",
          desc: "Dan sentido exacto a las palabras",
        },
        { visual: "📝🔗", title: "Cohesión", desc: "Ideas unidas con orden" },
      ],
      acts: [
        [
          "A. Revisión ortográfica de precisión",
          "Reescribe corrigiendo tildes, mayúsculas y puntuación.",
          [
            [
              "c005_len1",
              "Corrige: 'el sabado nicole presento su catalogo magico con mucho entusiasmo'",
              "area",
            ],
            [
              "c005_len2",
              "Corrige: 'compre tela azul, hilo blanco, botones y cintas para el desfile'",
              "area",
            ],
          ],
        ],
        [
          "B. Redacción argumentativa corta",
          "Escribe un párrafo de 6 oraciones explicando por qué combinar arte, tecnología y estudio ayuda a cumplir metas grandes.",
          [
            ["c005_len3", "Título de tu texto:", "text"],
            ["c005_len4", "Escribe tu párrafo de 6 oraciones aquí:", "tall"],
          ],
        ],
      ],
    },
    {
      id: "ciencias",
      icon: "🌿",
      title: "Ciencias Naturales y Biodiversidad",
      min: 15,
      theme: "cie",
      intro:
        "La biodiversidad es la variedad de seres vivos y ecosistemas que hacen posible la vida en la Tierra.",
      cards: [
        {
          visual: "🦜🌳",
          title: "Diversidad viva",
          desc: "Especies y hábitats conectados",
        },
        { visual: "♻️💧", title: "Sostenibilidad", desc: "Cuidar sin agotar" },
      ],
      acts: [
        [
          "Ecosistemas y cuidado de la vida",
          "Responde conectando seres vivos y entorno.",
          [
            [
              "c005_cie1",
              "¿Qué significa la palabra 'biodiversidad' y por qué es importante protegerla?",
              "area",
            ],
            [
              "c005_cie2",
              "¿Qué diferencia hay entre un ser vivo y un componente inerte (no vivo) de un ecosistema? Da dos ejemplos de cada uno.",
              "area",
            ],
            [
              "c005_cie3",
              "Dibuja un ecosistema (por ejemplo, bosque, selva o costa) mostrando seres vivos y elementos no vivos.",
              "note",
            ],
          ],
        ],
      ],
    },
    {
      id: "sociales",
      icon: "🇻🇪",
      title: "Ciencias Sociales: Venezuela y Ciudadanía",
      min: 10,
      theme: "soc",
      intro:
        "Conocer nuestra organización territorial, símbolos e historia fortalece nuestra identidad como ciudadanos.",
      acts: [
        [
          "Identidad y vida en comunidad",
          "Responde con claridad.",
          [
            [
              "c005_soc1",
              "¿Cuáles son algunos símbolos patrios o naturales de Venezuela y qué representan?",
              "area",
            ],
            [
              "c005_soc2",
              "¿Cómo puedes demostrar responsabilidad y honestidad en tus deberes diarios en casa y en la escuela?",
              "area",
            ],
          ],
        ],
      ],
    },
    {
      id: "ingles",
      icon: "🌎",
      title: "English Time: Actions & Style Vocabulary",
      min: 15,
      theme: "eng",
      intro: "¡Let's practice verbs and fashion phrases in English!",
      cards: [
        { visual: "✏️🎨", title: "Draw & Design", desc: "Dibujar y diseñar" },
        { visual: "🧵👗", title: "Sew & Create", desc: "Coser y crear" },
      ],
      acts: [
        [
          "A. Verbs and words",
          "Elige el significado correcto.",
          [
            [
              "c005_eng1",
              "Draw",
              "select",
              ["Dibujar", "Correr", "Dormir", "Cantar"],
            ],
            [
              "c005_eng2",
              "Sew",
              "select",
              ["Coser", "Leer", "Saltar", "Limpiar"],
            ],
            [
              "c005_eng3",
              "Fabric",
              "select",
              ["Tela / Tejido", "Ventana", "Zapato", "Nube"],
            ],
          ],
        ],
        [
          "B. Sentences in English",
          "Completa y traduce.",
          [
            [
              "c005_eng4",
              "Complete: 'Every day I practice...' (ejemplo: drawing, English, math)",
              "text",
            ],
            [
              "c005_eng5",
              "Translate to English: 'La tela es muy bonita.'",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "tecnologia",
      icon: "💻",
      title: "Tecnología: Tablas y Pensamiento Lógico",
      min: 10,
      theme: "tec",
      intro:
        "Ordenar información en filas y columnas permite comparar datos rápido y tomar mejores decisiones.",
      acts: [
        [
          "Organizo datos como analista y diseñadora",
          "Responde con sentido práctico.",
          [
            [
              "c005_tec1",
              "Si haces una tabla para controlar los gastos de un proyecto, ¿qué columnas pondrías (ejemplo: Concepto, Cantidad, Costo, Estado)?",
              "area",
            ],
            [
              "c005_tec2",
              "¿Por qué es útil verificar dos veces un cálculo o un dato antes de guardarlo o enviarlo?",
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
      intro: "Evalúa tu progreso de hoy y mira hacia tu siguiente meta.",
      acts: [
        [
          "Cierre de jornada",
          "Completa tus reflexiones.",
          [
            ["c005_ref1", "Hoy logré resolver o entender mejor...", "text"],
            [
              "c005_ref2",
              "La parte que más disfruté en esta clase fue...",
              "text",
            ],
            ["c005_ref3", "Mi meta para el próximo módulo es...", "text"],
          ],
        ],
      ],
    },
  ],
};

export default c005;
