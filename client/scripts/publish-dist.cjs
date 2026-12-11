const fs = require('fs');
const path = require('path');

const source = path.resolve(__dirname, '..', 'dist');
const target = path.resolve(
  process.env.PUBLIC_HTML_PATH || '/home/chooli/public_html',
);

if (!fs.existsSync(path.join(source, 'index.html'))) {
  throw new Error(`Build output not found: ${path.join(source, 'index.html')}`);
}

fs.mkdirSync(target, { recursive: true });

// Replace only frontend build entries. The backend directory, .env files,
// uploads, robots.txt, and sitemap.xml remain untouched.
const entries = [
  'index.html',
  'assets',
  'css',
  'fonts',
  'images',
  'js',
  'homepage-new',
  'homepage-v2',
  'seo-v2',
  'server',
];

for (const entry of entries) {
  const from = path.join(source, entry);
  if (!fs.existsSync(from)) continue;
  const to = path.join(target, entry);
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true });
}

console.log(`Published SSR frontend from ${source} to ${target}`);
