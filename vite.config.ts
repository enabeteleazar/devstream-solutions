import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { company } from './src/content';
import { pageSeo } from './src/seo';

function escapeAttribute(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function setMeta(html: string, key: string, value: string, attribute = 'name') {
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`;
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, 'i');
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\\n  </head>`);
}

function setCanonical(html: string, url: string) {
  const tag = `<link rel="canonical" href="${escapeAttribute(url)}" />`;
  const pattern = /<link\\s+rel="canonical"[^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\\n  </head>`);
}

function routeSeoPlugin(): Plugin {
  return {
    name: 'route-seo-pages',
    apply: 'build',
    async writeBundle(outputOptions) {
      const outDir = resolve(outputOptions.dir ?? 'dist');
      const template = await readFile(resolve(outDir, 'index.html'), 'utf8');
      const baseUrl = company.url.replace(/\\/+$/, '');

      for (const [route, seo] of Object.entries(pageSeo)) {
        const title = `${seo.title} | ${company.name}`;
        const url = `${baseUrl}${route === '/' ? '/' : route}`;
        let html = template.replace(/<title>[\\s\\S]*?<\\/title>/i, `<title>${escapeAttribute(title)}</title>`);
        html = setMeta(html, 'description', seo.description);
        html = setMeta(html, 'og:title', title, 'property');
        html = setMeta(html, 'og:description', seo.description, 'property');
        html = setMeta(html, 'og:url', url, 'property');
        html = setMeta(html, 'twitter:title', title);
        html = setMeta(html, 'twitter:description', seo.description);
        html = setCanonical(html, url);

        const pageSchema = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          description: seo.description,
          url,
          isPartOf: {
            '@type': 'WebSite',
            name: company.name,
            url: `${baseUrl}/`,
          },
        }).replaceAll('<', '\\u003c');
        html = html.replace(
          '</head>',
          `    <script type="application/ld+json" data-page-seo>${pageSchema}</script>\\n  </head>`,
        );

        const relativePath = route === '/' ? 'index.html' : `${route.slice(1)}/index.html`;
        const filePath = resolve(outDir, relativePath);
        await mkdir(dirname(filePath), { recursive: true });
        await writeFile(filePath, html, 'utf8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), routeSeoPlugin()],
});
