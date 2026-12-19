import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import { getPageMetadata, normalizeSiteUrl, pagePaths, site } from '../src/seo/metadata.js';

const environment = loadEnv('production', process.cwd(), 'VITE_');
const origin = normalizeSiteUrl(process.env.VITE_SITE_URL || environment.VITE_SITE_URL || site.url);
const titles = new Set();
const descriptions = new Set();

for (const path of [...pagePaths, '/404']) {
  const page = getPageMetadata(path, origin);
  const html = await readFile(resolve('dist', path === '/' ? 'index.html' : `${path.slice(1)}.html`), 'utf8');
  assert.equal((html.match(/<title\b/g) || []).length, 1, `${path}: satu judul`);
  assert.equal((html.match(/name="description"/g) || []).length, 1, `${path}: satu deskripsi`);
  assert.match(html, /<h1[\s>]/, `${path}: konten tersedia dalam HTML`);
  assert.ok(html.includes(`data-prerender-path="${path}"`), `${path}: marker hydration sesuai`);

  if (page.notFound) {
    assert.match(html, /content="noindex, follow"/);
    assert.doesNotMatch(html, /rel="canonical"/);
    continue;
  }

  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(html.includes(`href="${page.canonical}"`));
  assert.ok(!titles.has(page.title), `${path}: judul unik`);
  assert.ok(!descriptions.has(page.description), `${path}: deskripsi unik`);
  titles.add(page.title);
  descriptions.add(page.description);
  const structured = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(structured, `${path}: structured data tersedia`);
  assert.equal(JSON.parse(structured[1])['@context'], 'https://schema.org');
  const png = await readFile(resolve('dist', new URL(page.image).pathname.slice(1)));
  assert.equal(png.subarray(1, 4).toString(), 'PNG');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
}

const sitemap = await readFile(resolve('dist/sitemap.xml'), 'utf8');
assert.equal((sitemap.match(/<loc>/g) || []).length, pagePaths.length);
assert.ok(pagePaths.every(path => sitemap.includes(`${origin}${path}`)));
assert.ok(!sitemap.includes('/404'));
const robots = await readFile(resolve('dist/robots.txt'), 'utf8');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert.ok((await stat(resolve('dist/assets/doc/cv-ervin-In.pdf'))).size > 0);
console.log(`SEO PASS: ${pagePaths.length} halaman, HTML 404, metadata unik, structured data, gambar preview, sitemap, robots.txt, dan CV.`);
