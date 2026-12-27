/**
 * Regenerates the 1200x630 social images in public/assets/og/ (one per route).
 * Usage: CHROME="<path to chrome.exe>" node build/og-images.mjs   (add ONLY=home,about for just those)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const root = path.resolve(import.meta.dirname, '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
const chrome = process.env.CHROME;
if (!chrome) throw new Error('Set CHROME to a Chrome or Edge executable');
const { SEO_PAGES } = await import(pathToFileURL(`${root}/src/data/seoPages.js`));
const { SERVICES_CATALOG } = await import(pathToFileURL(`${root}/src/data/servicesCatalog.js`));
const items = [
  ['home', 'You think it. We make it real.', 'Web, mobile, SaaS, CRM & ERP and AI automation studio'],
  ['about', 'Engineering philosophy & standards', 'Reliable, fast software with full client ownership of code and IP'],
  ['services', 'Services & solutions', 'Web apps, mobile apps, SaaS, CRM & ERP, websites, AI automations'],
  ['projects', 'Selected projects', 'Websites and digital products designed and engineered by C2B Studio'],
  ['contact', "Let's build your next product", 'Start a project or book a 30-minute strategy call'],
  ['software-company-hosur', 'Software Development Company in Hosur', 'Websites, apps, ERP & CRM and AI automations for businesses in Hosur and across India'],
  ...Object.values(SERVICES_CATALOG).map((s) => [s.id, s.heading, s.headline]),
];
// ONLY=slug,slug regenerates just those images.
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const font = pathToFileURL(`${root}/public/assets/fonts/montserrat/Montserrat-Variable.woff2`).href;
const logo = pathToFileURL(`${root}/public/assets/images/c23-studio-orange-vector-logo.png`).href;
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const [slug, title, sub] of items) {
  if (only && !only.includes(slug)) continue;
  const size = title.length > 34 ? 60 : 76;
  const html = path.join(tmp, `${slug}.html`);
  fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:M;src:url(${font});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0B0B0B;color:#fff;font-family:M,sans-serif;position:relative;overflow:hidden}
.bar{position:absolute;left:0;top:0;bottom:0;width:14px;background:#FA4501}
.glow{position:absolute;right:-180px;top:-180px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(250,69,1,.35),transparent 65%)}
.wrap{position:absolute;left:84px;right:84px;top:70px;bottom:64px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:18px;font-weight:600;letter-spacing:.28em;font-size:22px;color:#FA4501}
.top img{height:44px}
h1{font-size:${size}px;font-weight:600;line-height:1.08;letter-spacing:-.03em;max-width:980px}
p{font-size:30px;color:#a1a1aa;line-height:1.35;max-width:900px;margin-top:22px}
.foot{font-size:22px;color:#71717a;letter-spacing:.06em}
</style><div class="bar"></div><div class="glow"></div><div class="wrap"><div class="top"><img src="${logo}"></div><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div><div class="foot">c2bstudio.in</div></div>`);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630', `--screenshot=${path.join(root, 'public/assets/og', `${slug}.png`)}`, pathToFileURL(html).href], { stdio: 'ignore' });
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`wrote ${only ? only.length : items.length} images`);
