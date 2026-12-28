# Arquitectura — Portafolio Personal

## 1. Topología
Arquitectura estática desacoplada (sin backend, sin base de datos y sin paso de compilación).

```text
Navegador del usuario
   ├── index.html ──┐
   ├── about.html ──┼── css/styles.css (tokens + diseño responsive)
   └── proyecto.html┴── js/data.js (fuente única de datos: SITE, PROJECTS)
                    └── js/main.js (escape HTML, render DOM, IntersectionObserver)
                    └── assets/* (SVG, JPG y PDF descargable)
```

## 2. Decisiones clave
- **Cero dependencias de runtime:** Todo funciona de forma nativa en el navegador, excepto la carga de la fuente `DM Sans` desde Google Fonts con fallback del sistema.
- **Seguridad XSS en cliente:** `js/main.js` sanitiza los valores interpolados mediante `escapeHtml()` antes de insertarlos en el DOM.
- **Accesibilidad:** Uso de `skip-link`, atributos ARIA, soporte para `prefers-reduced-motion` y visibilidad garantizada incluso sin JavaScript.
- **Desacoplamiento de producción:** El alojamiento en `https://www.miguelromero.site/` es independiente de GitHub.
