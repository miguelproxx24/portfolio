# Reporte de Verificación y Seguridad

## Fecha
2026-12-28

## 1. Auditoría de seguridad
- **Carpeta original (`portfolio`):** Sin directorio `.git`, sin `.env`, sin contraseñas, tokens, claves API privadas ni certificados.
- **Búsqueda por expresiones regulares** en `.html`, `.css`, `.js`, `.md`, `.svg`: 0 hallazgos reales (2 falsos positivos benignos: comentario `/* Tokens */` en `css/styles.css:6` y la palabra `direccionamiento` en `js/data.js:113`).
- **Metadatos multimedia:** Las 5 imágenes `.jpg` fueron verificadas; ninguna contiene bloques EXIF ni marcadores GPS.
- **Revisión visual de imágenes:** Ninguna fotografía muestra credenciales, contraseñas ni datos sensibles.
- **Datos públicos intencionales:** Correo (`miguelromcor60@gmail.com`), WhatsApp (`+593 96 298 6631`), enlaces a redes y `CV_Miguel_Romero_2026.pdf`, ya publicados en `https://www.miguelromero.site/`.

## 2. Verificación técnica
- `node --check js/data.js` → Exit code `0` (sin errores de sintaxis).
- `node --check js/main.js` → Exit code `0` (sin errores de sintaxis).
- Balance de llaves en `css/styles.css` → `179` aperturas / `179` cierres (`balanced = True`).
- Enlaces internos y referencias a recursos en HTML → 100 % válidos (0 enlaces rotos).
- Servidor HTTP local (`python -m http.server`) → `HTTP 200` en las 14 rutas comprobadas (HTML, CSS, JS, SVG, JPG y PDF).
- Inspección visual en vivo (`https://www.miguelromero.site/`) en escritorio (`1440×900`) y móvil (`390×844`) → Render correcto y tipografía `DM Sans` cargada.
