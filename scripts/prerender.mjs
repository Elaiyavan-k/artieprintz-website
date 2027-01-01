// Runs after `vite build`: writes one HTML file per page, plus 404.html, sitemap.xml and robots.txt.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const { render, publicRoutes, privateRoutes, productImages, SITE_URL } = await import('../dist-ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');

// React emits <title>, <meta> and <link> inline when rendering a fragment; they belong in <head>.
const HEAD_TAGS = /<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>/g;

function page(url) {
  const head = [];
  const body = render(url).replace(HEAD_TAGS, (tag) => {
    head.push(tag.replace(/^<(title|meta|link)/, '<$1 data-prerendered=""'));
    return '';
  });
  if (head.filter((t) => t.startsWith('<title')).length !== 1) throw new Error(`${url}: expected exactly one <title>`);
  return template
    .replace('<!--app-head-->', () => head.join('\n    '))
    .replace('<!--app-html-->', () => body);
}

function write(file, content) {
  const path = join('dist', file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

for (const route of [...publicRoutes, ...privateRoutes]) {
  write(route === '/' ? 'index.html' : `${route.slice(1)}/index.html`, page(route));
}
write('404.html', page('/404/not-found'));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicRoutes.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

rmSync('dist-ssr', { recursive: true, force: true });

const missing = productImages.filter((p) => p.startsWith('/') && !existsSync(join('public', p)));
if (missing.length) console.warn(`\nMissing product images:\n  ${missing.join('\n  ')}\n`);
console.log(`Prerendered ${publicRoutes.length} public and ${privateRoutes.length} private pages.`);
