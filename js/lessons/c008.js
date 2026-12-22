// js/lessons/c008.js
// ID: 5P-2027-C008 (40 preguntas evaluables + ilustraciones en todas las áreas + dibujo)
const c008 = {
  id: "C008",
  date: "2026-12-22",
  title: "Atelier Pro: Mezclas, Conversiones y Precisión en Inglés",
  subtitle:
    "Consolidamos metros y centímetros, porcentajes básicos, mezclas y soluciones, ortografía en párrafos e inglés.",
  sections: [
    {
      id: "lectura",
      icon: "📖",
      title: "Lectura y comprensión atenta",
      min: 20,
      theme: "lec",
      illustration: {
        tag: "ESCENA · BITÁCORA DE DISEÑO",
        art: "📓 ✂️ 🎨 📌",
        caption:
          "Resumir con precisión y elegir un título claro demuestra dominio lector.",
      },
      cards: [
        {
          visual: "📏↔️",
          title: "1 m = 100 cm",
          desc: "Conversiones directas",
        },
        { visual: "🧪🎨", title: "Mezclas", desc: "Uniformes y visibles" },
        {
          visual: "🇬🇧✍️",
          title: "En inglés",
          desc: "Responder en el idioma pedido",
        },
      ],
      story: [
        "La prueba de color en el taller de Nicolle",
        "Antes de teñir un lote de pañuelos para su colección, Nicolle preparó una prueba pequeña en un vaso con agua y unas gotas de tinta para comprobar el tono exacto. Anotó la medida en centímetros de cada retazo y escribió un resumen breve de seis líneas en su cuaderno, cuidando de no alargarse de más para que el mensaje fuera directo.",
        "✂️ 🧪 👗 ✨",
      ],
      acts: [
        [
          "Comprensión y síntesis",
          "Responde con oraciones completas y revisa mayúsculas, tildes y puntos.",
          [
            [
              "c008_lec1",
              "1. ¿Qué prueba hizo Nicolle antes de teñir el lote de pañuelos?",
              "text",
            ],
            [
              "c008_lec2",
              "2. ¿Qué registró sobre cada retazo antes de trabajar?",
              "text",
            ],
            [
              "c008_lec3",
              "3. ¿Por qué decidió escribir un resumen breve en lugar de un texto muy largo?",
              "area",
            ],
            [
              "c008_lec4",
              "4. ¿Qué significa 'uniforme' en el contexto de una prueba de color?",
              "text",
            ],
            [
              "c008_lec5",
              "5. Propón un título claro para este relato y justifícalo en una oración.",
              "text",
            ],
          ],
          "Verifica que la primera palabra lleve mayúscula y que el texto termine con punto.",
        ],
      ],
    },
    {
      id: "matematica",
      icon: "📐",
      title: "Matemática: Metros y Centímetros, Fracciones y Descuentos",
      min: 40,
      theme: "mat",
      illustration: {
        tag: "ESCENA · REGLA Y PORCENTAJES",
        art: "📐 🔢 🏷️ 🧮",
        caption:
          "Pasar de metros a centímetros y entender 50% o 25% ayuda en compras reales.",
      },
      cards: [
        {
          visual: "100 cm",
          title: "1 metro",
          desc: "Multiplica por 100 para pasar a cm",
        },
        { visual: "50%", title: "La mitad", desc: "Equivale a 1/2 o 0,5" },
        { visual: "25%", title: "Un cuarto", desc: "Equivale a 1/4 o 0,25" },
      ],
      acts: [
        [
          "A. Conversiones y fracciones",
          "Muestra cada cálculo con su unidad.",
          [
            ["c008_mat1", "1. Convierte 2 m a centímetros.", "text"],
            ["c008_mat2", "2. Convierte 1,5 m a centímetros.", "text"],
            [
              "c008_mat3",
              "3. Suma 3/8 + 2/8 y explica por qué el denominador no cambia.",
              "area",
            ],
            ["c008_mat4", "4. Resta 7/10 - 3/10.", "text"],
            [
              "c008_mat5",
              "5. Si una cinta mide 250 cm, ¿cuántos metros son?",
              "text",
            ],
          ],
          "Recuerda: 1 metro = 100 centímetros.",
        ],
        [
          "B. Porcentajes básicos y presupuestos",
          "Resuelve con calma y orden.",
          [
            [
              "c008_mat6",
              "6. Un vestido cuesta $20,00 y tiene 50% de descuento. ¿Cuánto ahorras y cuánto pagas?",
              "area",
            ],
            [
              "c008_mat7",
              "7. Una tela cuesta $12,00 y tiene 25% de descuento. ¿Cuánto es el descuento?",
              "text",
            ],
            [
              "c008_mat8",
              "8. Si compras 3 metros de cinta a $1,20 cada metro, ¿cuánto pagas?",
              "text",
            ],
            [
              "c008_mat9",
              "9. Ordena de menor a mayor: 0,40 - 1,20 - 0,15 - 0,85.",
              "text",
            ],
            [
              "c008_mat10",
              "10. Si tienes $18,00 y gastas $6,50 y $4,50, ¿cuánto te queda?",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "lenguaje",
      icon: "✍️",
      title: "Lenguaje: Párrafos Medidos, Conectores y Ortografía",
      min: 25,
      theme: "len",
      illustration: {
        tag: "ESCENA · EDICIÓN DE ESTILO",
        art: "✒️ 📏 🔤 📄",
        caption:
          "Buen ritmo significa oraciones cortas, conectores precisos y extensión controlada.",
      },
      cards: [
        {
          visual: "; sin embargo,",
          title: "Pausa correcta",
          desc: "Minúscula tras el punto y coma",
        },
        {
          visual: "5–6 líneas",
          title: "Síntesis",
          desc: "Sin encadenar frases de más",
        },
      ],
      acts: [
        [
          "A. Corrección fina",
          "Corrige mayúsculas, tildes y puntuación.",
          [
            [
              "c008_len1",
              "1. Corrige: 'el lunes armo su cuaderno en caracas y luego reviso las medidas'",
              "area",
            ],
            [
              "c008_len2",
              "2. Corrige: 'queriamos salir temprano; Sin embargo, llovio en el centro'",
              "area",
            ],
            [
              "c008_len3",
              "3. Corrige: 'tijeras, agujas, alfileres y cintas estan listas'",
              "area",
            ],
          ],
        ],
        [
          "B. Vocabulario y estructura",
          "Escribe oraciones limpias.",
          [
            [
              "c008_len4",
              "4. Escribe una oración con 'muestra' y otra con 'ahorro'.",
              "area",
            ],
            [
              "c008_len5",
              "5. ¿Por qué conviene evitar repetir 'y' varias veces seguidas al redactar?",
              "text",
            ],
          ],
        ],
        [
          "C. Redacción controlada (máximo 6 oraciones)",
          "Escribe un párrafo breve y bien cerrado sobre tu meta de estudio para el nuevo año.",
          [
            [
              "c008_len6",
              "6. Título formal o creativo (sin pedir favores):",
              "text",
            ],
            ["c008_len7", "7. Párrafo de 5 a 6 oraciones:", "tall"],
          ],
        ],
      ],
    },
    {
      id: "ciencias",
      icon: "🌿",
      title: "Ciencias Naturales: Mezclas en la Naturaleza y el Taller",
      min: 20,
      theme: "cie",
      illustration: {
        tag: "ESCENA · MEZCLAS",
        art: "🫙 💧 🧂 🪨",
        caption:
          "Distinguir lo que se disuelve de lo que permanece separado es clave en ciencias.",
      },
      cards: [
        {
          visual: "🥛➕🍬",
          title: "Homogénea",
          desc: "No se distinguen partes",
        },
        {
          visual: "🪨➕💧",
          title: "Heterogénea",
          desc: "Se ven sus componentes",
        },
      ],
      acts: [
        [
          "Mezclas y separación",
          "Responde con ejemplos claros.",
          [
            [
              "c008_cie1",
              "1. ¿Qué es una mezcla en ciencias naturales?",
              "text",
            ],
            [
              "c008_cie2",
              "2. Da un ejemplo de mezcla homogénea y uno de mezcla heterogénea.",
              "text",
            ],
            [
              "c008_cie3",
              "3. Si mezclas arena y agua, ¿qué ocurre con el paso del tiempo?",
              "area",
            ],
            [
              "c008_cie4",
              "4. ¿Por qué es útil usar un colador o filtro en algunas mezclas?",
              "text",
            ],
            [
              "c008_cie5",
              "5. Menciona una precaución ambiental al desechar restos de pintura.",
              "text",
            ],
            [
              "c008_cie6",
              "6. Dibuja dos vasos: uno con una mezcla homogénea y otro con una mezcla heterogénea, rotulados.",
              "note",
            ],
          ],
        ],
      ],
    },
    {
      id: "sociales",
      icon: "🇻🇪",
      title: "Ciencias Sociales: Relieve, Regiones y Deberes",
      min: 15,
      theme: "soc",
      illustration: {
        tag: "ESCENA · VENEZUELA",
        art: "⛰️ 🌾 🏖️ 🤝",
        caption:
          "Cada región aporta recursos y exige corresponsabilidad ciudadana.",
      },
      acts: [
        [
          "Geografía y convivencia",
          "Responde con precisión.",
          [
            [
              "c008_soc1",
              "1. Menciona una actividad económica típica de los Llanos venezolanos.",
              "text",
            ],
            [
              "c008_soc2",
              "2. ¿Qué diferencia hay entre un derecho y un deber?",
              "area",
            ],
            [
              "c008_soc3",
              "3. ¿Cómo puedes contribuir a mantener limpia tu cuadra o comunidad?",
              "text",
            ],
            [
              "c008_soc4",
              "4. Escribe un compromiso diario de respeto en familia.",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "ingles",
      icon: "🌎",
      title: "English Time: Answering in English",
      min: 15,
      theme: "eng",
      illustration: {
        tag: "ESCENA · ENGLISH STUDIO",
        art: "🗣️ 👗 🧥 👟",
        caption: "Cuando la consigna está en inglés, respondemos en inglés.",
      },
      cards: [
        { visual: "🧥", title: "Jacket", desc: "Chaqueta" },
        { visual: "👟", title: "Shoes", desc: "Zapatos" },
      ],
      acts: [
        [
          "A. Vocabulary",
          "Elige el significado correcto.",
          [
            [
              "c008_eng1",
              "1. Jacket",
              "select",
              ["Chaqueta", "Mesa", "Libro", "Puerta"],
            ],
            [
              "c008_eng2",
              "2. Shirt",
              "select",
              ["Camisa", "Agua", "Silla", "Flor"],
            ],
            [
              "c008_eng3",
              "3. Green",
              "select",
              ["Verde", "Rojo", "Negro", "Azul"],
            ],
            [
              "c008_eng4",
              "4. Big",
              "select",
              ["Grande", "Corto", "Frío", "Seco"],
            ],
          ],
        ],
        [
          "B. Output in English",
          "Responde en inglés.",
          [
            [
              "c008_eng5",
              "5. Complete in English: 'I have a...' (ej: nice dress)",
              "text",
            ],
            [
              "c008_eng6",
              "6. Translate to Spanish: 'The blue jacket is new.'",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "tecnologia",
      icon: "💻",
      title: "Tecnología: Tablas con Descuentos y Totales",
      min: 10,
      theme: "tec",
      illustration: {
        tag: "ESCENA · HOJA DE CÁLCULO",
        art: "📊 🧾 💾 🔒",
        caption:
          "Separar subtotal, descuento y total evita cobros equivocados.",
      },
      acts: [
        [
          "Control de datos",
          "Responde con criterio.",
          [
            [
              "c008_tec1",
              "1. En una tabla de compras, ¿qué tres columnas pondrías para registrar un descuento?",
              "text",
            ],
            [
              "c008_tec2",
              "2. Si un subtotal es $10,00 y el descuento es $2,00, ¿cuál es el total?",
              "text",
            ],
            [
              "c008_tec3",
              "3. ¿Por qué conviene guardar copias de respaldo con fecha en el nombre?",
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
      illustration: {
        tag: "ESCENA · CIERRE",
        art: "🌟 📘 🎯 ✅",
        caption: "Revisar lo aprendido cierra el ciclo con claridad.",
      },
      acts: [
        [
          "Cierre de jornada",
          "Completa tus reflexiones.",
          [
            ["c008_ref1", "1. Hoy comprendí mejor...", "text"],
            ["c008_ref2", "2. Lo que más me gustó de C008 fue...", "text"],
            ["c008_ref3", "3. Mi siguiente paso de práctica es...", "text"],
          ],
        ],
      ],
    },
  ],
};

export default c008;
