// Emits build/sitemap.xml. Run after `vite build` so the file ships with the
// bundle. robots.txt advertises this URL, so it must actually exist.
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = process.env.SITE_URL || 'https://abrahamcodes.com';
const OUT_DIR = process.env.BUILD_DIR || 'build';

// Only indexable routes. /admin is noindex and must stay out of the sitemap.
const routes = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.9' },
  { path: '/experience', changefreq: 'monthly', priority: '0.9' },
  { path: '/projects', changefreq: 'monthly', priority: '0.8' },
  { path: '/skills', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'yearly', priority: '0.6' },
];

// Project pages are CMS-driven, so ask the running API for the live list and
// fall back to the bundled defaults when it is not reachable (e.g. CI).
const API = process.env.SITEMAP_API || 'http://127.0.0.1:8000/api/portfolio';

async function projectSlugs() {
  try {
    const res = await fetch(API, { signal: AbortSignal.timeout(4000) });
    if (res.ok) {
      const data = await res.json();
      const slugs = (data?.projects || []).map((p) => p?.slug).filter(Boolean);
      if (slugs.length) {
        console.log(`sitemap: ${slugs.length} project slugs from the live API`);
        return slugs;
      }
    }
  } catch {
    // fall through to the static list
  }
  const { DEFAULT_PROJECTS } = await import('../src/data/defaultProjects.js');
  const slugs = DEFAULT_PROJECTS.map((p) => p.slug).filter(Boolean);
  console.log(`sitemap: ${slugs.length} project slugs from bundled defaults`);
  return slugs;
}

for (const slug of await projectSlugs()) {
  routes.push({ path: `/projects/${slug}`, changefreq: 'monthly', priority: '0.7' });
}

const lastmod = new Date().toISOString().split('T')[0];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, 'sitemap.xml'), xml);
console.log(`sitemap.xml written with ${routes.length} URLs (lastmod ${lastmod})`);
