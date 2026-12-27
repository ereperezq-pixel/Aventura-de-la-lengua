/* LISTA DE ARCHIVOS DE LA APP, en el orden en que se cargan. Para añadir algo nuevo basta con subir su archivo y
   añadir su nombre aquí. El service worker (sw.js) lee esta lista, así que también lo guarda para usar sin conexión.
   - estilos/scripts: se cargan al arrancar, en este orden.
   - diferidos: imágenes pesadas que no hacen falta en la primera pantalla; la página los carga en tiempo
     libre tras el arranque y sw.js los precarga igual, para que estén disponibles sin conexión.
   - paginas: juegos en iframe; sw.js los precarga para poder abrirlos sin conexión en la primera visita. */
self.LISTA = {
  estilos: ['nucleo-fuente.css', 'nucleo-estilos.css', 'sec-arts.css'],
  scripts: [
    // contenido (imágenes y datos)
    'nucleo-imagenes.js', 'dat-reino.js', 'dat-nublo-cap1.js', 'dat-vertebrados.js', 'dat-lengua.js',
    // núcleo
    'nucleo-arranque.js', 'nucleo-app.js', 'nucleo-errores.js',
    // secciones
    'sec-corral.js', 'sec-dragones.js', 'sec-isla.js', 'sec-abn.js', 'sec-nublo.js', 'sec-diplomas.js', 'sec-arts.js', 'sec-vales.js','sec-duelo.js','sec-vertebrados.js','sec-valle.js','sec-menus.js','sec-mates.js','sec-lengua.js','sec-examen.js','sec-evaluaciones.js','sec-cole.js','sec-clase.js','sec-nido.js','sec-runner.js','sec-salta.js','sec-dictado.js','sec-inicio.js',
    // final
    'nucleo-final.js', 'nucleo-rango.js', 'nucleo-version.js','nucleo-pwa.js'
  ],
  diferidos: ['dat-pegatinas.js', 'dat-rangos.js'],
  paginas: ['salta-escribe.html', 'corredor-tablas.html', 'dictado.html']
};
