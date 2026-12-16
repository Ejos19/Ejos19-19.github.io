// js/lessons/c006.js
// ID: 5P-2027-C006 (Versión ampliada: 43 preguntas evaluables + ilustración)
const c006 = {
  id: "C006",
  date: "2026-12-16",
  title: "Atelier Pro: Área vs. Perímetro, Cadenas de Vida y Precisión",
  subtitle:
    "Práctica intensiva sin saltar pasos: perímetro y área, punto y seguido, ecosistemas, Venezuela e inglés.",
  sections: [
    {
      id: "lectura",
      icon: "📖",
      title: "Lectura y comprensión atenta",
      min: 20,
      theme: "lec",
      intro:
        "Lee con calma este relato del taller de diseño y responde las 5 preguntas cuidando mayúsculas, tildes y punto final.",
      cards: [
        {
          visual: "🧵📐",
          title: "Orden en el corte",
          desc: "Contorno vs. superficie interior",
        },
        {
          visual: "🌱🦊",
          title: "Equilibrio natural",
          desc: "Cada ser vivo cumple un rol",
        },
        {
          visual: "✅🔍",
          title: "Revisión final",
          desc: "Leer en voz alta evita errores",
        },
      ],
      story: [
        "El rincón de los patrones en la casa de Nicolle",
        "Para preparar su nueva colección inspirada en la naturaleza, Nicolle organizó una mesa de trabajo amplia, limpia y con buena iluminación. Primero midió todo el borde de la mesa para saber cuánta cinta protectora necesitaba alrededor y calculó la superficie rectangular donde extendería sus pliegues de tela sin que se arrugaran. Después registró cada medida en su cuaderno digital y leyó en voz alta todas sus notas para asegurarse de que cada frase tuviera sentido y estuviera bien escrita.",
        "✂️ 📏 👗 ✨",
      ],
      acts: [
        [
          "Detective de lectura y análisis",
          "Responde con oraciones completas y revisa tu respuesta antes de pasar a la siguiente.",
          [
            [
              "c006_lec1",
              "1. ¿Qué características tenía la mesa de trabajo que organizó Nicolle?",
              "text",
            ],
            [
              "c006_lec2",
              "2. ¿Para qué midió Nicolle el borde de la mesa y para qué calculó su superficie interior?",
              "area",
            ],
            [
              "c006_lec3",
              "3. ¿Qué hizo Nicolle después de anotar cada medida en su cuaderno digital?",
              "text",
            ],
            [
              "c006_lec4",
              "4. En la lectura, ¿qué significa la palabra 'superficie' (el borde exterior o el espacio plano interior)? Explica.",
              "text",
            ],
            [
              "c006_lec5",
              "5. Propón un título alternativo para esta historia y explica por qué encaja con el texto.",
              "text",
            ],
          ],
          "Lee tu respuesta en voz alta igual que Nicolle para comprobar que no falte ninguna letra ni punto.",
        ],
      ],
    },
    {
      id: "matematica",
      icon: "📐",
      title: "Matemática: Perímetro, Área y Multiplicación Decimal",
      min: 40,
      theme: "mat",
      intro:
        "El PERÍMETRO es la suma de todos los lados exteriores (se mide en m o cm). El ÁREA de un rectángulo es el espacio interior y se calcula multiplicando largo × ancho (se mide en m² o cm²).",
      cards: [
        {
          visual: "📏⬜",
          title: "Perímetro",
          desc: "Suma de todos los lados (m o cm)",
        },
        {
          visual: "✖️🟦",
          title: "Área (Rectángulo)",
          desc: "Largo × Ancho (m² o cm²)",
        },
        {
          visual: "💲🔢",
          title: "Decimal × Entero",
          desc: "Multiplica y ubica la coma",
        },
      ],
      acts: [
        [
          "A. Perímetro y área en el taller",
          "Muestra cada operación paso a paso y anota la unidad de medida correcta.",
          [
            [
              "c006_mat1",
              "1. Una mesa de corte rectangular mide 2 m de largo y 1 m de ancho. ¿Cuánto mide su perímetro?",
              "area",
            ],
            [
              "c006_mat2",
              "2. Con las mismas medidas (2 m de largo y 1 m de ancho), ¿cuánto mide su área en m²?",
              "area",
            ],
            [
              "c006_mat3",
              "3. Un pañuelo cuadrado mide 0,5 m de cada lado. ¿Cuál es su perímetro total?",
              "text",
            ],
            [
              "c006_mat4",
              "4. Un boceto rectangular en tu cuaderno mide 10 cm de largo y 6 cm de ancho. Calcula su perímetro y su área.",
              "area",
            ],
            [
              "c006_mat5",
              "5. Si quieres poner encaje alrededor de un mantel, ¿qué debes calcular: su perímetro o su área? ¿Por qué?",
              "text",
            ],
          ],
          "Recuerda: alrededor (borde) = perímetro; cubrir por dentro = área.",
        ],
        [
          "B. Multiplicación decimal y presupuestos de costura",
          "Resuelve con calma alineando bien los decimales.",
          [
            [
              "c006_mat6",
              "6. Cada metro de encaje blanco cuesta $2,50. Si compras 3 metros, ¿cuánto pagas en total?",
              "area",
            ],
            [
              "c006_mat7",
              "7. Un carrete de hilo dorado cuesta $1,25. Si compras 4 carretes iguales, ¿cuánto gastas?",
              "area",
            ],
            [
              "c006_mat8",
              "8. Un botón decorativo cuesta $0,50. ¿Cuánto cuestan 6 botones iguales?",
              "text",
            ],
            [
              "c006_mat9",
              "9. Tenías $20,00 para materiales. Gastas $7,50 en tela y $5,00 en hilos. ¿Cuánto dinero te queda?",
              "area",
            ],
            [
              "c006_mat10",
              "10. Ordena de menor a mayor estas medidas: 1,50 m  -  0,50 m  -  2,05 m  -  1,05 m.",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "lenguaje",
      icon: "✍️",
      title: "Lenguaje: Punto y Seguido, Tildes y Redacción",
      min: 25,
      theme: "len",
      intro:
        "Cuando terminas una idea completa dentro de un párrafo, coloca un PUNTO Y SEGUIDO y empieza la nueva oración con MAYÚSCULA. Además, recuerda colocar tilde en palabras como 'árbol', 'dibujó', 'después' y 'algodón'.",
      cards: [
        {
          visual: "🔵✍️",
          title: "Punto y seguido",
          desc: "Separa ideas dentro del mismo párrafo",
        },
        {
          visual: "🔤📖",
          title: "Tildes claras",
          desc: "Agudas, graves y esdrújulas",
        },
      ],
      acts: [
        [
          "A. Corrección de ortografía y punto y seguido",
          "Reescribe cada ejercicio corrigiendo mayúsculas, tildes y puntos.",
          [
            [
              "c006_len1",
              "1. Corrige: 'el arbol de algodon crece con luz y agua los animales cuidan el bosque'",
              "area",
            ],
            [
              "c006_len2",
              "2. Corrige: 'nicolle dibujo su boceto digital despues reviso las medidas y guardo el archivo'",
              "area",
            ],
            [
              "c006_len3",
              "3. Corrige: 'ayer compre lapices colores reglas y telas para mi nuevo diseno'",
              "area",
            ],
          ],
        ],
        [
          "B. Clasificación y construcción de oraciones",
          "Practica el uso preciso de palabras y conectores.",
          [
            [
              "c006_len4",
              "4. Escribe una oración usando el conector 'sin embargo' (recuerda poner coma después de 'sin embargo,').",
              "text",
            ],
            [
              "c006_len5",
              "5. Escribe una oración usando la palabra 'superficie' y otra usando 'perímetro'.",
              "area",
            ],
          ],
        ],
        [
          "C. Redacción con punto y seguido",
          "Escribe un párrafo continuo de 6 oraciones bien separadas por punto y seguido sobre cómo organizas tus materiales y tu espacio de estudio.",
          [
            ["c006_len6", "6. Título de tu texto:", "text"],
            ["c006_len7", "7. Escribe tu párrafo de 6 oraciones aquí:", "tall"],
          ],
        ],
      ],
    },
    {
      id: "ciencias",
      icon: "🌿",
      title: "Ciencias Naturales: Cadenas de Vida y Equilibrio",
      min: 20,
      theme: "cie",
      intro:
        "En todo ecosistema los seres vivos se relacionan: las plantas (productores) fabrican su alimento con luz solar; los animales (consumidores) se alimentan de plantas o de otros animales; y los descomponedores reciclan los restos en el suelo.",
      cards: [
        {
          visual: "☀️🌿",
          title: "Productores",
          desc: "Plantas que crean su alimento",
        },
        {
          visual: "🦌🦊",
          title: "Consumidores",
          desc: "Herbívoros y carnívoros",
        },
        {
          visual: "🍄🍂",
          title: "Descomponedores",
          desc: "Hongos y bacterias del suelo",
        },
      ],
      acts: [
        [
          "Ecosistemas y cadenas alimentarias",
          "Responde conectando cada eslabón de la naturaleza.",
          [
            [
              "c006_cie1",
              "1. ¿Por qué las plantas reciben el nombre de 'productores' dentro de un ecosistema?",
              "area",
            ],
            [
              "c006_cie2",
              "2. ¿Qué diferencia hay entre un animal herbívoro y un animal carnívoro? Da un ejemplo de cada uno.",
              "area",
            ],
            [
              "c006_cie3",
              "3. ¿Qué función cumplen los descomponedores (como hongos y microorganismos) en el suelo del bosque?",
              "area",
            ],
            [
              "c006_cie4",
              "4. En tu dibujo del ecosistema del bosque (C005), menciona un productor y dos consumidores.",
              "text",
            ],
            [
              "c006_cie5",
              "5. ¿Qué ocurriría con los animales herbívoros si desaparecieran las plantas de un lugar?",
              "area",
            ],
            [
              "c006_cie6",
              "6. Dibuja una cadena alimentaria de 3 o 4 pasos con flechas (ejemplo: Planta -> Conejo -> Zorro).",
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
      min: 15,
      theme: "soc",
      intro:
        "Venezuela está organizada en 23 estados, un Distrito Capital (Caracas) y las Dependencias Federales. Conocer nuestro territorio nos ayuda a valorarlo y cuidarlo.",
      acts: [
        [
          "Nuestro territorio y ciudadanía",
          "Responde con claridad y buena ortografía.",
          [
            [
              "c006_soc1",
              "1. ¿Cuál es la capital de Venezuela y en qué entidad federal vives tú?",
              "text",
            ],
            [
              "c006_soc2",
              "2. Nombra 3 estados de Venezuela que conozcas o que te gustaría visitar.",
              "text",
            ],
            [
              "c006_soc3",
              "3. ¿Por qué es importante respetar las normas de convivencia tanto en la escuela como en el hogar?",
              "area",
            ],
            [
              "c006_soc4",
              "4. Escribe una acción concreta que realizarás esta semana para colaborar con el orden en tu casa.",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "ingles",
      icon: "🌎",
      title: "English Time: Fashion Studio Sentences",
      min: 15,
      theme: "eng",
      intro: "¡Practice fashion vocabulary and short sentences in English!",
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
          "A. Vocabulary Match",
          "Selecciona el significado correcto en español.",
          [
            [
              "c006_eng1",
              "1. Size",
              "select",
              ["Talla / Tamaño", "Color", "Puerta", "Lluvia"],
            ],
            [
              "c006_eng2",
              "2. Pattern",
              "select",
              ["Patrón / Molde", "Zapato", "Libro", "Mesa"],
            ],
            [
              "c006_eng3",
              "3. Small",
              "select",
              ["Pequeño/a", "Grande", "Rápido", "Azul"],
            ],
            [
              "c006_eng4",
              "4. Measure",
              "select",
              ["Medir / Medida", "Comer", "Dormir", "Cantar"],
            ],
          ],
        ],
        [
          "B. Complete and Translate",
          "Escribe oraciones cortas y limpias.",
          [
            [
              "c006_eng5",
              "5. Complete: 'Every day I practice...' (escribe solo 1 o 2 palabras, ej: drawing o English)",
              "text",
            ],
            [
              "c006_eng6",
              "6. Translate to Spanish: 'My sketch is ready and clean.'",
              "text",
            ],
          ],
        ],
      ],
    },
    {
      id: "tecnologia",
      icon: "💻",
      title: "Tecnología: Fórmulas Lógicas en Tablas",
      min: 10,
      theme: "tec",
      intro:
        "En una tabla o hoja de cálculo, multiplicar Cantidad × Precio unitario nos da el Total de cada fila sin errores.",
      acts: [
        [
          "Pensamiento lógico y tablas de datos",
          "Resuelve como una analista y diseñadora organizada.",
          [
            [
              "c006_tec1",
              "1. Si en una fila de tu tabla tienes Cantidad = 4 y Precio unitario = $1,50, ¿qué valor debe aparecer en la columna Total?",
              "text",
            ],
            [
              "c006_tec2",
              "2. ¿Qué pasa si escribes un número con letras (por ejemplo, 'cuatro') en una columna donde la computadora debe sumar?",
              "text",
            ],
            [
              "c006_tec3",
              "3. Menciona dos hábitos buenos para mantener ordenados tus archivos y carpetas en la tableta o computadora.",
              "area",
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
      intro: "Cierra tu jornada evaluando tu esfuerzo con honestidad.",
      acts: [
        [
          "Balance de la clase",
          "Completa tus reflexiones.",
          [
            [
              "c006_ref1",
              "1. Hoy comprendí con mayor claridad la diferencia entre...",
              "text",
            ],
            [
              "c006_ref2",
              "2. La sección que más disfruté en este módulo fue...",
              "text",
            ],
            [
              "c006_ref3",
              "3. En la próxima clase quiero esforzarme especialmente en...",
              "text",
            ],
          ],
        ],
      ],
    },
  ],
};

export default c006;
