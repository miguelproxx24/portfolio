import { SITE as s, PROJECTS } from './data.mjs';

export const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');

const drawings = {
  diagonal: '<path d="M5 19 19 5M5 5h14v14"/>',
  down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
  up: '<path d="M12 21V4m-7 7 7-7 7 7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  pin: '<path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  linkedin: '<path fill="currentColor" stroke="none" d="M3.8 1.7A2.3 2.3 0 1 0 4 6.3a2.3 2.3 0 1 0-.2-4.6ZM2 8h4v14H2zm7 0h3.9v2h.1c.7-1.3 2-2.3 4.2-2.3 4.3 0 5 2.8 5 6.5V22H18v-7.1c0-1.7 0-3.6-2.3-3.6s-2.6 1.8-2.6 3.5V22H9z"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.2.8-.6v-2.2c-3.2.7-3.9-1.3-3.9-1.3-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.3 1 .1-.7.4-1.3.8-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.2-3.1 0 0 1-.3 3.3 1.2a12 12 0 0 1 5.4 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.5.3 2.8.2 3.1.8.8 1.3 1.9 1.3 3.2 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1 .8 2.1v3.1c0 .4.2.7.8.6A11.5 11.5 0 0 0 12 .8Z"/>'
};
export const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`;
export const external = 'target="_blank" rel="noopener noreferrer"';
export function header(page) {
  const current = name => name === page ? ' aria-current="page"' : '';
  return `<a href="#contenido" class="skip">Saltar al contenido</a>
  <header class="mast" id="inicio">
    <div class="shell bar">
      <a class="logo" href="index.html" aria-label="Miguel Romero, inicio">
        <svg viewBox="0 0 74 36" aria-hidden="true"><path fill="currentColor" d="M0 34 5 2h7l8 16L33 2h8l-5 32h-8l3-19-12 14-8-14-3 19zm41 0 3-19h11q5 0 5-4 0-2-4-2H45l1-7h12q13 0 10 11-1 6-9 8l7 13h-9l-6-12h-1l-2 12Z"/></svg>
      </a>
      <nav id="menu" aria-label="Navegación principal">
        <a href="index.html"${current('home')}>Inicio</a>
        <a href="index.html#proyectos"${current('project')}>Proyectos</a>
        <a href="about.html"${current('about')}>Sobre mí</a>
      </nav>
      <a class="contact-link" href="${s.whatsapp}" ${external}>Contacto ${icon('diagonal')}</a>
      <button class="menu-toggle" type="button" aria-controls="menu" aria-expanded="false" aria-label="Abrir menú" hidden><span></span><span></span></button>
    </div>
  </header>`;
}
export const footer = `<footer class="end">
  <div class="shell foot">
    <p>© <span data-year>2026</span> Miguel Romero <span>· Latacunga, Ecuador</span></p>
    <nav aria-label="Enlaces del pie de página">
      <a href="index.html#proyectos">Proyectos</a>
      <a href="about.html">Sobre mí</a>
      <a href="${s.whatsapp}" ${external}>WhatsApp</a>
      <a href="${s.github}" ${external}>GitHub</a>
      <a href="${s.linkedin}" ${external}>LinkedIn</a>
    </nav>
    <a class="top-link" href="#inicio" aria-label="Volver arriba">${icon('up')}</a>
  </div>
</footer>`;
export function card(p) {
  const active = p.status === 'implemented';
  return `<a class="tile" href="${esc(p.slug)}.html">
    <div class="tile-media">
      <img loading="lazy" src="${esc(p.cover)}" alt="${esc(p.coverAlt)}">
      <span class="state${active ? '' : ' pending'}">${active?'Implementado':'En desarrollo'}</span>
    </div>
    <div class="tile-meta"><span>${esc(p.year)}</span> / ${esc(p.tags.slice(0,3).join(' · '))}</div>
    <h3>${esc(p.title)} ${icon('diagonal')}</h3>
    <p>${esc(p.subtitle)}</p>
  </a>`;
}
export const cards = PROJECTS.map(card).join('\n');
