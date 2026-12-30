// Cada ficha se genera durante la compilación, incluidos los enlaces entre proyectos.
const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value = "") => String(value).replace(/[&<>"']/g, c => entities[c]);
const padded = n => String(n).padStart(2, "0");
const statusLabels = new Map([
  ["implemented", "Implementado"],
  ["in-progress", "En desarrollo"],
]);

// Reservar las dimensiones reales evita que el texto salte al cargar las imágenes.
const dimensions = new Map([
  ["assets/homelab.jpg", [1024, 576]],
  ["assets/network-lab.jpg", [1600, 1200]],
  ["assets/monitoring.jpg", [1800, 935]],
  ["assets/software.jpg", [1376, 768]],
]);

function arrow(d) {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.65" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}

function image(src, alt, primary = false) {
  if (!src) return "";
  if (!/^assets\/(?:[\w-]+\/)*[\w.-]+\.(?:jpe?g|png|webp|avif)$/i.test(src)) {
    throw new Error(`Ruta de imagen no válida: ${src}`);
  }
  const size = dimensions.get(src);
  const attrs = size ? `width="${size[0]}" height="${size[1]}"` : "";
  const loading = primary ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<img src="${escape(src)}" alt="${escape(alt)}" ${attrs} ${loading}>`;
}

function renderSection(section) {
  const { type, title, body, items = [], src, alt, caption } = section;
  if (type === "quote") return `<blockquote>${escape(body)}</blockquote>`;
  if (type === "figure") {
    return `<figure>${image(src, alt)}
      ${caption ? `<figcaption>${escape(caption)}</figcaption>` : ""}
    </figure>`;
  }
  const content = type === "list"
    ? `<ul>${items.map(item => `<li>${escape(item)}</li>`).join("")}</ul>`
    : `<p>${escape(body)}</p>`;
  return title ? `<section><h2>${escape(title)}</h2>${content}</section>` : content;
}

function nextLink(next) {
  if (!/^[a-z0-9-]+$/.test(next.slug)) throw new Error("Identificador de proyecto no válido");
  return `<a class="case-next" href="./${next.slug}.html">
    <span>
      <span class="eyebrow">Siguiente proyecto</span>
      <strong>${escape(next.title)}</strong>
    </span>
    ${arrow("M4 12h16m-7-7 7 7-7 7")}
  </a>`;
}

export function projectBody(project, projects) {
  const position = projects.findIndex(p => p.slug === project.slug);
  if (position < 0) throw new Error("El proyecto no figura en el catálogo");
  const next = projects[(position + 1) % projects.length];
  const { title, year, status, summary, cover, coverAlt, facts = [], tags = [], sections = [] } = project;
  const label = statusLabels.get(status);
  const state = status === "in-progress" ? "case-pending" : "";

  return `<article class="shell case">
    <div class="case-nav">
      <a href="index.html#proyectos">${arrow("M20 12H4m7 7-7-7 7-7")} Todos los proyectos</a>
      <span>${padded(position + 1)} / ${padded(projects.length)}</span>
    </div>
    <div class="case-hero">
      <div>
        <p class="case-meta">
          ${label ? `<span class="${state}">${label}</span>` : ""}
          <span>${escape(year)}</span>
        </p>
        <h1>${escape(title)}</h1>
        <p class="case-summary">${escape(summary)}</p>
      </div>
      ${cover ? `<figure>
        ${image(cover, coverAlt || title, true)}
        <figcaption>
          <a href="${escape(cover)}" target="_blank" rel="noopener noreferrer"
             aria-label="Ampliar imagen en otra pestaña">Ampliar imagen ${arrow("M5 19 19 5M7 5h12v12")}</a>
        </figcaption>
      </figure>` : ""}
    </div>
    <div class="case-grid">
      <dl class="case-facts">
        ${facts.map(({label, value}) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join("\n        ")}
        ${tags.length ? `<div><dt>Tecnologías</dt><dd>${tags.map(escape).join(" · ")}</dd></div>` : ""}
      </dl>
      <div class="case-text">
        ${sections.map(renderSection).join("\n        ")}
      </div>
    </div>
    ${projects.length > 1 ? nextLink(next) : ""}
  </article>`;
}
