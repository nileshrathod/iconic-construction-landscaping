import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

function assertCheck(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`VERIFY_DIST_FAILED: ${message}`);
    process.exit(1);
  }
}

assertCheck(fs.existsSync(distDir), 'dist/ directory does not exist.');

const indexPath = path.join(distDir, 'index.html');
assertCheck(fs.existsSync(indexPath), 'dist/index.html is missing.');

const cnamePath = path.join(distDir, 'CNAME');
assertCheck(fs.existsSync(cnamePath), 'dist/CNAME is missing.');
const cnameValue = fs.readFileSync(cnamePath, 'utf8').trim();
assertCheck(
  cnameValue === 'iconic.krusone.com',
  `dist/CNAME must equal "iconic.krusone.com", got "${cnameValue}".`
);

const notFoundPath = path.join(distDir, '404.html');
assertCheck(fs.existsSync(notFoundPath), 'dist/404.html is missing.');

const faviconPath = path.join(distDir, 'favicon.svg');
assertCheck(fs.existsSync(faviconPath), 'dist/favicon.svg is missing.');

const indexHtml = fs.readFileSync(indexPath, 'utf8');
assertCheck(
  !indexHtml.includes('src="/assets/') && !indexHtml.includes('href="/assets/'),
  'dist/index.html contains root-relative /assets/ paths that break on GitHub Pages subpaths.'
);

const assetUrls = Array.from(indexHtml.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)).map(
  (m) => m[1]
);

assertCheck(assetUrls.length > 0, 'No relative ./ asset links found in dist/index.html.');

let hasJsBundle = false;
let hasCssBundle = false;

for (const rel of assetUrls) {
  const resolved = path.join(distDir, rel.replace(/^\.\//, ''));
  assertCheck(fs.existsSync(resolved), `Referenced asset missing from dist: ${rel}`);
  if (rel.endsWith('.js')) hasJsBundle = true;
  if (rel.endsWith('.css')) hasCssBundle = true;
}

assertCheck(hasJsBundle, 'No compiled JS bundle referenced in dist/index.html.');
assertCheck(hasCssBundle, 'No compiled CSS bundle referenced in dist/index.html.');

const assetsDir = path.join(distDir, 'assets');
assertCheck(fs.existsSync(assetsDir), 'dist/assets directory is missing.');
const assetFiles = fs.readdirSync(assetsDir);
const jpgCount = assetFiles.filter((f) => f.endsWith('.jpg')).length;
assertCheck(jpgCount >= 6, `Expected >= 6 bundled JPG images in dist/assets, found ${jpgCount}.`);

console.log(
  `VERIFY_DIST_PASSED: Verified dist/index.html, CNAME (${cnameValue}), 404.html, favicon.svg, JS/CSS bundles, and ${jpgCount} bundled images.`
);
