import { copyFile, cp, mkdir } from 'node:fs/promises';

await cp(new URL('../out/', import.meta.url), new URL('../../dist/homepage-v2/', import.meta.url), {
  recursive: true,
});

// the SEO page is published at /seo-v2: copy its exported HTML to dist/seo-v2/index.html
// (its scripts, styles and images stay under /homepage-v2, which the page links absolutely)
await mkdir(new URL('../../dist/seo-v2/', import.meta.url), { recursive: true });
await copyFile(new URL('../out/seo.html', import.meta.url), new URL('../../dist/seo-v2/index.html', import.meta.url));
