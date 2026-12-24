// Runs after `vite build` (see "build" in package.json). Writes real HTML for every page in src/routes.ts,
// so search engines and link previews see each page's own content and head without running JavaScript:
//   dist/index.html, dist/privacy.html, ...   one file per route (Vercel serves /privacy from privacy.html)
//   dist/404.html                             served with status 404 for any unknown address
//   dist/sitemap.xml and a Sitemap line in dist/robots.txt
import { appendFileSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const server = new URL('../dist-server/', import.meta.url);
const { render, routes, notFound, siteUrl, product, company } = await import(new URL('entry-server.js', server).href);

const template = readFileSync(new URL('index.html', dist), 'utf8');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

if (!siteUrl) {
  console.warn('\n⚠ VITE_SITE_URL is empty: pages get no canonical, og:url or og:image, and there is no sitemap. Set it in .env.\n');
}

// The heading font. Preloading it lets the hero text show in Inter straight away.
const font = readdirSync(new URL('static/', dist)).find((f) => /^inter-latin-wght-normal-.*\.woff2$/.test(f));
if (!font) throw new Error('Could not find the Inter latin font in dist/static to preload.');

// Tells search engines who runs the site and which social profiles belong to it (on the home page only).
// A JSON data block is not run as a script, so the Content-Security-Policy needs no hash for it.
const organization = () => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: product.name,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/icon-512.png`,
  sameAs: product.social.map((s) => s.url),
  parentOrganization: {
    '@type': 'Organization',
    name: company.legalName,
    url: company.url,
    sameAs: company.social.map((s) => s.url),
  },
}).replace(/</g, '\\u003c');

function page({ path, title, description }, isNotFound = false) {
  const url = siteUrl + path;
  const head = [
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    isNotFound ? '<meta name="robots" content="noindex" />' : '',
    siteUrl && !isNotFound ? `<link rel="canonical" href="${escape(url)}" />` : '',
    siteUrl && !isNotFound ? `<meta property="og:url" content="${escape(url)}" />` : '',
    siteUrl ? `<meta property="og:image" content="${escape(siteUrl)}/og.png" />` : '',
    siteUrl && path === '/' ? `<script type="application/ld+json">${organization()}</script>` : '',
    `<link rel="preload" href="/static/${font}" as="font" type="font/woff2" crossorigin />`,
  ].filter(Boolean);

  const html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${escape(description)}" />`)
    .replace(/ *<!-- The build puts.*?-->\n/s, '')
    .replace('<!--page-head-->', head.join('\n    '))
    .replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);

  for (const marker of ['<!--page-head-->', '<div id="root"></div>']) {
    if (html.includes(marker)) throw new Error(`Prerender of ${path}: ${marker} was not replaced.`);
  }
  return html;
}

for (const route of routes) {
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  writeFileSync(new URL(file, dist), page(route));
  console.log(`prerendered ${route.path} → dist/${file}`);
}
writeFileSync(new URL('404.html', dist), page(notFound, true));
console.log('prerendered 404 → dist/404.html');

if (siteUrl) {
  const urls = routes.map((r) => `  <url><loc>${escape(siteUrl + r.path)}</loc></url>`).join('\n');
  writeFileSync(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  appendFileSync(new URL('robots.txt', dist), `Sitemap: ${siteUrl}/sitemap.xml\n`);
  console.log(`wrote dist/sitemap.xml with ${routes.length} addresses`);
}

rmSync(server, { recursive: true, force: true });
