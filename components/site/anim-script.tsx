/**
 * Corre en <head> antes de pintar. Activa la animación de la sesión solo si el visitante
 * no pidió menos movimiento y es la primera vez que ve esta ruta en la sesión.
 * Si React no hidrata en 4 s, retira la clase para que el contenido nunca quede oculto.
 */
const code = `(function(){try{var d=document.documentElement,k='ses:'+location.pathname;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem(k))return;d.classList.add('anim');setTimeout(function(){if(!window.__sesReady)d.classList.remove('anim')},4000)}catch(e){}})();`

export function AnimScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />
}
