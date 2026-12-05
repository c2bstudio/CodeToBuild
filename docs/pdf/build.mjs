/**
 * Renders the C2B Studio documents in docs/pdf/*.html to PDF with headless Chrome.
 *
 *   npm run docs:pdf
 *
 * Output paths are listed in DOCS below. Set CHROME_PATH to override the browser.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');

const DOCS = [
  { src: 'saas-mvp-blueprint.html', out: 'public/C2B-Studio-SaaS-MVP-Blueprint.pdf' },
  { src: 'technical-documentation.html', out: 'docs/C2B-Studio-Technical-Documentation.pdf' },
  { src: 'crm-implementation-plan.html', out: 'docs/C2B-Studio-CRM-Implementation-Plan.pdf' },
];

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const chrome = CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error('Chrome/Edge not found. Set CHROME_PATH to a Chromium-based browser (v131+).');
  process.exit(1);
}

const only = process.argv.slice(2);
const profile = mkdtempSync(path.join(tmpdir(), 'c2b-pdf-'));

try {
  for (const doc of DOCS) {
    if (only.length && !only.some((o) => doc.src.includes(o))) continue;
    const input = pathToFileURL(path.join(here, doc.src)).href;
    const output = path.join(root, doc.out);
    execFileSync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${profile}`,
      '--allow-file-access-from-files',
      '--no-pdf-header-footer',
      '--virtual-time-budget=4000',
      `--print-to-pdf=${output}`,
      input,
    ], { stdio: 'ignore' });
    console.log(`✓ ${doc.out}`);
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
