import { SITE as s, PROJECTS } from './data.mjs';
import { icon, cards, esc, external } from './components.mjs';

export const home = `<section class="hero" aria-labelledby="name">
    <img class="portrait" src="assets/miguel.webp" alt="Retrato de Miguel Romero" width="1198" height="1599" fetchpriority="high">
    <div class="mesh" aria-hidden="true"></div>
    <div class="shell hero-inner">
      <div class="introduction">
        <p class="signature">The Network Nerd</p>
        <h1 id="name">Miguel<br>Romero<span>.</span></h1>
        <p class="headline">${esc(s.headline)}.</p>
        <div class="hero-links">
          <a href="#proyectos" class="btn btn-primary">Ver proyectos ${icon('down')}</a>
          <a href="${s.resume}" class="btn btn-outline" download>${icon('download')} Descargar CV</a>
        </div>
      </div>
      <div class="channels">
        <a href="${s.github}" ${external} aria-label="GitHub" title="GitHub">${icon('github')}</a>
        <a href="${s.linkedin}" ${external} aria-label="LinkedIn" title="LinkedIn">${icon('linkedin')}</a>
        <a href="mailto:${s.email}" aria-label="Correo electrónico" title="Correo electrónico">${icon('mail')}</a>
        <span>${icon('pin')} Latacunga, Ecuador</span>
      </div>
    </div>
  </section>

  <section class="shell gallery" id="proyectos" aria-labelledby="works">
    <h2 id="works">Proyectos <sup>${String(PROJECTS.length).padStart(2,'0')}</sup></h2>
    <p class="note">Implementados en mi laboratorio y proyectos académicos. El estado de cada uno está indicado en la tarjeta.</p>
    <div class="work-grid">${cards}</div>
  </section>

  <section class="shell profile" aria-labelledby="bio">
    <div>
      <p class="eyebrow">Sobre mí</p>
      <h2 id="bio">${esc(s.role.split(' · ')[0])}</h2>
      <p class="role">${esc(s.role.split(' · ')[1])}</p>
    </div>
    <div class="bio">
      ${s.bio.map(line=>`<p>${esc(line)}</p>`).join('\n')}
      <a href="about.html" class="more">Más sobre mí ${icon('diagonal')}</a>
    </div>
  </section>
  <section class="reach" id="contacto" aria-labelledby="talk">
    <div class="shell">
      <p class="eyebrow">Contacto</p>
      <h2 id="talk">¿Hablamos de redes, servidores o una oportunidad?</h2>
      <p class="note">Estoy abierto a prácticas, proyectos y colaboraciones donde pueda seguir aprendiendo y aportar con trabajo práctico.</p>
      <div class="hero-links">
        <a class="btn btn-primary" href="mailto:${s.email}">${icon('mail')} ${s.email}</a>
        <a class="btn btn-outline" href="${s.whatsapp}" ${external}>WhatsApp ${icon('diagonal')}</a>
      </div>
    </div>
  </section>`;
