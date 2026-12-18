import { chromium } from 'playwright';
const BASE = process.argv[2]; const SHOT = process.argv[3] || '';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const guides = ['rolling-stock-food','mansion-earthquake-prep','baby-disaster-kit','pet-disaster-prep','senior-disaster-prep','typhoon-flood-hazard-map','winter-blackout-heating','everyday-carry-bousai-pouch'];
const pages = ['/', '/guides/', '/gear/', ...guides.map(s => '/guides/' + s + '/'), '/gear/solar-panel/', '/gear/first-aid-kit/', '/disclosure/'];
let bad = 0;
for (const [w,h] of [[390,844],[1280,800]]) for (const u of pages) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
  const resp = await p.goto(BASE + u, { waitUntil: 'networkidle' });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const hh = await p.evaluate(() => Math.round(document.querySelector('.site-head').getBoundingClientRect().height));
  await p.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));} window.scrollTo(0,0); }); await p.waitForTimeout(500);
  const imgs = await p.evaluate(() => [...document.images].filter(i => !i.complete || i.naturalWidth === 0).length);
  const az = await p.evaluate(() => [...document.querySelectorAll('a[href*="amazon.co.jp"]')].filter(a => !a.href.includes('tag=moshimosonae-22')).length);
  if (ov > 0 || errs.length || resp.status() !== 200 || imgs || az) bad++;
  console.log(w, u, resp.status(), 'overflow', ov, 'header', hh, 'errors', errs.length, errs.slice(0,2).join('|'), 'brokenimg', imgs, 'untagged', az);
  if (SHOT && w === 1280 && u === '/guides/winter-blackout-heating/') { const cb = await p.$('#ms-cb [data-c="1"]'); if (cb) await cb.click(); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500); await p.screenshot({ path: SHOT + 'live-wave6-guide-desktop.png' }); }
  if (SHOT && w === 390 && u === '/guides/') { const cb = await p.$('#ms-cb [data-c="1"]'); if (cb) await cb.click(); await p.waitForTimeout(300); await p.screenshot({ path: SHOT + 'live-wave6-guides-mobile.png' }); }
  await p.close();
}
console.log('BAD', bad);
await b.close();
