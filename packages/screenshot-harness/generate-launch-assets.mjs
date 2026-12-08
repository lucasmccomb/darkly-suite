/**
 * Generates all Chrome Web Store, landing page, lem.work portfolio,
 * and LinkedIn launch graphics from docs/demo/darkly-suite-demo.html.
 *
 * Run from packages/screenshot-harness:
 *   node generate-launch-assets.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const DEMO_FILE = path.join(ROOT, 'docs/demo/darkly-suite-demo.html');
const DEMO_URL = pathToFileURL(DEMO_FILE).href;

const CWS_DIR = path.join(ROOT, 'packages/darkly-suite/store-assets/screenshots');
const CWS_ROOT = path.join(ROOT, 'packages/darkly-suite/store-assets');
const LANDING_SHOTS = path.join(ROOT, 'packages/landing-suite/public/images/screenshots');
const GMAIL_CWS_DIR = path.join(ROOT, 'packages/gmail-darkly/store-assets/screenshots');
const PORTFOLIO_DIR = path.join(ROOT, 'docs/marketing/portfolio');
const LINKEDIN_DIR = path.join(ROOT, 'docs/marketing/linkedin');
const TMP_DIR = path.join(__dirname, 'output/launch-raw');

for (const d of [CWS_DIR, GMAIL_CWS_DIR, LANDING_SHOTS, PORTFOLIO_DIR, LINKEDIN_DIR, TMP_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}

// Clean old interim Gmail-only screenshots in CWS_DIR
for (const old of ['panel-open-dark-1280x800.jpg', 'panel-views-1280x800.jpg', 'split-view-1280x800.jpg']) {
  const p = path.join(CWS_DIR, old);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

const BRAND_ICON_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="100%" height="100%">
  <defs>
    <linearGradient id="bgG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f5c842"/><stop offset="100%" stop-color="#d4941c"/>
    </linearGradient>
    <mask id="bgM">
      <rect x="-6" y="-3" width="40" height="38" fill="white"/>
      <circle cx="12" cy="20" r="5" fill="black"/>
      <circle cx="14.5" cy="19" r="4.5" fill="white"/>
      <path d="M15.5,16.0L15.9,18.6L18.5,19.0L15.9,19.4L15.5,22.0L15.1,19.4L12.5,19.0L15.1,18.6Z" fill="black"/>
    </mask>
  </defs>
  <rect x="1" y="1" width="30" height="30" rx="7" fill="#0a0a1a"/>
  <svg viewBox="-5.25 -3 38 38" x="1" y="1" width="30" height="30">
    <path d="M5.0,5.5L5.9,9.1L9.5,10.0L5.9,10.9L5.0,14.5L4.1,10.9L0.5,10.0L4.1,9.1Z" fill="url(#bgG)"/>
    <rect x="19" y="4" width="3.8" height="24" rx="1.9" fill="url(#bgG)"/>
    <circle cx="13.5" cy="20" r="8" fill="url(#bgG)" mask="url(#bgM)"/>
  </svg>
  <rect x="1.5" y="1.5" width="29" height="29" rx="6.5" fill="none" stroke="#d4941c" stroke-width="1.3"/>
</svg>`;

function toDataUri(filePath) {
  const ext = path.extname(filePath).slice(1);
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

async function captureDemo(page, query, outPath, width = 1280, height = 800, format = 'png') {
  await page.setViewportSize({ width, height });
  await page.goto(`${DEMO_URL}?${query}&capture=1`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(180);
  if (format === 'jpg') {
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 93 });
  } else {
    await page.screenshot({ path: outPath, type: 'png' });
  }
}

async function renderHtmlCard(page, html, outPath, width, height, format = 'png') {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(120);
  if (format === 'jpg') {
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 93 });
  } else {
    await page.screenshot({ path: outPath, type: 'png' });
  }
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ deviceScaleFactor: 2 });
  const page = await context.newPage();

  console.log('1/5 Capturing raw high-res app demos...');
  const raw = {
    gmailSplit: path.join(TMP_DIR, 'gmail-split.png'),
    gmailDarkPanel: path.join(TMP_DIR, 'gmail-dark-panel.png'),
    gmailDarkClean: path.join(TMP_DIR, 'gmail-dark-clean.png'),
    gmailLightPanel: path.join(TMP_DIR, 'gmail-light-panel.png'),
    gmailMini: path.join(TMP_DIR, 'gmail-mini.png'),
    sheetsSplit: path.join(TMP_DIR, 'sheets-split.png'),
    sheetsDarkPreserve: path.join(TMP_DIR, 'sheets-dark-preserve.png'),
    sheetsDarkClean: path.join(TMP_DIR, 'sheets-dark-clean.png'),
    docsSplit: path.join(TMP_DIR, 'docs-split.png'),
    docsDarkPanel: path.join(TMP_DIR, 'docs-dark-panel.png'),
    docsDarkPreserve: path.join(TMP_DIR, 'docs-dark-preserve.png'),
    driveSplit: path.join(TMP_DIR, 'drive-split.png'),
    driveDarkPanel: path.join(TMP_DIR, 'drive-dark-panel.png'),
    driveDarkClean: path.join(TMP_DIR, 'drive-dark-clean.png'),
  };

  await captureDemo(page, 'app=gmail&view=split&panel=none', raw.gmailSplit);
  await captureDemo(page, 'app=gmail&view=dark&panel=settings&mode=sunrise-sunset', raw.gmailDarkPanel);
  await captureDemo(page, 'app=gmail&view=dark&panel=none', raw.gmailDarkClean);
  await captureDemo(page, 'app=gmail&view=light&panel=settings&mode=light', raw.gmailLightPanel);
  await captureDemo(page, 'app=gmail&view=dark&panel=mini&mode=system', raw.gmailMini);

  await captureDemo(page, 'app=sheets&view=split&panel=none', raw.sheetsSplit);
  await captureDemo(page, 'app=sheets&view=dark&panel=settings&mode=system&preserve=1', raw.sheetsDarkPreserve);
  await captureDemo(page, 'app=sheets&view=dark&panel=none&preserve=0', raw.sheetsDarkClean);

  await captureDemo(page, 'app=docs&view=split&panel=none', raw.docsSplit);
  await captureDemo(page, 'app=docs&view=dark&panel=settings&mode=schedule&preserve=0', raw.docsDarkPanel);
  await captureDemo(page, 'app=docs&view=dark&panel=settings&mode=dark&preserve=1', raw.docsDarkPreserve);

  await captureDemo(page, 'app=drive&view=split&panel=none', raw.driveSplit);
  await captureDemo(page, 'app=drive&view=dark&panel=settings&mode=sunrise-sunset', raw.driveDarkPanel);
  await captureDemo(page, 'app=drive&view=dark&panel=none', raw.driveDarkClean);

  const uri = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, toDataUri(v)]));

  // Use 1x scale factor for exact pixel dimensions on CWS/marketing outputs
  const page1x = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });

  console.log('2/5 Generating 5 Chrome Web Store screenshots (1280x800) + Marquee tile (1400x560)...');

  // Helper to wrap a demo screenshot in a crisp CWS presentation frame (1280x800)
  function cwsCardHtml({ eyebrow, title, subtitle, imgUri, chips = [] }) {
    return `<!DOCTYPE html><html><head><style>
      *{box-sizing:border-box;margin:0;padding:0}
      body{width:1280px;height:800px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
        background:radial-gradient(ellipse at 50% -10%, #1c1e42 0%, #0a0a1a 68%);color:#f8f9fa;
        display:flex;flex-direction:column;align-items:center;padding:28px 42px 0;}
      .top{text-align:center;margin-bottom:18px;width:100%}
      .eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
        color:#f5c842;background:rgba(245,200,66,.12);border:1px solid rgba(212,148,28,.35);padding:4px 12px;border-radius:999px;margin-bottom:10px}
      h1{font-size:34px;font-weight:800;letter-spacing:-.025em;line-height:1.12;margin-bottom:6px}
      .sub{font-size:16px;color:#aeb4be;font-weight:400}
      .chips{display:flex;justify-content:center;gap:10px;margin-top:10px}
      .chip{font-size:12px;font-weight:600;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#e8eaed}
      .shot-wrap{flex:1;width:100%;display:flex;align-items:flex-start;justify-content:center;overflow:hidden}
      .shot{width:1060px;border-radius:14px 14px 0 0;border:1px solid rgba(212,148,28,.45);border-bottom:none;
        box-shadow:0 20px 70px rgba(0,0,0,.7), 0 0 40px rgba(212,148,28,.16);display:block}
    </style></head><body>
      <div class="top">
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
        <div class="sub">${subtitle}</div>
        ${chips.length ? `<div class="chips">${chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>` : ''}
      </div>
      <div class="shot-wrap"><img class="shot" src="${imgUri}"/></div>
    </body></html>`;
  }

  // Shot 1: Suite Hero Split-View (all 4 apps badge + split view)
  const cws1 = path.join(CWS_DIR, '01-suite-hero-split-1280x800.jpg');
  await renderHtmlCard(page1x, cwsCardHtml({
    eyebrow: '100% Free & Open Source · GNU GPL v3.0',
    title: 'Dark Mode for Gmail, Sheets, Docs & Drive',
    subtitle: 'One lightweight extension for four Google Workspace apps — zero tracking, zero paywalls.',
    imgUri: uri.gmailSplit,
  }), cws1, 1280, 800, 'jpg');

  // Shot 2: Gmail Dark Mode + In-App Settings Sidebar
  const cws2 = path.join(CWS_DIR, '02-gmail-dark-panel-1280x800.jpg');
  await renderHtmlCard(page1x, cwsCardHtml({
    eyebrow: 'Gmail Integration',
    title: 'Native Toolbar & Sidebar Controls Inside Gmail',
    subtitle: 'OS sync, custom schedules, sunrise/sunset automation, and instant toggle with g Shift+T.',
    imgUri: uri.gmailDarkPanel,
  }), cws2, 1280, 800, 'jpg');

  // Shot 3: Sheets Dark Mode + Preserve Grid Colors + Chart Preservation
  const cws3 = path.join(CWS_DIR, '03-sheets-preserve-grid-1280x800.jpg');
  await renderHtmlCard(page1x, cwsCardHtml({
    eyebrow: 'Google Sheets',
    title: 'Grid-Aware Dark Mode + Preserve Grid Colors',
    subtitle: 'Keep cell shading, conditional formatting, and charts true-to-color while chrome stays dark.',
    imgUri: uri.sheetsDarkPreserve,
  }), cws3, 1280, 800, 'jpg');

  // Shot 4: Docs Dark Mode + Preserve Page Colors + Collaborator Cursors
  const cws4 = path.join(CWS_DIR, '04-docs-preserve-page-1280x800.jpg');
  await renderHtmlCard(page1x, cwsCardHtml({
    eyebrow: 'Google Docs',
    title: 'Dark Docs + Preserve Page Colors',
    subtitle: 'Toolbars, rulers, and menus go dark while pages keep their print-accurate colors.',
    imgUri: uri.docsDarkPreserve,
  }), cws4, 1280, 800, 'jpg');

  // Shot 5: Google Drive + All 4 Apps Overview
  const cws5 = path.join(CWS_DIR, '05-drive-and-modes-1280x800.jpg');
  await renderHtmlCard(page1x, cwsCardHtml({
    eyebrow: 'Google Drive & Smart Scheduling',
    title: 'Dark Drive + 5 Theme Modes',
    subtitle: 'File icons and folders keep their colors. Choose Dark, System, Default, Schedule, or Sunrise/Sunset.',
    imgUri: uri.driveDarkPanel,
  }), cws5, 1280, 800, 'jpg');

  // Darkly for Gmail listing: Gmail-only hero + the shared Gmail panel shot
  await renderHtmlCard(page1x, cwsCardHtml({
    eyebrow: '100% Free & Open Source · GNU GPL v3.0',
    title: 'Dark Mode for Gmail',
    subtitle: 'Inbox, threads, and compose go dark while photos, avatars, and emoji keep their colors.',
    imgUri: uri.gmailSplit,
  }), path.join(GMAIL_CWS_DIR, '01-gmail-hero-split-1280x800.jpg'), 1280, 800, 'jpg');
  fs.copyFileSync(cws2, path.join(GMAIL_CWS_DIR, '02-gmail-dark-panel-1280x800.jpg'));

  // Copy to landing-suite public screenshots
  fs.copyFileSync(cws1, path.join(LANDING_SHOTS, 'suite-split-hero.jpg'));
  fs.copyFileSync(cws2, path.join(LANDING_SHOTS, 'gmail-dark-panel.jpg'));
  fs.copyFileSync(cws3, path.join(LANDING_SHOTS, 'sheets-dark-panel.jpg'));
  fs.copyFileSync(cws4, path.join(LANDING_SHOTS, 'docs-dark-panel.jpg'));
  fs.copyFileSync(cws5, path.join(LANDING_SHOTS, 'drive-and-modes.jpg'));

  // CWS Marquee Promo Tile (1400x560)
  const marqueeHtml = `<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1400px;height:560px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
      background:radial-gradient(ellipse at 25% 50%, #1d1f44 0%, #090918 72%);color:#f8f9fa;
      display:flex;align-items:center;justify-content:space-between;padding:48px 68px;gap:48px}
    .left{width:540px;display:flex;flex-direction:column;gap:16px}
    .icon-row{display:flex;align-items:center;gap:14px}
    .icon-box{width:64px;height:64px}
    .pill{display:inline-flex;align-self:flex-start;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
      color:#f5c842;background:rgba(245,200,66,.12);border:1px solid rgba(212,148,28,.4);padding:5px 14px;border-radius:999px}
    h1{font-size:52px;font-weight:800;letter-spacing:-.03em;line-height:1.06;
      background:linear-gradient(135deg,#f5c842,#d4941c);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    p{font-size:20px;color:#c2c7d0;line-height:1.45}
    .dots{display:flex;gap:12px;margin-top:6px;font-size:14px;font-weight:600;color:#e8eaed}
    .d{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.06);padding:5px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.1)}
    .dot{width:9px;height:9px;border-radius:50%}
    .right{flex:1;position:relative;height:460px}
    .card{position:absolute;border-radius:12px;overflow:hidden;border:1px solid rgba(212,148,28,.45);box-shadow:0 18px 50px rgba(0,0,0,.65)}
    .card img{display:block;width:100%}
    .c1{width:520px;top:0;right:0;z-index:3}
    .c2{width:460px;bottom:0;left:0;z-index:4;border-color:rgba(138,180,248,.45)}
  </style></head><body>
    <div class="left">
      <span class="pill">100% Free &amp; Open Source · GPL-3.0</span>
      <div class="icon-row">
        <div class="icon-box">${BRAND_ICON_SVG}</div>
        <h1>Darkly Suite</h1>
      </div>
      <p>Carefully engineered dark mode for Gmail, Google Sheets, Google Docs &amp; Google Drive — in one extension.</p>
      <div class="dots">
        <span class="d"><span class="dot" style="background:#ea4335"></span>Gmail</span>
        <span class="d"><span class="dot" style="background:#34a853"></span>Sheets</span>
        <span class="d"><span class="dot" style="background:#4285f4"></span>Docs</span>
        <span class="d"><span class="dot" style="background:#fbbc04"></span>Drive</span>
      </div>
    </div>
    <div class="right">
      <div class="card c1"><img src="${uri.gmailDarkPanel}"/></div>
      <div class="card c2"><img src="${uri.sheetsDarkPreserve}"/></div>
    </div>
  </body></html>`;
  await renderHtmlCard(page1x, marqueeHtml, path.join(CWS_ROOT, 'marquee-promo-1400x560.png'), 1400, 560, 'png');

  console.log('3/5 Generating lem.work Portfolio Kit...');
  // 1920x1080 4-App Portfolio Hero Collage
  const portfolioHeroHtml = `<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1920px;height:1080px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
      background:radial-gradient(ellipse at 50% 0%, #1c1f45 0%, #080814 70%);color:#f8f9fa;
      display:flex;flex-direction:column;padding:48px 64px 44px;gap:28px}
    .hdr{display:flex;align-items:center;justify-content:space-between}
    .brand{display:flex;align-items:center;gap:18px}
    .ico{width:56px;height:56px}
    h1{font-size:44px;font-weight:800;letter-spacing:-.025em}
    .gold{background:linear-gradient(135deg,#f5c842,#d4941c);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    .sub{font-size:19px;color:#aeb4be;margin-top:2px}
    .meta{display:flex;gap:10px}
    .tag{font-size:14px;font-weight:600;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
    .tag--gold{color:#f5c842;background:rgba(245,200,66,.12);border-color:rgba(212,148,28,.4)}
    .grid{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:24px;min-height:0}
    .tile{position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.14);box-shadow:0 16px 46px rgba(0,0,0,.55);background:#0c0c18}
    .tile img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
    .lbl{position:absolute;bottom:14px;left:14px;display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;
      background:rgba(10,10,24,.88);border:1px solid rgba(255,255,255,.16);font-size:13px;font-weight:700;backdrop-filter:blur(8px)}
    .dot{width:9px;height:9px;border-radius:50%}
  </style></head><body>
    <div class="hdr">
      <div class="brand">
        <div class="ico">${BRAND_ICON_SVG}</div>
        <div>
          <h1><span class="gold">Darkly Suite</span> — Dark Mode for Google Workspace</h1>
          <div class="sub">Unified pnpm monorepo · Filter-inversion CSS engine · Zero telemetry · Free &amp; Open Source</div>
        </div>
      </div>
      <div class="meta">
        <span class="tag tag--gold">GNU GPL v3.0</span>
        <span class="tag">Chrome MV3</span>
        <span class="tag">4 Google Apps</span>
      </div>
    </div>
    <div class="grid">
      <div class="tile"><img src="${uri.gmailDarkPanel}"/><span class="lbl"><span class="dot" style="background:#ea4335"></span>Gmail + Native Settings Sidebar</span></div>
      <div class="tile"><img src="${uri.sheetsDarkPreserve}"/><span class="lbl"><span class="dot" style="background:#34a853"></span>Sheets + Preserve Grid Colors</span></div>
      <div class="tile"><img src="${uri.docsDarkPanel}"/><span class="lbl"><span class="dot" style="background:#4285f4"></span>Docs + Preserve Page Colors</span></div>
      <div class="tile"><img src="${uri.driveDarkPanel}"/><span class="lbl"><span class="dot" style="background:#fbbc04"></span>Drive + Icon Preservation</span></div>
    </div>
  </body></html>`;
  await renderHtmlCard(page1x, portfolioHeroHtml, path.join(PORTFOLIO_DIR, 'hero-1920x1080.png'), 1920, 1080, 'png');

  // Before/After split views for all 4 apps in portfolio
  await sharp(raw.gmailSplit).resize(1280, 800).jpeg({ quality: 92 }).toFile(path.join(PORTFOLIO_DIR, 'before-after-gmail.jpg'));
  await sharp(raw.sheetsSplit).resize(1280, 800).jpeg({ quality: 92 }).toFile(path.join(PORTFOLIO_DIR, 'before-after-sheets.jpg'));
  await sharp(raw.docsSplit).resize(1280, 800).jpeg({ quality: 92 }).toFile(path.join(PORTFOLIO_DIR, 'before-after-docs.jpg'));
  await sharp(raw.driveSplit).resize(1280, 800).jpeg({ quality: 92 }).toFile(path.join(PORTFOLIO_DIR, 'before-after-drive.jpg'));

  // Widget showcase (Dark Sidebar + Light Sidebar + Mini Panel + Docs Modal)
  const widgetHtml = `<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1600px;height:900px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
      background:radial-gradient(ellipse at 50% 0%, #1b1e40 0%, #090916 74%);color:#f8f9fa;
      display:flex;flex-direction:column;padding:40px 52px;gap:24px}
    .hdr{text-align:center}
    h1{font-size:36px;font-weight:800;letter-spacing:-.025em;margin-bottom:6px}
    p{font-size:17px;color:#aeb4be}
    .grid{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:24px;min-height:0}
    .panel{border-radius:14px;overflow:hidden;border:1px solid rgba(212,148,28,.4);box-shadow:0 16px 46px rgba(0,0,0,.55);position:relative}
    .panel img{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
    .cap{position:absolute;bottom:12px;left:12px;background:rgba(10,10,24,.88);border:1px solid rgba(255,255,255,.15);
      padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700}
  </style></head><body>
    <div class="hdr">
      <h1>In-App Widgets Across Light &amp; Dark Modes</h1>
      <p>Shared React UI built once in @darkly/core — adapts seamlessly to InboxSDK sidebars, quick mini-panels, and centered modals.</p>
    </div>
    <div class="grid">
      <div class="panel"><img src="${uri.gmailMini}"/><span class="cap">Toolbar Mini Control Panel (Dark)</span></div>
      <div class="panel"><img src="${uri.gmailLightPanel}"/><span class="cap">In-App Settings Sidebar (Light)</span></div>
      <div class="panel"><img src="${uri.sheetsDarkPreserve}"/><span class="cap">Centered Settings Modal + Preserve Grid Colors</span></div>
      <div class="panel"><img src="${uri.docsDarkPreserve}"/><span class="cap">Docs Settings Modal + Preserve Page Colors</span></div>
    </div>
  </body></html>`;
  await renderHtmlCard(page1x, widgetHtml, path.join(PORTFOLIO_DIR, 'widget-showcase.jpg'), 1600, 900, 'jpg');

  console.log('4/5 Generating LinkedIn Hero (1200x627) + 6-Slide Carousel (1080x1350) + PDF...');

  // LinkedIn single-image hero (1200x627)
  const liHeroHtml = `<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{width:1200px;height:627px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
      background:radial-gradient(ellipse at 20% 20%, #1d2048 0%, #080814 72%);color:#f8f9fa;
      display:flex;align-items:center;padding:44px 52px;gap:38px}
    .left{width:460px;display:flex;flex-direction:column;gap:14px}
    .pill{display:inline-flex;align-self:flex-start;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
      color:#f5c842;background:rgba(245,200,66,.12);border:1px solid rgba(212,148,28,.4);padding:5px 13px;border-radius:999px}
    h1{font-size:42px;font-weight:800;line-height:1.1;letter-spacing:-.025em}
    .gold{background:linear-gradient(135deg,#f5c842,#d4941c);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    p{font-size:17px;color:#b8bec9;line-height:1.5}
    .apps{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
    .a{font-size:13px;font-weight:600;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}
    .right{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .t{border-radius:10px;overflow:hidden;border:1px solid rgba(212,148,28,.4);box-shadow:0 12px 32px rgba(0,0,0,.55)}
    .t img{display:block;width:100%;height:240px;object-fit:cover;object-position:top center}
  </style></head><body>
    <div class="left">
      <span class="pill">Open Source · GNU GPL v3.0</span>
      <h1>I open-sourced <span class="gold">Darkly Suite</span></h1>
      <p>Free dark mode for Gmail, Google Sheets, Google Docs &amp; Google Drive — with OS sync, sunset scheduling, and zero tracking.</p>
      <div class="apps">
        <span class="a">Gmail</span><span class="a">Sheets</span><span class="a">Docs</span><span class="a">Drive</span><span class="a">Chrome MV3</span>
      </div>
    </div>
    <div class="right">
      <div class="t"><img src="${uri.gmailDarkPanel}"/></div>
      <div class="t"><img src="${uri.sheetsDarkPreserve}"/></div>
      <div class="t"><img src="${uri.docsDarkPanel}"/></div>
      <div class="t"><img src="${uri.driveDarkPanel}"/></div>
    </div>
  </body></html>`;
  await renderHtmlCard(page1x, liHeroHtml, path.join(LINKEDIN_DIR, 'linkedin-hero-1200x627.png'), 1200, 627, 'png');

  // 6-Slide 1080x1350 LinkedIn Carousel
  const slides = [
    {
      num: '01 / 06',
      file: 'slide-01-cover.png',
      eyebrow: 'Open Source Launch · Chrome Web Store',
      title: 'I built a dark mode suite for Google Workspace — and open-sourced all of it.',
      body: 'Gmail, Sheets, Docs, and Drive in one free Chrome extension. Zero paywalls, zero accounts, zero tracking.',
      img: uri.gmailSplit,
      footer: 'Swipe to see all 4 apps & how it works →',
    },
    {
      num: '02 / 06',
      file: 'slide-02-gmail.png',
      eyebrow: 'App 1 of 4 · Gmail',
      title: 'Native controls right inside your inbox',
      body: 'Built with InboxSDK so the toggle button and settings sidebar feel native to Gmail. Avatars, photos, and emojis keep their true colors.',
      img: uri.gmailDarkPanel,
      footer: 'Instant toggle: g then Shift+T',
    },
    {
      num: '03 / 06',
      file: 'slide-03-sheets.png',
      eyebrow: 'App 2 of 4 · Google Sheets',
      title: 'Preserve Grid Colors & True-Color Charts',
      body: 'Darken the entire Sheets interface while optionally keeping cells, conditional formatting, and charts in their original colors.',
      img: uri.sheetsDarkPreserve,
      footer: 'Works across frozen panes & formula bar',
    },
    {
      num: '04 / 06',
      file: 'slide-04-docs.png',
      eyebrow: 'App 3 of 4 · Google Docs',
      title: 'Kix Canvas Dark Mode + Preserve Page Colors',
      body: 'Write comfortably at night or flip Preserve Page Colors ON to review print-accurate light pages inside a dark editor.',
      img: uri.docsDarkPanel,
      footer: 'Collaborator cursors & comments stay crystal clear',
    },
    {
      num: '05 / 06',
      file: 'slide-05-drive.png',
      eyebrow: 'App 4 of 4 · Google Drive + Architecture',
      title: '1 Monorepo, 4 Google Apps, 3 Prefix Strategies',
      body: 'GPU-accelerated filter inversion + targeted re-inversion replaced 1,000+ fragile CSS selectors. Shared @darkly/core powers every app.',
      img: uri.driveDarkPanel,
      footer: 'TypeScript · React · Webpack · Chrome MV3',
    },
    {
      num: '06 / 06',
      file: 'slide-06-cta.png',
      eyebrow: '100% Free Forever · GNU GPL v3.0',
      title: 'Try Darkly Suite or explore the code',
      body: 'Install free from the Chrome Web Store, play with the interactive demo on lem.work, or star the open-source monorepo on GitHub.',
      img: uri.docsDarkPreserve,
      footer: 'github.com/lucasmccomb/darkly-suite · darklysuite.com',
    },
  ];

  function slideBodyHtml(s) {
    return `
      <div class="slide">
        <div class="s-top">
          <div class="s-brand">
            <div class="s-ico">${BRAND_ICON_SVG}</div>
            <span>Darkly Suite</span>
          </div>
          <span class="s-num">${s.num}</span>
        </div>
        <div class="s-copy">
          <div class="s-eye">${s.eyebrow}</div>
          <h1>${s.title}</h1>
          <p>${s.body}</p>
        </div>
        <div class="s-img-wrap">
          <img src="${s.img}"/>
        </div>
        <div class="s-foot">${s.footer}</div>
      </div>`;
  }

  const slideBaseCss = `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#080814;color:#f8f9fa}
    .slide{width:1080px;height:1350px;padding:56px 60px;display:flex;flex-direction:column;gap:28px;
      background:radial-gradient(ellipse at 50% 0%, #1c1f46 0%, #080814 70%);page-break-after:always;overflow:hidden}
    .s-top{display:flex;align-items:center;justify-content:space-between}
    .s-brand{display:flex;align-items:center;gap:12px;font-size:20px;font-weight:700;color:#e8eaed}
    .s-ico{width:38px;height:38px}
    .s-num{font-size:15px;font-weight:700;color:#9aa0a6;letter-spacing:.08em}
    .s-eye{display:inline-flex;font-size:14px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;
      color:#f5c842;background:rgba(245,200,66,.12);border:1px solid rgba(212,148,28,.4);padding:6px 16px;border-radius:999px;margin-bottom:18px}
    h1{font-size:48px;font-weight:800;line-height:1.12;letter-spacing:-.025em;margin-bottom:16px}
    p{font-size:22px;color:#c2c7d0;line-height:1.5}
    .s-img-wrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
    .s-img-wrap img{width:100%;height:auto;max-height:100%;object-fit:contain;border-radius:16px;
      border:2px solid rgba(212,148,28,.45);box-shadow:0 20px 60px rgba(0,0,0,.65)}
    .s-foot{text-align:center;font-size:18px;font-weight:700;color:#f5c842;padding-top:6px}
  `;

  for (const s of slides) {
    const html = `<!DOCTYPE html><html><head><style>${slideBaseCss}</style></head><body>${slideBodyHtml(s)}</body></html>`;
    await renderHtmlCard(page1x, html, path.join(LINKEDIN_DIR, s.file), 1080, 1350, 'png');
  }

  // Combined 6-page LinkedIn Carousel PDF
  const pdfHtml = `<!DOCTYPE html><html><head><style>@page{size:1080px 1350px;margin:0}${slideBaseCss}</style></head><body>${slides.map(slideBodyHtml).join('')}</body></html>`;
  await page1x.setViewportSize({ width: 1080, height: 1350 });
  await page1x.setContent(pdfHtml, { waitUntil: 'load' });
  await page1x.waitForTimeout(150);
  await page1x.pdf({
    path: path.join(LINKEDIN_DIR, 'darkly-suite-linkedin-carousel.pdf'),
    width: '1080px',
    height: '1350px',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  await browser.close();
  console.log('5/5 Done! All CWS, landing, portfolio, and LinkedIn visual assets generated.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
