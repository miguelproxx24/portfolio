# Miguel Romero · The Network Nerd

Propuesta privada de rediseño para www.miguelromero.site · 30 de diciembre de 2026

## Recorrido

Abra `site/index.html` en Chrome para navegar. No hace falta instalar nada. La carpeta `capturas` incluye la galería `index.html`, las seis páginas, dos estados de error y las portadas en tres tamaños. La vista independiente `Miguel-Romero.html` sirve para revisión local y emplea enlaces internos con almohadilla. Las páginas que se alojarían en el dominio son las de `site/`.

## Diseño y contenido

El sitio original concentraba el título, la formación y dos párrafos de presentación en una columna estrecha antes de llegar a los proyectos. La nueva portada mantiene los tonos neutros y el verde del sitio original. El retrato se integra mediante degradados CSS. El nombre, el trabajo en redes y los dos accesos principales ocupan la primera pantalla. La biografía completa se encuentra debajo de la galería. El retrato anterior permanece en Sobre mí.

La galería muestra estado, año y tecnologías con dos columnas en escritorio y una en teléfonos. Cada ficha conserva la fotografía, el resumen, los datos técnicos, las secciones y el recorrido circular. Sobre mí incluye la formación, seis áreas, 27 tecnologías, seis servicios y los canales de contacto. No se añadieron credenciales ni métricas de experiencia.

## Arquitectura

| Archivo o carpeta | Función |
| --- | --- |
| `src/data.mjs` | Datos de contacto y proyectos a partir de la versión de GitHub. |
| `src/components.mjs` | Cabecera, pie, tarjetas e iconos SVG compartidos. |
| `src/home.mjs`, `src/about.html`, `src/project.mjs` | Portada, perfil y plantilla de fichas. |
| `src/schema.json` | Datos estructurados de persona y sitio web. |
| `build.mjs` | Genera las páginas, metadatos, mapa XML y compatibilidad de rutas. |
| `site/css/` | Estilos globales y una hoja específica por tipo de página. Se editan directamente. |
| `site/assets/` | CV, imágenes, icono y tipografía DM Sans con su licencia OFL. |
| `site/menu.js` | Menú móvil, teclado, año y estado de navegación. |
| `site/legacy.js` | Resuelve el parámetro p únicamente para proyectos conocidos. |
| `site/_headers` | Política de contenido, permisos, referencias y caché para archivos estáticos. |
| `verify.mjs`, `qa.cjs` | Comprobaciones de estructura, recursos, contenido y recorridos en Chrome. |

El HTML completo se genera antes de servir las páginas. El servidor no ejecuta Node.js. Las seis páginas y el CV son accesibles sin JavaScript. Los enlaces antiguos `proyecto.html?p=...` usan JavaScript para abrir la ficha y ofrecen enlaces directos si está deshabilitado. Las imágenes diferidas en la galería, el retrato WebP en alta prioridad y la fuente local evitan solicitudes a terceros al entrar. La interfaz incluye enlace para saltar al contenido, foco visible, control por teclado y reducción de movimiento.

## Edición local

Con Node.js 20.11 o posterior, desde la carpeta extraída, ejecute `node build.mjs` y después `node verify.mjs`. No hay dependencias de compilación. Guarde copias antes de editar. El generador sobrescribe los HTML de site, legacy.js y sitemap.xml. Revise también el HTML de perfil y el esquema de persona al modificar contactos.

Para repetir las capturas se requiere Google Chrome y el paquete de desarrollo Playwright disponible para Node. Ejecute `node qa.cjs`. La prueba sirve los archivos desde disco dentro del navegador mediante rutas interceptadas y aplica la política de contenido prevista. No envía formularios ni abre servicios externos.

## Resultados y alcance

- Se revisaron en el navegador la página inicial, Sobre mí y las cuatro fichas de producción. El código de la rama main tiene cambios respecto de la copia en Descargas. Se usaron los contenidos de main y los seis recursos locales que coinciden con GitHub.
- La foto principal procede de la copia local retrato-profesional.webp de MR-Portfolio-V2. Se cotejó visualmente con el adjunto de 1198 × 1599. Se conservó sin retocar.
- El contraste con los originales comprobó 214 elementos de contenido, 169 referencias locales, 40 fragmentos y diez apariciones de imágenes en ocho documentos. El verificador incluido repite 211 comprobaciones de contenido desde las plantillas sin necesitar el repositorio original.
- Pruebas de Chrome con anchos de 320, 390, 720, 768, 820, 1024, 1280 y 1440 px. Incluyen desbordamiento horizontal, descodificación de imágenes, tipografía, errores de consola, menú y navegación. En 390 y 1440 también se probaron el recorrido por las fichas, el retorno, la descarga del PDF y los cuatro enlaces anteriores.
- Los perfiles y el destino de WhatsApp se abrieron en navegador. Se revisó la dirección de correo sin enviar mensajes. Véase `external.md`.
- Las pruebas representan ventanas simuladas en Chrome. Quedan fuera las pruebas en dispositivos físicos, otros motores de navegador y la configuración efectiva del servidor de producción.

## Cloudflare y revisión previa a publicar

El directorio previsto para servir es `site`. Si el proyecto en Cloudflare usa una compilación, el comando es `node build.mjs`. Si se cargan directamente los archivos estáticos, la carpeta ya está generada. El dominio canónico se mantiene en https://www.miguelromero.site/ y las direcciones canónicas usan rutas sin extensión. El mapa contiene las seis vistas públicas. Las páginas de error y de compatibilidad llevan noindex.

Antes de publicar, confirmar en una vista previa autorizada que la regla de rutas limpias resuelve /about y las cuatro fichas, que se conserva el parámetro p, que responde 404.html en rutas inexistentes y que se aplican las cabeceras de _headers. Revisar posibles inyecciones de scripts de Cloudflare, como la ofuscación de correo, frente a la política de contenido. Durante esta entrega no se cambiaron DNS, repositorio ni despliegue.
