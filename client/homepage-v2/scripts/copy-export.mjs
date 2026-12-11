import { copyFile, cp, mkdir, readdir, stat } from 'node:fs/promises';

const out = new URL('../out/', import.meta.url);
const dist = new URL('../../dist/homepage-v2/', import.meta.url);

await cp(out, dist, { recursive: true });

// The export writes each page as out/<route>.html next to an out/<route>/ folder of data files.
// On the live server a request for /homepage-v2/<route> finds that folder, gets a slash added
// and then shows the CMS shell, because the folder has no index.html. So put a copy of each page
// in its folder: /homepage-v2/seo and /homepage-v2/landing open at /homepage-v2/<route>/.
for (const name of await readdir(out)) {
  if (!name.endsWith('.html') || name.startsWith('_') || name === 'index.html' || name === '404.html') continue;
  const route = name.slice(0, -'.html'.length);
  const folder = await stat(new URL(`${route}/`, out)).catch(() => null);
  if (!folder?.isDirectory()) continue;
  await copyFile(new URL(name, out), new URL(`${route}/index.html`, dist));
}

// the SEO page is also built for /seo-v2 (dist/seo-v2/index.html), for when the live server lets
// that folder through without its trailing-slash redirect loop; until then the menu links
// /homepage-v2/seo/ (its scripts, styles and images stay under /homepage-v2, linked absolutely)
await mkdir(new URL('../../dist/seo-v2/', import.meta.url), { recursive: true });
await copyFile(new URL('seo.html', out), new URL('../../dist/seo-v2/index.html', import.meta.url));
