/* ============================================================
   Lógica del portafolio
   - Renderiza los proyectos desde js/data.js
   - Animaciones de entrada y navegación
   - Plantilla de página de proyecto (?p=slug)
   ============================================================ */

(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[char];
    });

  const icons = {
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    arrowLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  };

  /* ---------- Fecha del footer ---------- */
  const setYear = () => {
    const year = String(new Date().getFullYear());
    $$("[data-year]").forEach((el) => {
      el.textContent = year;
    });
  };

  /* ---------- Barra de navegación al hacer scroll ---------- */
  const initTopbar = () => {
    const topbar = $(".topbar");
    if (!topbar) return;
    const update = () => topbar.classList.toggle("is-scrolled", window.scrollY > 4);
    update();
    window.addEventListener("scroll", update, { passive: true });
  };

  /* ---------- Animaciones de entrada ---------- */
  let revealObserver = null;

  const initReveal = () => {
    const elements = $$("[data-reveal]:not(.is-in)");
    if (!elements.length) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((el) => el.classList.add("is-in"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
      );
    }

    elements.forEach((el) => revealObserver.observe(el));
  };

  /* ---------- Tarjetas de proyecto ---------- */
  const statusLabels = {
    implemented: "Implementado",
    "in-progress": "En desarrollo",
  };

  const statusPill = (project, extraClass = "") => {
    if (!project.status || !statusLabels[project.status]) return "";
    return `<span class="status-pill status-pill--${project.status}${extraClass}">
        <span class="status-pill-dot" aria-hidden="true"></span>
        ${statusLabels[project.status]}
      </span>`;
  };

  const thumbMarkup = (project) => {
    if (project.cover) {
      return `<img src="${escapeHtml(project.cover)}" alt="${escapeHtml(
        project.coverAlt || project.title
      )}" loading="lazy" decoding="async">`;
    }
    return `<div class="ph-label">
        <span class="ph-index">Proyecto</span>
        <span class="ph-title">${escapeHtml(project.title)}</span>
      </div>`;
  };

  const cardMarkup = (project) => {
    const placeholder = project.cover ? "" : " thumb--ph";
    return `<a class="card" href="proyecto.html?p=${encodeURIComponent(
      project.slug
    )}" data-reveal>
      <div class="thumb${placeholder}" style="aspect-ratio: ${escapeHtml(
        project.ratio || "4 / 3"
      )}">
        ${thumbMarkup(project)}
        ${statusPill(project, " status-pill--overlay")}
        <span class="thumb-arrow">${icons.arrowUpRight}</span>
      </div>
      <div class="card-meta">
        <div>
          <h3 class="card-title">${escapeHtml(project.title)}</h3>
          ${
            project.subtitle
              ? `<p class="card-sub">${escapeHtml(project.subtitle)}</p>`
              : ""
          }
        </div>
        <span class="card-year">${escapeHtml(project.year)}</span>
      </div>
    </a>`;
  };

  const renderProjects = () => {
    const list = $("#project-list");
    if (!list || typeof PROJECTS === "undefined") return;

    list.innerHTML = PROJECTS.map(cardMarkup).join("");
    const count = $("#project-count");
    if (count) {
      count.textContent = String(PROJECTS.length).padStart(2, "0");
    }
  };

  /* ---------- Página de proyecto ---------- */
  const sectionMarkup = (section) => {
    if (section.type === "figure") {
      const media = section.src
        ? `<div class="media"><img src="${escapeHtml(section.src)}" alt="${escapeHtml(
            section.alt || ""
          )}" loading="lazy" decoding="async"></div>`
        : `<div class="media thumb--ph ph-label" style="aspect-ratio:16/10;border-radius:14px">
             <span class="ph-index">Imagen</span>
             <span class="ph-title">Espacio para una imagen del proyecto</span>
           </div>`;
      return `<figure class="figure">
        ${media}
        ${
          section.caption
            ? `<figcaption class="figcaption">${escapeHtml(section.caption)}</figcaption>`
            : ""
        }
      </figure>`;
    }

    if (section.type === "list") {
      return `<h2>${escapeHtml(section.title || "")}</h2>
        <ul>${(section.items || [])
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("")}</ul>`;
    }

    if (section.type === "quote") {
      return `<blockquote>${escapeHtml(section.body || "")}</blockquote>`;
    }

    return `${section.title ? `<h2>${escapeHtml(section.title)}</h2>` : ""}
      <p>${escapeHtml(section.body || "")}</p>`;
  };

  const renderProjectPage = () => {
    if (document.body.dataset.page !== "project") return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("p");
    const project = (typeof PROJECTS !== "undefined" ? PROJECTS : []).find(
      (item) => item.slug === slug
    );
    const root = $("#project-root");

    if (!project) {
      if (root) {
        root.innerHTML = `<div class="page-head">
            <h1>Proyecto no encontrado</h1>
            <p class="lede">El enlace puede estar incompleto o el proyecto ya no existe.</p>
            <p style="margin-top:24px"><a class="btn btn-dark" href="index.html">Volver al inicio</a></p>
          </div>`;
      }
      return;
    }

    document.title = `${project.title} — ${SITE.name}`;
    const description = $('meta[name="description"]');
    if (description) description.setAttribute("content", project.summary || "");

    const canonicalUrl = `https://www.miguelromero.site/proyecto?p=${encodeURIComponent(project.slug)}`;
    let canonicalLink = $('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${project.title} — ${SITE.name}`);
    const ogUrl = $('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute("content", canonicalUrl);
    } else {
      const metaUrl = document.createElement("meta");
      metaUrl.setAttribute("property", "og:url");
      metaUrl.setAttribute("content", canonicalUrl);
      document.head.appendChild(metaUrl);
    }
    if (project.cover) {
      const ogImage = $('meta[property="og:image"]');
      if (ogImage) ogImage.setAttribute("content", `https://www.miguelromero.site/${project.cover}`);
    }

    const tags = (project.tags || []).join(" · ");
    const facts = [
      { label: "Año", value: project.year },
      ...(project.facts || []),
    ];

    const index = PROJECTS.indexOf(project);
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const showNext = PROJECTS.length > 1 && next;

    root.innerHTML = `
      <div class="page-head project-page">
        <a class="back-link" href="index.html">${icons.arrowLeft} Todos los proyectos</a>
        <h1 class="project-title">${escapeHtml(project.title)}</h1>
        <p class="project-summary">${escapeHtml(project.summary || "")}</p>
        <dl class="project-facts">
          ${facts
            .map(
              (fact) => `<div class="fact">
                <dt>${escapeHtml(fact.label)}</dt>
                <dd>${escapeHtml(fact.value)}</dd>
              </div>`
            )
            .join("")}
          ${tags ? `<div class="fact"><dt>Tecnologías</dt><dd>${escapeHtml(tags)}</dd></div>` : ""}
        </dl>
      </div>

      <div class="cover${project.cover ? "" : " thumb--ph"}" style="aspect-ratio: ${escapeHtml(
        project.ratio || "16 / 10"
      )}">
        ${
          project.cover
            ? `<img src="${escapeHtml(project.cover)}" alt="${escapeHtml(
                project.coverAlt || project.title
              )}">`
            : `<div class="ph-label">
                 <span class="ph-index">Imagen de portada</span>
                 <span class="ph-title">${escapeHtml(project.title)}</span>
               </div>`
        }
        ${statusPill(project, " status-pill--overlay")}
      </div>

      <div class="prose">
        ${(project.sections || []).map(sectionMarkup).join("")}
      </div>

      ${
        showNext
          ? `<a class="next-project" href="proyecto.html?p=${encodeURIComponent(
              next.slug
            )}">
              <span>
                <span class="label">Siguiente proyecto</span>
                <span class="title">${escapeHtml(next.title)}</span>
              </span>
              <span class="arrow">${icons.arrowRight}</span>
            </a>`
          : ""
      }
    `;
  };

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    setYear();
    initTopbar();
    renderProjects();
    renderProjectPage();
    initReveal();
  });
})();
