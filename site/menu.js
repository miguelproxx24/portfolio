// Sin JavaScript, la navegación móvil se mantiene visible en dos filas.
const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-toggle');
const compact = matchMedia('(max-width: 720px)');

function setMenu(open) {
  toggle.hidden = !compact.matches;
  menu.hidden = compact.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
setMenu(false);
toggle.addEventListener('click', () => {
  setMenu(menu.hidden);
  if (!menu.hidden) menu.querySelector('a').focus();
});
compact.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', e => {
  if (compact.matches && !menu.hidden && e.key === 'Escape') {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.mast')) setMenu(false);
});
document.querySelector('[data-year]').textContent = new Date().getFullYear();
if (document.body.classList.contains('home')) {
  function syncCurrent() {
    const toGallery = location.hash === '#proyectos';
    menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
    menu.querySelector(toGallery ? '[href$="#proyectos"]' : '[href="index.html"]')
      .setAttribute('aria-current', toGallery ? 'location' : 'page');
  }
  syncCurrent();
  window.addEventListener('hashchange', syncCurrent);
}
