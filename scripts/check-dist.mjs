import fs from 'node:fs'; import path from 'node:path';
const D='dist'; const files=[]; (function w(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name); f.isDirectory()?w(p):files.push(p)}})(D);
const html=files.filter(f=>f.endsWith('.html'));
let amz=0,bad=0,broken=new Set(),noTag=[];
const exists=(u)=>{u=u.split('#')[0].split('?')[0]; if(!u) return true; let p=path.join(D,decodeURIComponent(u)); if(fs.existsSync(p)&&fs.statSync(p).isFile()) return true; if(fs.existsSync(path.join(p,'index.html'))) return true; return false};
for(const f of html){const s=fs.readFileSync(f,'utf8');
 for(const m of s.matchAll(/href="([^"]+)"/g)){const h=m[1];
  if(/amazon\.co\.jp/.test(h)){amz++; if(!h.includes('tag=moshimosonae-22')) noTag.push(f+' '+h)}
  else if(h.startsWith('/')&&!h.startsWith('//')){ if(!exists(h)) broken.add(f+' -> '+h)}}
 for(const m of s.matchAll(/(?:src)="(\/[^"]+)"/g)){ if(!exists(m[1])) broken.add(f+' src-> '+m[1])}
 for(const m of s.matchAll(/content="(https:\/\/moshimosonae\.com\/[^"]+)"/g)){ const u=m[1].replace('https://moshimosonae.com',''); if(!exists(u)) broken.add(f+' meta-> '+u)}
}
console.log('html',html.length,'amazon links',amz,'untagged',noTag.length,'broken',broken.size); console.log([...broken].slice(0,15).join('\n')); console.log(noTag.slice(0,5).join('\n'));
const pb=fs.readFileSync(D+'/power-simulator/index.html','utf8'); console.log('FAQPage in power-sim:',pb.includes('FAQPage'), 'canonical', (pb.match(/rel="canonical" href="([^"]+)"/)||[])[1], 'GA', pb.includes('G-6B33CQJ4P5'));
for (const p of ['/','/guides/','/calculator/','/gear/best-portable-power-stations/']) { const s=fs.readFileSync(D+p+'index.html','utf8'); console.log(p,'->power-simulator link:',s.includes('href="/power-simulator/"')); }
