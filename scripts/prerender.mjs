import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

const ROUTES = ['/', '/jobs', '/impressum', '/datenschutz'];

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template missing: ${templatePath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const route of ROUTES) {
    const { html, head } = render(route);
    if (!html || html.trim().length < 500) {
      throw new Error(`Prerendered HTML too small for route ${route}`);
    }

    const outHtml = template
      .replace('<!--app-head-->', head)
      .replace('<!--app-html-->', html);

    if (outHtml.includes('<!--app-head-->') || outHtml.includes('<!--app-html-->')) {
      throw new Error(`Unreplaced SSR placeholders in route ${route}`);
    }

    const targetPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, outHtml, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, targetPath)} (${Buffer.byteLength(outHtml, 'utf-8')} bytes)`);
  }

  // Aufräumen von dist-ssr, damit nur sauberes dist/ auf Strato geladen wird
  fs.rmSync(ssrDir, { recursive: true, force: true });

  // Integrity Check auf dist/index.html (alle 6 Genusskategorien + ExtraServices + FAQ)
  const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const requiredSnippets = [
    'Kaffeespezialitäten im Café Praha',
    'Chlebíčky',
    'Větrník',
    'Verwöhnfrühstück',
    'Eierkuchen-Oase',
    'Typisch tschechisches Mittagessen',
    'Too Good To Go',
    'Catering',
    'Häufige Fragen zum',
    'application/ld+json',
  ];
  for (const snippet of requiredSnippets) {
    if (!homeHtml.includes(snippet)) {
      throw new Error(`Integrity check failed: "${snippet}" missing in dist/index.html`);
    }
  }
  console.log('Prerender integrity check passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
