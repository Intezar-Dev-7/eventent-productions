import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE_CONFIG, SITE_URL } from '../src/data/site';
import type { SeoMetadata } from '../src/components/SeoHead';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(seo: SeoMetadata): string {
  const canonicalUrl = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
  const ogImage =
    seo.ogImage ??
    'https://images.unsplash.com/photo-1783818412545-44e0aee96b21?auto=format&fit=crop&q=70&w=1600';

  const tags: string[] = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:type" content="${seo.ogType ?? 'website'}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE_CONFIG.brandName)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`,
  ];

  for (const schema of seo.jsonLd ?? []) {
    tags.push(
      `<script type="application/ld+json" data-eventent-ld="true">${JSON.stringify(
        schema
      )}</script>`
    );
  }

  return tags.join('\n    ');
}

function stripDefaultMetaTags(template: string): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, '');
}

async function main() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');
  const serverEntryPath = path.join(distDir, 'server', 'entry-server.js');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing build template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
  }

  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
  const cleanTemplate = stripDefaultMetaTags(rawTemplate);

  const serverModule = (await import(pathToFileURL(serverEntryPath).href)) as {
    getPrerenderRoutes: () => string[];
    render: (url: string) => { html: string; seo: SeoMetadata | null };
  };

  const routes = serverModule.getPrerenderRoutes();

  for (const route of routes) {
    const { html, seo } = serverModule.render(route);
    const fallbackSeo: SeoMetadata = seo ?? {
      title: `${SITE_CONFIG.brandName} – Goa`,
      description: SITE_CONFIG.tagline,
      path: route,
    };

    const headMarkup = buildHeadTags(fallbackSeo);
    const pageHtml = cleanTemplate
      .replace('<!--app-head-->', headMarkup)
      .replace('<!--app-html-->', html);

    if (route === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
    } else {
      const routeDir = path.join(distDir, route.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf-8');
    }
  }

  // Generate sitemap.xml
  const today = new Date().toISOString().split('T')[0];
  const urlEntries = routes
    .map((route) => {
      const loc = `${SITE_URL}${route === '/' ? '/' : route}`;
      const priority = route === '/' ? '1.0' : route.startsWith('/services/') ? '0.8' : '0.7';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate robots.txt
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Remove temporary SSR bundle
  fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} routes, sitemap.xml, and robots.txt.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
