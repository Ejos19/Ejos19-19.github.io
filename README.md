# Plataforma 5P-2027 v2

Incluye C001 y C002, guardado LocalStorage por clase, exportación PDF mediante imprimir/Guardar como PDF y respaldo JSON integral.

## Ejecutar
Descomprime el ZIP. Abre terminal en esta carpeta y ejecuta `py -m http.server 8000` (Windows) o `python3 -m http.server 8000`. Abre `http://localhost:8000`.

## Uso
- Cambia de clase con las pestañas.
- Respuestas se guardan automáticamente en este navegador.
- «Crear PDF»: selecciona Guardar como PDF en el diálogo de impresión.
- «Respaldo JSON»: descarga todas las respuestas y progreso de ambas clases.
- «Importar»: recupera el JSON.
- «Reiniciar clase»: borra solo la clase seleccionada.

El almacenamiento es local, no se sincroniza entre equipos. Descarga respaldos con frecuencia. C001 conserva las actividades diagnósticas, pero las respuestas del PDF previamente enviado no se han importado automáticamente: puedes transcribirlas si quieres tenerlas dentro de la plataforma.

## Módulos
`index.html`, `css/styles.css`, `css/print.css`, `js/app.js`, `js/storage.js`, `js/lessons/index.js`, `js/lessons/c001.js`, `js/lessons/c002.js`.
