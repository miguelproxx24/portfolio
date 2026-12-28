# Especificación del Proyecto — Portafolio Personal

## 1. Objetivo
Publicar y documentar en GitHub el código fuente del portafolio web personal de **Miguel Ángel Romero Córdova**, manteniendo la producción desacoplada en su servidor externo independiente (`https://www.miguelromero.site/`).

## 2. Alcance
- **Incluido:**
  - Sitio web estático completo (`index.html`, `about.html`, `proyecto.html`).
  - Estilos (`css/styles.css`), datos (`js/data.js`) y lógica de renderizado (`js/main.js`).
  - Recursos públicos (`assets/`: retrato, imágenes de proyectos, favicon SVG y CV descargable).
  - Documentación profesional (`README.md`), capturas de pantalla (`docs/screenshots/`) y configuración de repositorio (`.gitignore`, `.gitattributes`, `.editorconfig`).
- **Excluido:**
  - Configuraciones de servidor, DNS, dominio o alojamiento de producción.
  - Activación de GitHub Pages o pipelines de despliegue automático.
  - Cualquier archivo con credenciales, secretos, variables de entorno o información confidencial.

## 3. Páginas funcionales
- `index.html`: Presentación principal (hero), galería dinámica de proyectos con badge de estado y banda de contacto.
- `about.html`: Perfil, formación académica (ESPE Latacunga), áreas de trabajo, tecnologías agrupadas, servicios y contacto.
- `proyecto.html?p=<slug>`: Vista de detalle renderizada dinámicamente desde `js/data.js`, con navegación al siguiente proyecto y manejo seguro de slugs inválidos.
