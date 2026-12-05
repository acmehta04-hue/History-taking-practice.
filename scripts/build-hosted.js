/**
 * Builds a web version that runs from any folder on any static host, including
 * a private claude.ai page: `npm run build:hosted` writes it to dist-hosted/.
 *
 *  - one JS bundle (no lazy route chunks), from app.config.js with SINGLE_BUNDLE=1
 *  - every path relative, so it works below a sub-path
 *  - `_expo/` renamed `expo/` (some hosts reserve names starting with "_")
 *  - a small start-up script that loads files relative to the page and starts
 *    the router at "/", whatever address the page is served from
 */
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist-hosted');

fs.rmSync(out, { recursive: true, force: true });
execSync(`npx expo export --platform web --output-dir "${out}"`, {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, SINGLE_BUNDLE: '1', CI: '1' },
});

fs.renameSync(path.join(out, '_expo'), path.join(out, 'expo'));
fs.rmSync(path.join(out, 'metadata.json'), { force: true });

const SHIM = `<script>
/* Load files relative to this page, and start the router at "/" */
(function () {
  try {
    var dir = location.pathname.replace(/[^/]*$/, '');
    var base = document.createElement('base');
    base.href = dir;
    document.head.appendChild(base);
    if (location.pathname !== '/') history.replaceState(null, '', '/' + location.search + location.hash);
  } catch (e) {}
})();
</script>`;

const indexPath = path.join(out, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
html = html
  .replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n    ${SHIM}`)
  .replace(/src="\/_expo\//g, 'src="expo/')
  .replace('href="/favicon.ico"', 'href="favicon.ico"')
  .replace('httpEquiv="X-UA-Compatible"', 'http-equiv="X-UA-Compatible"');
fs.writeFileSync(indexPath, html);

const jsDir = path.join(out, 'expo', 'static', 'js', 'web');
const bundles = fs.readdirSync(jsDir).filter((f) => f.endsWith('.js'));
if (bundles.length !== 1) throw new Error(`expected one bundle, found ${bundles.length}: is app.config.js in place?`);
const bundlePath = path.join(jsDir, bundles[0]);
const js = fs.readFileSync(bundlePath, 'utf8').replaceAll('"/assets/', '"assets/');
if (/"\/(assets|_expo)\//.test(js)) throw new Error('an absolute asset path is left in the bundle');
fs.writeFileSync(bundlePath, js);

console.log(`\nHosted build ready in dist-hosted/ (one bundle: ${bundles[0]}).`);
