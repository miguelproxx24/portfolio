/**
 * node verify.mjs  (Node 20.11+). Opción --sin-base para comprobar solo src/ y site/.
 * Verificación sin red de la salida estática y de la migración desde base/.
 * Valida las plantillas de este proyecto. No pretende interpretar HTML arbitrario.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, sep } from 'node:path';
import { createHash } from 'node:crypto';

const site = join(import.meta.dirname, 'site');
const base = join(import.meta.dirname, 'base');
const text = (name, dir = site) => readFileSync(join(dir, name), 'utf8');
const files = new Set(readdirSync(site, { recursive: true })
  .filter(name => statSync(join(site, name)).isFile())
  .map(name => name.split(sep).join('/')));
const errors = [];
const check = (ok, reason) => { if (!ok) errors.push(reason); };
const totals = { pages: 0, local: 0, fragments: 0, images: 0, content: 0 };
const origin = 'https://www.miguelromero.site';
const decode = str => str.replaceAll('&amp;', '&').replaceAll('&nbsp;', ' ')
  .replaceAll('&quot;', '"').replaceAll('&#39;', "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const normalize = str => decode(str).normalize('NFC').toLowerCase()
  .replace(/[^\p{L}\p{N}#]+/gu, ' ').trim();
const main = html => html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
const strip = html => html.replace(/<!--[\s\S]*?-->|<(script|style|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
const tags = html => strip(html).replace(/<[^>]+>/g, ' ');
const attrs = tag => Object.fromEntries(Array.from(
  tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g),
  ([, name, a, b, c]) => [name.toLowerCase(), decode(a ?? b ?? c)]));
const pages = new Map();
const external = new Set();
const used = new Set();

for (const name of files) {
  if (!name.endsWith('.html')) continue;
  const html = text(name);
  const ids = Array.from(html.matchAll(/<[\w:-]+\b[^>]*>/g), m => attrs(m[0]).id).filter(Boolean);
  check(ids.length === new Set(ids).size, name + ' contiene identificadores repetidos');
  pages.set(name, { html, ids: new Set(ids), copy: ' ' + normalize(tags(main(html))) + ' ', links: new Set() });
  totals.pages++;
}

function reference(name, value, anchor = false) {
  const reason = name + ' → ' + value;
  if (!value?.trim()) return check(false, reason + ' vacío');
  let url, path, id;
  try {
    url = new URL(value, origin + '/' + name);
    path = decodeURIComponent(url.pathname).slice(1);
    id = decodeURIComponent(url.hash.slice(1));
  } catch {
    return check(false, reason + ' inválido');
  }
  if (url.origin !== origin) {
    check(['https:', 'mailto:', 'tel:', 'data:'].includes(url.protocol), reason + ' protocolo no esperado');
    if (anchor) external.add(value);
    return;
  }
  if (!path || path.endsWith('/')) path += 'index.html';
  if (!files.has(path) && files.has(path + '.html')) path += '.html';
  totals.local++;
  used.add(path);
  if (anchor) pages.get(name).links.add(path);
  if (!files.has(path)) return check(false, reason + ' sin archivo local');
  check(statSync(join(site, path)).size > 0, reason + ' recurso vacío');
  if (id && path.endsWith('.html')) {
    totals.fragments++;
    check(pages.get(path)?.ids.has(id), reason + ' sin destino para el fragmento');
  }
}

for (const [name, { html, ids }] of pages) {
  for (const [tag, kind] of html.matchAll(/<([\w:-]+)\b[^>]*>/g)) {
    const a = attrs(tag);
    for (const key of ['href', 'src', 'poster', 'action', 'xlink:href']) {
      if (key in a) reference(name, a[key], kind === 'a');
    }
    if (a.srcset) for (const pair of a.srcset.split(',')) reference(name, pair.trim().split(/\s+/)[0]);
    if (kind === 'meta' && /^(og:image|og:url|twitter:image)$/.test(a.property || a.name)) reference(name, a.content);
    if (kind === 'img') {
      totals.images++;
      check('alt' in a && Boolean(a.src), name + ' imagen sin alt o src');
    }
    for (const key of ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for']) {
      if (a[key]) for (const id of a[key].split(/\s+/)) check(ids.has(id), name + ' ' + key + ' sin destino ' + id);
    }
    if (a.target === '_blank') check(/\b(noopener|noreferrer)\b/.test(a.rel), name + ' requiere rel en ' + a.href);
  }
  for (const [, data] of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(data); } catch { check(false, name + ' contiene JSON-LD inválido'); }
  }
}
for (const file of files) {
  if (!file.endsWith('.css')) continue;
  const css = text(file).replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, value] of css.matchAll(/(?:url\(\s*|@import\s+)["']?([^"')\s]+)/g)) reference(file, value);
}
if (files.has('sitemap.xml')) {
  for (const [, value] of text('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) reference('sitemap.xml', value);
}

// Identificadores públicos de los archivos originales de miguelproxx24/portfolio.
const blobs = {
  'CV_Miguel_Romero_2026.pdf': 'ff71a27c830df58b64ace025148066b3e0b70a29',
  'homelab.jpg': 'dd8aeac38d61f9bd9d82843e97f0a4c430313cc2',
  'monitoring.jpg': '35b4956879cd526ba2b01936de059b4b399ac111',
  'network-lab.jpg': 'ccdedc10aa9b0d8516844f05fddad8854f80a74e',
  'perfil-miguel.jpg': 'a29a9786c127a02df40c72aacc53cb4d5f2ff3c9',
  'software.jpg': '2fa917dddb7cd0febfc7d32ac7b272179f9655a3',
};
for (const [name, expected] of Object.entries(blobs)) {
  const path = 'assets/' + name;
  check(used.has(path), path + ' falta en las páginas');
  if (!files.has(path)) continue;
  const bytes = readFileSync(join(site, path));
  const actual = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
  check(actual === expected, path + ' difiere del original');
}
for (const page of ['index.html', 'about.html', 'proyecto.html']) check(pages.has(page), 'Falta ' + page);

function expectText(page, strings) {
  const content = pages.get(page)?.copy ?? '';
  for (const str of strings.filter(Boolean)) {
    totals.content++;
    check(content.includes(' ' + normalize(str) + ' '), page + ' revisar contenido: ' + str.replace(/\s+/g, ' ').trim().slice(0, 130));
  }
}
const historical = !process.argv.includes('--sin-base') && existsSync(join(base, 'js/data.js'));
const src = join(import.meta.dirname, 'src');
if (historical || existsSync(join(src, 'data.mjs'))) {
  // Convierte los literales del archivo histórico sin ejecutar el JavaScript.
  const original = historical ? text('js/data.js', base) : '';
  const parse = key => {
    const literal = original.split('const ' + key + ' = ')[1].split(/;\s*(?:\/\*|$)/)[0];
    return JSON.parse(literal.replace(/^(\s*)(\w+):/gm, '$1"$2":')
      .replace(/([{,]\s*)(\w+):/g, '$1"$2":').replace(/,(\s*[}\]])/g, '$1'));
  };
  const {SITE: profile, PROJECTS: projects} = historical
    ? {SITE: parse('SITE'), PROJECTS: parse('PROJECTS')}
    : await import('./src/data.mjs');
  console.log('Referencia para los textos:', historical ? 'base/ (original de GitHub)' : 'src/ (plantillas locales)');
  const about = historical ? main(text('about.html', base)) : text('about.html', src);
  const items = [...strip(about).split(/<[^>]*>/g)].filter(x => normalize(x) && !/^\d+$/.test(normalize(x)));
  expectText('about.html', items);
  expectText('index.html', [profile.headline, ...profile.bio, ...profile.role.split('·'), 'The Network Nerd',
    'Latacunga, Ecuador', ...Array.from((historical ? main(text('index.html', base)) : '').matchAll(/<(p|h2)\b[^>]*>([\s\S]*?)<\/\1>/gi),
      ([,, value]) => tags(value)).filter(value => /implementados|abierto a|hablamos/i.test(value))]);
  for (const href of [profile.whatsapp, profile.github, profile.instagram, profile.linkedin, 'mailto:' + profile.email]) {
    check(external.has(href), 'Falta contacto original ' + href);
  }
  for (const page of ['index.html', 'about.html']) check(pages.get(page)?.links.has(profile.resume), page + ' sin enlace al CV');
  projects.forEach((p, i) => {
    const name = p.slug + '.html';
    const next = projects[(i + 1) % projects.length].slug + '.html';
    check(pages.get('index.html')?.links.has(name), 'Falta enlace a ' + name);
    check(pages.get(name)?.links.has(next), name + ' falta siguiente proyecto ' + next);
    check(pages.get(name)?.html.includes(p.cover), name + ' falta la portada original');
    expectText('index.html', [p.title, p.subtitle]);
    expectText(name, [p.title, p.summary, p.year, ...p.tags, ...p.facts.flatMap(f => [f.label, f.value]),
      ...p.sections.flatMap(s => [s.title, s.body, ...(s.items || [])])]);
  });
} else {
  check(false, 'Falta base/js/data.js o src/data.mjs para cotejar el contenido');
}
console.log(totals);
console.log('Contactos únicos:', [...external].sort());
for (const msg of errors) console.error('ERROR:', msg);
if (errors.length) process.exitCode = 1;
else console.log('Pruebas estáticas superadas. Seis originales idénticos a GitHub.');
