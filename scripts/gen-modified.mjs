// Build-time: true publish/modify dates per route from git history of the CONTENT source files.
// Uncommitted content changes count as today. Layout-only changes are not counted.
import { execSync } from 'node:child_process';
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const sh = (c) => { try { return execSync(c, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
const today = new Intl.DateTimeFormat('sv-SE').format(new Date()) // box-local, same clock as git %cs;
function dates(files) {
  let mod = '', pub = '';
  for (const f of files) {
    const dirty = sh('git status --porcelain -- "' + f + '"');
    const m = dirty ? today : sh('git log -1 --format=%cs -- "' + f + '"');
    const p = sh('git log --diff-filter=A --format=%cs -- "' + f + '"').split('\n').filter(Boolean).pop() || m;
    if (m && m > mod) mod = m;
    if (p && (!pub || p < pub)) pub = p;
  }
  return { pub: pub || today, mod: mod || today };
}
const out = {};
function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { if (!n.startsWith('[')) walk(p); continue; }
    if (!n.endsWith('.astro')) continue;
    const rel = relative(join(root, 'src/pages'), p).replace(/\\/g, '/');
    if (rel === '404.astro') continue;
    const route = '/' + rel.replace(/index\.astro$/, '').replace(/\.astro$/, '/');
    out[route] = dates([relative(root, p)]);
  }
}
walk(join(root, 'src/pages'));
// Guides whose visible 'sources' block comes from src/data/sources.ts also change when that file changes.
const srcTxt = (await import('node:fs')).readFileSync(join(root, 'src/data/sources.ts'), 'utf8');
// Only the lines that matter for each guide count: its GUIDE_SOURCES line and the SRC entries it uses (editing another guide's sources must not re-date this one).
const esc = (x) => x.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
function lineDate(file, re) {
  const dirty = sh('git diff -U0 HEAD -- "' + file + '"').split('\n').filter((l) => /^[+-][^+-]/.test(l)).some((l) => new RegExp(re).test(l.slice(1)));
  return dirty ? today : sh('git log -1 --format=%cs -G "' + re.replace(/"/g, '\\"') + '" -- "' + file + '"');
}
for (const m of srcTxt.matchAll(/^ '([a-z0-9-]+)': \[([^\]]*)\]/gm)) {
  const r = '/guides/' + m[1] + '/'; if (!out[r]) continue;
  const keys = [...m[2].matchAll(/"([A-Za-z0-9]+)"/g)].map((k) => k[1]);
  const ds = [lineDate('src/data/sources.ts', "^ '" + esc(m[1]) + "': \\["), ...keys.map((k) => lineDate('src/data/sources.ts', '^ ' + esc(k) + ': \\{'))].filter(Boolean);
  for (const d of ds) if (d > out[r].mod) out[r] = { ...out[r], mod: d };
}
// Dynamic routes: their content lives in data files.
const src = (await import('node:fs')).readFileSync;
const pb = src(join(root, 'src/data/playbooks.ts'), 'utf8').match(/slug: '([a-z0-9-]+)'/g) || [];
const pbd = dates(['src/data/playbooks.ts']);
for (const m of pb) out['/playbooks/' + m.slice(7, -1) + '/'] = pbd;
const gearFiles = ['src/data/gear.ts', 'src/data/wave7.ts'];
const gtxt = gearFiles.slice(0, 2).map((f) => src(join(root, f), 'utf8')).join('\n');
const gearSlugs = [...gtxt.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
for (const s of gearSlugs) {
  const inW7 = src(join(root, 'src/data/wave7.ts'), 'utf8').includes("slug: '" + s + "'");
  const gf = inW7 ? 'src/data/wave7.ts' : 'src/data/gear.ts';
  // Date each comparison by the git history of its own block, not the whole shared file.
  const base = dates([gf]);
  const dirty = sh('git status --porcelain -- "' + gf + '"');
  const own = dirty ? today : sh('git log -1 --format=%cs --no-patch -L "/slug: \x27' + s + '\x27/,/^ },/:' + gf + '"');
  out['/gear/' + s + '/'] = { pub: base.pub, mod: own || base.mod };
}
// The gear hub lists every GEAR item, so it changes whenever the shared gear files change.
if (out['/gear/']) out['/gear/'] = dates(['src/pages/gear/index.astro', ...gearFiles, 'src/data/products.ts']);
writeFileSync(join(root, 'src/data/modified.json'), JSON.stringify(out, null, 1) + '\n');
console.log('modified.json: ' + Object.keys(out).length + ' routes');
