import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';
import { getPageMetadata, normalizeSiteUrl, pagePaths, renderHeadTags, site } from '../src/seo/metadata.js';

const root = process.cwd();
const environment = loadEnv('production', root, 'VITE_');
const origin = normalizeSiteUrl(process.env.VITE_SITE_URL || environment.VITE_SITE_URL || site.url);
const { render } = await import(pathToFileURL(resolve(root, 'node_modules/.tmp/prerender/entry-server.js')).href);
const template = await readFile(resolve(root, 'dist/index.html'), 'utf8');

for (const pathname of [...pagePaths, '/404']) {
  const metadata = getPageMetadata(pathname, origin);
  const markup = render(pathname);
  const html = template
    .replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, `<!-- seo:start -->\n    ${renderHeadTags(metadata)}\n    <!-- seo:end -->`)
    .replace('<div id="root"></div>', `<div id="root" data-prerender-path="${pathname}">${markup}</div>`);
  const destination = resolve(root, 'dist', pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagePaths.map(pathname => `  <url><loc>${origin}${pathname}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(resolve(root, 'dist/sitemap.xml'), sitemap);
await writeFile(resolve(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Prarender selesai: ${pagePaths.length} halaman + 404, sitemap, dan robots.txt untuk ${origin}`);
