// Post-build smoke test for the static export in out/. Runs in CI before deploy,
// so a broken build never replaces the live site. Usage: node scripts/check-site.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const scholar = JSON.parse(fs.readFileSync(path.join(root, 'public/scholar-metadata.json'), 'utf8'));
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };

const read = (p) => (fs.existsSync(path.join(out, p)) ? fs.readFileSync(path.join(out, p), 'utf8') : null);
const home = read('index.html');
check(home, 'out/index.html is missing');

if (home) {
  check(home.includes('<h1') && home.includes('Junwei Zhang'), 'home page has no name heading');
  check(home.includes('junwei.jpg'), 'home page lost the portrait');
  check(home.includes(scholar.citations.toLocaleString('en-US')),
    `home page does not show the citation count (${scholar.citations})`);
  check(!/[一-鿿]/.test(home.replace(/<script[\s\S]*?<\/script>/g, '')),
    'home page contains Chinese text; the site is English-only');
}

for (const page of ['blog/index.html', 'sitemap.xml', 'robots.txt', 'feed.xml', 'junwei.jpg']) {
  check(fs.existsSync(path.join(out, page)), `out/${page} is missing`);
}

// Every local asset an HTML page references must exist in the export.
const htmlFiles = fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith('.html'));
for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(out, file), 'utf8');
  for (const [, ref] of html.matchAll(/(?:src|href)="(\/[^"#?]+\.(?:js|css|jpg|png|ico|woff2))"/g)) {
    check(fs.existsSync(path.join(out, decodeURIComponent(ref))), `${file} references missing ${ref}`);
  }
}

check(Number.isInteger(scholar.citations) && scholar.citations > 0, 'scholar-metadata.json has no citation count');

if (failures.length) {
  console.error(`✗ Site check failed:\n  - ${failures.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ Site check passed (${htmlFiles.length} pages)`);
