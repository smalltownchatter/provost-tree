#!/usr/bin/env node
/**
 * Static site build. No dependencies.
 *   node build.mjs            production build (hides unconfirmed content)
 *   SHOW_PENDING=1 node build.mjs   preview build (shows items awaiting confirmation)
 * Output: ./dist
 */
import { mkdir, writeFile, cp, rm, readdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const root = new URL('.', import.meta.url).pathname;
const dist = join(root, 'dist');

// Cache-busting version from CSS + JS contents
const hash = createHash('sha1');
for (const dir of ['static/assets/css', 'static/assets/js']) {
  for (const f of (await readdir(join(root, dir))).sort()) hash.update(readFileSync(join(root, dir, f)));
}
process.env.ASSET_VERSION = hash.digest('hex').slice(0, 10);

const { PREVIEW, BASE_URL, showService, hasProjects } = await import('./src/lib/context.js');
const home = (await import('./src/pages/home.js')).default;
const services = (await import('./src/pages/services.js')).default;
const { serviceDetailPages } = await import('./src/pages/service-detail.js');
const about = (await import('./src/pages/about.js')).default;
const work = (await import('./src/pages/our-work.js')).default;
const contact = (await import('./src/pages/contact.js')).default;
const { thankYou, privacy, notFound, devComponents } = await import('./src/pages/misc.js');

const pages = [home, services, ...serviceDetailPages, about, work, contact, thankYou, privacy, notFound, devComponents].filter(
  (p) => !(p.previewOnly && !PREVIEW) && !(p.serviceKey && !showService(p.serviceKey))
);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(root, 'static'), dist, {
  recursive: true,
  filter: (src) => PREVIEW || !src.includes(`${join('assets', 'images', 'dev')}`),
});

// Light CSS minification (comments + whitespace). Source stays readable in static/.
const cssPath = join(dist, 'assets/css/main.css');
const css = readFileSync(cssPath, 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s*\n\s*/g, '\n')
  .replace(/\n+/g, '\n')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
await writeFile(cssPath, css);

const sitemap = [];
for (const p of pages) {
  const html = p.render();
  const file = p.file ? join(dist, p.file) : join(dist, p.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  const isNoindex = /<meta name="robots" content="noindex/.test(html);
  const hiddenService = p.serviceKey && !showService(p.serviceKey);
  if (!p.noSitemap && !isNoindex && !hiddenService) sitemap.push(p.path);
}

const today = new Date().toISOString().slice(0, 10);
if (BASE_URL && !PREVIEW) {
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
      .map((p) => `  <url><loc>${BASE_URL}${p}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`
  );
}
await writeFile(
  join(dist, 'robots.txt'),
  PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /contact/thank-you/\n${BASE_URL ? `\nSitemap: ${BASE_URL}/sitemap.xml\n` : ''}`
);

const size = async (d) => {
  let t = 0;
  for (const e of await readdir(d, { withFileTypes: true })) t += e.isDirectory() ? await size(join(d, e.name)) : (await stat(join(d, e.name))).size;
  return t;
};
console.log(
  `Built ${pages.length} pages (${PREVIEW ? 'PREVIEW: unconfirmed items visible' : 'PRODUCTION: unconfirmed items hidden'}), ` +
    `projects: ${hasProjects ? 'yes' : 'none'}, sitemap: ${BASE_URL && !PREVIEW ? sitemap.length + ' URLs' : 'skipped (no domain/URL)'}, ` +
    `dist ${(await size(dist) / 1024).toFixed(0)} KB`
);
