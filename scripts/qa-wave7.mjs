import { chromium } from 'playwright';
const BASE=process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const pages=['/','/guides/','/gear/','/checklists/','/calculator/','/power-simulator/','/gear/flashlight-lantern/','/gear/furniture-earthquake-stopper/','/gear/best-portable-power-stations/','/guides/fridge-food-safety-blackout/','/guides/evacuation-shelter-vs-home/','/guides/mansion-earthquake-prep/','/guides/pet-disaster-prep/','/guides/typhoon-flood-hazard-map/','/guides/portable-power/'];
let bad=0;
for (const [w,h] of [[390,844],[1280,800]]) for (const u of pages) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(String(e)));
  const resp = await p.goto(BASE+u,{waitUntil:'networkidle'});
  const ov = await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
  const hh = await p.evaluate(()=>Math.round(document.querySelector('.site-head').getBoundingClientRect().height));
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,50));}window.scrollTo(0,0)}); await p.waitForTimeout(300);
  const imgs = await p.evaluate(()=>[...document.images].filter(i=>!i.complete||i.naturalWidth===0).length);
  const az = await p.evaluate(()=>[...document.querySelectorAll('a[href*="amazon.co.jp"]')].filter(a=>!a.href.includes('tag=moshimosonae-22')).length);
  if (ov>0||errs.length||resp.status()!==200||imgs||az) bad++;
  console.log(w,u,resp.status(),'ov',ov,'hdr',hh,'err',errs.length,errs.slice(0,2).join('|'),'img',imgs,'untag',az);
  if (process.argv[3] && u==='/power-simulator/') { const rj = await p.$('#ms-cb button:has-text("拒否")'); if (rj) await rj.click(); await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(300); await p.screenshot({ path: process.argv[3]+(w===1280?'live-wave7-power-sim-desktop.png':'live-wave7-power-sim-mobile.png') }); }
  await p.close();
}
console.log('BAD',bad); await b.close();