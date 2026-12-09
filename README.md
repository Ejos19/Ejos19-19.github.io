# Plataforma 5P-2027

## Inicio rápido
1. Descomprime el ZIP.
2. Abre `index.html` en Chrome, Edge o Firefox.
3. Si el navegador impide ejecutar módulos JavaScript desde archivos locales, inicia un servidor en esta carpeta:
   - Windows: `py -m http.server 8000`
   - Luego abre `http://localhost:8000`.

## Guardado
Las respuestas se guardan automáticamente en LocalStorage del navegador. No se envían a Internet. Se guardan en ese dispositivo y perfil de navegador; descarga periódicamente el respaldo JSON para evitar pérdidas.

## PDF
Pulsa «Descargar clase en PDF». En el diálogo de impresión elige «Guardar como PDF». Las respuestas escritas aparecen en el documento. Para conservar los colores, activa «Gráficos de fondo».

## Respaldo
- «Respaldo JSON» descarga una copia recuperable de respuestas, nombre, fecha y estado.
- «Importar» restaura un archivo JSON previamente descargado.

## Archivos modulares
- `js/lessons.js`: contenido y preguntas.
- `js/app.js`: interfaz y eventos.
- `js/storage.js`: LocalStorage y respaldo JSON.
- `js/export.js`: impresión a PDF.
- `css/styles.css`: diseño general.
- `css/workbook.css`: actividades.
- `css/print.css`: formato de impresión.

Esta primera versión incluye la clase diagnóstica C001. Las siguientes clases se añadirán al módulo de lecciones.
