import { readFile, writeFile } from 'node:fs/promises';
import { projects } from '../dist/project-data.js';

const site = 'https://nakayesaa.github.io/GC-Web/';
const dist = new URL('../dist/', import.meta.url);
const legacy = await readFile(new URL('project.html', dist), 'utf8');
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const html = (value) => value.replace(/[&<>"]/g, (char) => escapes[char]);
const metadata = (name, title, description, image) =>
  [
    `<link rel="canonical" href="${site}${name}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${html(title)}" />`,
    `<meta property="og:description" content="${html(description)}" />`,
    `<meta property="og:url" content="${site}${name}" />`,
    `<meta property="og:image" content="${site}assets/${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');

for (const project of projects) {
  const path = `${project.id}.html`;
  const title = `${project.title} | PT. Green Cold`;
  const facts = project.specifications
    .map(([k, v]) => `<div><dt>${html(k)}</dt><dd>${html(v)}</dd></div>`)
    .join('');
  const body = `<main id="project-content" class="project-detail-page">
    <section class="shell case-overview" aria-labelledby="case-title">
      <div><h1 id="case-title">${html(project.title)}</h1><p>${html(project.summary)}</p></div>
      <div>
        <h2>${html(project.specificationLabel)}</h2><dl>${facts}</dl>
        <h2>Typical Scope</h2><p>${html(project.scope)}</p>
        <h2>Operational Constraints</h2><p>${html(project.constraint)}</p>
        <h2>Commissioning Checks</h2><p>${html(project.evidence)}</p>
        <a href="./prequalification.html">Prequalification</a>
      </div>
    </section>
  </main>`;
  const page = legacy
    .replace(/<meta name="robots"[^>]*>\s*/, '')
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]+/,
      `$1${html(project.description)}`,
    )
    .replace(
      /<title>[^<]+<\/title>/,
      `<title>${html(title)}</title>\n    ${metadata(path, title, project.description, project.image)}`,
    )
    .replace('<body>', `<body data-project="${project.id}">`)
    .replace(/<main id="project-content"[^>]*><\/main>/, body);
  await writeFile(new URL(path, dist), page);
}
const paths = [
  '',
  'about.html',
  'products.html',
  'prequalification.html',
  ...projects.map((p) => `${p.id}.html`),
];
await writeFile(
  new URL('sitemap.xml', dist),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n') +
    '\n</urlset>\n',
);
