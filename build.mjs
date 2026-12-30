// Generación local. Solo se publica el contenido de site/.
import { readFileSync, writeFileSync } from 'node:fs';
import { SITE, PROJECTS } from './src/data.mjs';
import { home } from './src/home.mjs';
import { projectBody } from './src/project.mjs';
import { esc, header, footer } from './src/components.mjs';

const base = 'https://www.miguelromero.site/';
const read = name => readFileSync(new URL('./src/' + name, import.meta.url), 'utf8');
const save = (name, data) => writeFileSync(new URL('./site/' + name, import.meta.url), data + '\n');
const routes = [];
function page(file, type, title, description, body, cover = 'assets/perfil-miguel.jpg') {
  const error = type === 'error';
  const url = base + (file === 'index.html' ? '' : file.replace('.html', ''));
  if (!error) routes.push(url);
  const meta = esc(description);
  const main = type === 'home';
  const ld = main ? JSON.parse(read('schema.json')) : {
    '@context':'https://schema.org', '@type':type === 'project' ? 'CreativeWork' : 'WebPage',
    name:title, description, url, image:base+cover, inLanguage:'es-EC',
    author:{'@type':'Person',name:SITE.fullName,url:base}
  };
  let html = `<!doctype html>
<html lang="es-EC">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="theme-color" content="#0a0b0c">
  <meta name="description" content="${meta}">
  <meta name="author" content="${esc(SITE.fullName)}">
  ${error ? '<meta name="robots" content="noindex,follow">' : `<link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Miguel Romero">
  <meta property="og:locale" content="es_EC">
  <meta property="og:description" content="${meta}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${base + esc(cover)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${meta}">
  <meta name="twitter:image" content="${base + esc(cover)}">
  <script type="application/ld+json">${JSON.stringify(ld).replaceAll('<','\\u003c')}</script>`}
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/global.css">
  ${error ? '' : `<link rel="stylesheet" href="css/${type}.css">`}
  ${file === 'proyecto.html' ? '<script src="legacy.js"></script>' : ''}
  <script defer src="menu.js"></script>
</head>
<body class="${type}">
  ${header(type)}
  <main id="contenido">
  ${body}
  </main>
  ${footer}
</body>
</html>`;
  // La página de error de Cloudflare también se sirve en rutas anidadas.
  if (file === '404.html') html = html.replace(/(href|src)="(?!https:|#|mailto:)/g, '$1="/');
  save(file, html);
}
page('index.html','home','Miguel Romero — The Network Nerd | Redes y telecomunicaciones',
  'Portafolio de Miguel Romero, estudiante de Tecnología Superior en Redes y Telecomunicaciones en ESPE Latacunga. Proyectos de redes, servidores, virtualización y desarrollo.',home,'assets/miguel.webp');
page('about.html','about','Sobre mí — Miguel Romero',
  'Formación en ESPE Latacunga, laboratorio personal, tecnologías y servicios de Miguel Romero en redes, telecomunicaciones, sistemas y desarrollo.',read('about.html'));
for (const project of PROJECTS) {
  if (!/^[a-z0-9-]+$/.test(project.slug)) throw Error('Identificador de proyecto inválido');
  page(project.slug+'.html','project',project.title+' — '+SITE.name,project.summary,projectBody(project,PROJECTS),project.cover);
}
for (const [file,title] of [['404.html','Página no encontrada'],['proyecto.html','Proyecto no encontrado']]) {
  const description = file === '404.html' ? 'La página que buscas no está disponible.' : 'El enlace puede estar incompleto o el proyecto ya no existe.';
  page(file, 'error',title+' — Miguel Romero',description,
    `<section class="shell missing"><p class="eyebrow">${file==='404.html'?'404':'Proyectos'}</p>
      <h1>${title}</h1><p>${description}</p>
      <a href="index.html#proyectos" class="btn btn-primary">Ver proyectos</a>
      <a href="index.html" class="btn btn-outline">Volver al inicio</a>
      <noscript><ul>${PROJECTS.map(p=>`<li><a href="${p.slug}.html">${esc(p.title)}</a></li>`).join('')}</ul></noscript>
    </section>`);
}
// Nunca se usa una URL facilitada por el visitante como destino.
save('legacy.js', `const slug = new URLSearchParams(location.search).get('p');
const known = ${JSON.stringify(PROJECTS.map(p => p.slug))};
if (known.includes(slug)) location.replace('./' + slug + '.html');`);
save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(u=>`  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`);
console.log(routes.length + ' páginas y dos rutas auxiliares generadas.');
