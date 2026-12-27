# El Mundo de Nublo · Aventura de la lengua

App web educativa (PWA) para niños de primaria: Lengua, Matemáticas y Conocimiento del Medio,
con juegos, premios, diplomas y rangos. Funciona sin servidor y también sin conexión una vez
instalada o visitada; el progreso se guarda en el propio dispositivo (`localStorage`).

## Cómo se publica

Se publica con **GitHub Pages** desde la rama `main` de este repositorio: al subir los archivos
cambiados, la app se actualiza sola en los dispositivos (el service worker pide primero la
versión de Internet y usa la copia guardada si no hay conexión).

## Por dónde empezar a leer

- **`ARQUITECTURA.txt`** es la referencia principal: cómo se añade una sección, reglas para no
  romper nada y claves de progreso. Léelo antes de tocar código.
- **`lista.js`** manda: es la lista de archivos en orden de carga y también la lee `sw.js`
  (service worker) para guardar la app sin conexión. Para añadir algo, una línea aquí.
  Los archivos `diferidos` (pegatinas y rangos) se cargan en tiempo libre tras el arranque,
  y las `paginas` son los juegos en iframe que se precargan para uso sin conexión.
- Prefijos: `nucleo-*` (arranque, app, errores, rango, versión, PWA, estilos, imágenes),
  `sec-*` (secciones y juegos), `dat-*` (datos y bancos de preguntas).
- `index.html` es la cáscara con las pantallas antiguas; las secciones nuevas llevan su HTML
  dentro de su propio `sec-*.js`. `salta-escribe.html`, `corredor-tablas.html` y
  `dictado.html` son juegos completos que se abren en iframe.
- La versión visible se cambia en `nucleo-version.js` en cada modificación.

## Copia de seguridad

Antes de la limpieza de la versión 3.24.0 se creó la rama **`copia-seguridad-2026-12-27`**
con la app tal y como estaba (incluidos los archivos antiguos duplicados que se retiraron).
No la borres: es la red de seguridad para volver atrás.
