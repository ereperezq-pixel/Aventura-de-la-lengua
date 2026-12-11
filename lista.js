/* LISTA DE ARCHIVOS DE LA APP, en el orden en que se cargan. Para añadir algo nuevo basta con subir su archivo y
   añadir su nombre aquí. El service worker (sw.js) lee esta lista, así que también lo guarda para usar sin conexión. */
self.LISTA = {
  estilos: ['nucleo-fuente.css', 'nucleo-estilos.css', 'sec-arts.css'],
  scripts: [
    // contenido (imágenes y datos)
    'nucleo-imagenes.js', 'dat-pegatinas.js', 'dat-reino.js', 'dat-rangos.js', 'dat-nublo-cap1.js', 'dat-vertebrados.js', 'dat-lengua.js',
    // núcleo
    'nucleo-arranque.js', 'nucleo-app.js', 'nucleo-errores.js',
    // secciones
    'sec-corral.js', 'sec-dragones.js', 'sec-isla.js', 'sec-abn.js', 'sec-nublo.js', 'sec-diplomas.js', 'sec-arts.js', 'sec-vales.js','sec-duelo.js','sec-vertebrados.js','sec-valle.js','sec-menus.js','sec-mates.js','sec-lengua.js','sec-examen.js','sec-evaluaciones.js','sec-cole.js','sec-clase.js','sec-nido.js','sec-runner.js','sec-salta.js','sec-dictado.js',
    // final
    'nucleo-final.js', 'nucleo-rango.js', 'nucleo-version.js','nucleo-pwa.js'
  ]
};
