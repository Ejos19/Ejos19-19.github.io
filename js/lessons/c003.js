// js/lessons/c003.js
const c003 = {
  id: "C003",
  date: "2026-12-14",
  title: "Atelier Digital: Fracciones de Tela e Ideas con Estilo",
  subtitle: "Reforzamos fracciones del total, redacción clara, medidas de diseño e inglés de moda.",
  sections: [
    {
      id: "lectura",
      icon: "📖",
      title: "Lectura y comprensión",
      min: 15,
      theme: "lec",
      intro: "Lee con calma la historia del taller de diseño y responde con tus propias palabras.",
      story: [
        "El primer boceto digital de Nicolle",
        "Nicolle abrió su tableta para diseñar su primera colección de verano. Dibujó una falda plisada dividida en 8 tablas iguales y pintó de color coral 3 de esas tablas. Al revisar su boceto, notó que aún quedaban 5 partes sin colorear y que debía anotar bien las medidas de la cintura y el largo antes de cortar la tela. Comprendió que planificar con orden evita errores y hace que cada prenda quede impecable."
      ],
      acts: [
        [
          "Detective de lectura",
          "Responde usando oraciones completas (recuerda empezar con mayúscula y terminar con punto).",
          [
            ["c003_lec1", "¿Qué decidió diseñar Nicolle al abrir su tableta?", "text"],
            ["c003_lec2", "¿Cuántas tablas tenía la falda en total y cuántas quedaron sin colorear?", "text"],
            ["c003_lec3", "¿Por qué es importante anotar las medidas antes de cortar la tela?", "area"],
            ["c003_lec4", "Escribe otro título creativo para esta historia.", "text"]
          ]
        ]
      ]
    },
    {
      id: "matematica",
      icon: "📐",
      title: "Matemática: Fracciones y Medidas del Taller",
      min: 30,
      theme: "mat",
      intro: "Si un patrón tiene 8 partes iguales y usas 3 partes (3/8), restas 8 - 3 = 5 partes sin usar, es decir, quedan 5/8. El denominador (8) nunca cambia porque es el total de partes iguales.",
      acts: [
        [
          "A. Fracciones de tela y patrones",
          "Calcula tanto la fracción que se usa como la fracción que queda.",
          [
            ["c003_mat1", "Una cinta se divide en 8 partes iguales. Si cortas 3 partes para un lazo, ¿qué fracción cortaste?", "text"],
            ["c003_mat2", "De esa misma cinta de 8 partes, ¿qué fracción quedó sin cortar?", "text"],
            ["c003_mat3", "Un muestrario tiene 10 retazos de tela iguales. Si usas 4 para un vestido, ¿qué fracción queda disponible?", "text"]
          ]
        ],
        [
          "B. Comparo medidas y fracciones",
          "Elige el signo correcto: > (mayor que), < (menor que) o = (igual a).",
          [
            ["c003_mat4", "Compara: 3/8 ___ 5/8", "select", ["<", ">", "="]],
            ["c003_mat5", "Compara: 6/10 ___ 4/10", "select", ["<", ">", "="]],
            ["c003_mat6", "Compara: 2/4 ___ 1/2", "select", ["<", ">", "="]]
          ]
        ],
        [
          "C. Medidas en el taller de costura",
          "Muestra tu operación paso a paso.",
          [
            ["c003_mat7", "Una manga mide 42 cm y le agregas 18 cm de vuelo. ¿Cuántos centímetros mide en total?", "area"],
            ["c003_mat8", "De un rollo de 150 cm de cinta dorada usas 65 cm. ¿Cuántos centímetros quedan?", "area"]
          ]
        ]
      ]
    },
    {
      id: "lenguaje",
      icon: "✍️",
      title: "Lenguaje: Redacción y Ortografía",
      min: 25,
      theme: "len",
      intro: "Toda oración empieza con mayúscula y termina con punto. Usa conectores como 'porque', 'además' y 'luego' para unir tus ideas.",
      acts: [
        [
          "A. Corrijo como editora",
          "Reescribe las oraciones corrigiendo mayúsculas, tildes y signos de puntuación.",
          [
            ["c003_len1", "Corrige: 'mi mama y yo compramos tela porque quiero coser un vestido'", "area"],
            ["c003_len2", "Corrige: 'ayer dibuje un boceto digital en mi cuaderno'", "area"]
          ]
        ],
        [
          "B. Mi estudio de diseño",
          "Escribe un párrafo continuo de 5 oraciones sobre cómo imaginas tu taller de modas digital. No hagas listas sueltas; une las ideas con puntos y conectores.",
          [
            ["c003_len3", "Título de tu texto:", "text"],
            ["c003_len4", "Escribe tu párrafo aquí:", "tall"]
          ]
        ]
      ]
    },
    {
      id: "ciencias",
      icon: "🌿",
      title: "Ciencias Naturales y Ambiente",
      min: 15,
      theme: "cie",
      intro: "Muchas telas famosas como el algodón y el lino nacen de plantas reales de la naturaleza.",
      acts: [
        [
          "De la planta a la tela",
          "Responde pensando en el ciclo de vida de las plantas.",
          [
            ["c003_cie1", "¿Qué 4 elementos necesita una planta de algodón para crecer sana?", "text"],
            ["c003_cie2", "¿Por qué debemos cuidar el agua y evitar contaminar los ríos al fabricar ropa?", "area"],
            ["c003_cie3", "Dibuja un boceto de una prenda ecológica hecha con fibras naturales (algodón o lino) e indica sus colores.", "note"]
          ]
        ]
      ]
    },
    {
      id: "sociales",
      icon: "🇻🇪",
      title: "Ciencias Sociales y Ciudadanía",
      min: 10,
      theme: "soc",
      intro: "Nuestra cultura venezolana tiene trajes típicos llenos de historia, color y tradición.",
      acts: [
        [
          "Identidad y convivencia",
          "Conozcamos nuestras tradiciones y valores ciudadanos.",
          [
            ["c003_soc1", "¿Cómo es el traje típico tradicional que se usa para bailar joropo en Venezuela?", "area"],
            ["c003_soc2", "Menciona dos normas de respeto y buen trato al trabajar en equipo.", "area"]
          ]
        ]
      ]
    },
    {
      id: "ingles",
      icon: "🌎",
      title: "English Time: Fashion & Colors",
      min: 15,
      theme: "eng",
      intro: "¡Let's learn fashion vocabulary in English!",
      acts: [
        [
          "A. Vocabulary",
          "Selecciona el significado correcto en español.",
          [
            ["c003_eng1", "Dress", "select", ["Vestido", "Zapato", "Sombrero", "Libro"]],
            ["c003_eng2", "Skirt", "select", ["Falda", "Camisa", "Pantalón", "Bolso"]],
            ["c003_eng3", "Color", "select", ["Color", "Tela", "Tijera", "Aguja"]],
            ["c003_eng4", "Design", "select", ["Diseño", "Escuela", "Agua", "Familia"]]
          ]
        ],
        [
          "B. Complete the sentences",
          "Completa las frases en inglés.",
          [
            ["c003_eng5", "My favorite color is... (Escribe un color en inglés, ej: pink, blue, purple)", "text"],
            ["c003_eng6", "I want to be a... (fashion designer)", "text"]
          ]
        ]
      ]
    },
    {
      id: "tecnologia",
      icon: "💻",
      title: "Tecnología: Registro de Diseños",
      min: 10,
      theme: "tec",
      intro: "En el diseño digital organizamos cada prenda con datos claros para no perder información.",
      acts: [
        [
          "Mi ficha técnica digital",
          "Imagina que guardas tus diseños en una computadora.",
          [
            ["c003_tec1", "¿Qué 3 datos guardarías en la ficha de cada vestido (ejemplo: nombre, talla, color)?", "area"],
            ["c003_tec2", "¿Por qué es importante guardar copias de seguridad de nuestros trabajos digitales?", "text"]
          ]
        ]
      ]
    },
    {
      id: "reflexion",
      icon: "⭐",
      title: "Mi reflexión final",
      min: 10,
      theme: "ref",
      intro: "Evalúa tu propio esfuerzo de hoy.",
      acts: [
        [
          "Cierro mi jornada",
          "Responde con sinceridad.",
          [
            ["c003_ref1", "Hoy aprendí que si un entero tiene 8 partes y uso 3, la fracción que queda es...", "text"],
            ["c003_ref2", "La actividad que más disfruté hoy fue...", "text"],
            ["c003_ref3", "Algo que quiero mejorar en la próxima clase es...", "text"]
          ]
        ]
      ]
    }
  ]
};

export default c003;