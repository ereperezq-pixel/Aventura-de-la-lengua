// VERSIÓN DE LA APP: suma 1 al último número (2.5.0 → 2.5.1) en cada modificación; novedad grande: sube el del medio (2.6.0); cambio enorme: el primero (3.0.0) y entrega SIEMPRE este archivo.
// Es la ÚNICA fuente del número de versión: la pantalla principal lo lee de
// aquí (window.APP_VERSION) y lo escribe justo debajo de las estrellas, en
// #nv-version-slot (sec-inicio.js). No escribir el número en ningún otro sitio.
window.APP_VERSION = '3.42.0';
(function(){
  function poner(){
    if(document.getElementById('app-version')) return;
    var slot=document.getElementById('nv-version-slot');
    var b=slot||[].slice.call(document.querySelectorAll('button')).find(function(x){return /Sígueme/.test(x.textContent)});
    if(!b) return;
    var d=document.createElement('div');
    d.id='app-version';
    d.textContent='v'+window.APP_VERSION;
    d.style.cssText='margin:-4px 0 2px;font-size:.72rem;line-height:1.2;color:#94A3B8;text-align:center;';
    if(slot) slot.appendChild(d); else b.insertAdjacentElement('afterend',d);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',poner); else poner();
})();
