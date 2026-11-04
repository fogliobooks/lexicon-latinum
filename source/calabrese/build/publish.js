// Build pages/ (the deployable site) from web/ with a build stamp, and dist/index.html (single-file artifact bundle).
const fs = require('fs'), path = require('path');
const BUILD = new Date().toISOString().slice(0, 16).replace('T', '.').replace(':', '');
const ROOT = path.join(__dirname, '..'); const W = path.join(ROOT, 'web'); const OUT = path.join(ROOT, 'pages'); const D = path.join(ROOT, 'dist');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(D, { recursive: true });
const copyDir = (s, d) => { fs.mkdirSync(d, { recursive: true }); for (const f of fs.readdirSync(s)) { const sp = path.join(s, f), dp = path.join(d, f); if (fs.statSync(sp).isDirectory()) copyDir(sp, dp); else if (/\.(js|html|css|webmanifest)$/.test(f) && !f.endsWith('.core.js')) fs.writeFileSync(dp, fs.readFileSync(sp, 'utf8').replace(/__BUILD__/g, BUILD)); else if (!f.endsWith('.core.js')) fs.copyFileSync(sp, dp); } };
copyDir(W, OUT); fs.rmSync(path.join(OUT, 'app.core.js'), { force: true });
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify({ build: BUILD }));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
// single-file bundle
const read = f => fs.readFileSync(path.join(W, f), 'utf8');
const html = read('index.html'); const body = html.split('<body>')[1].split('<script')[0];
const scripts = ['cal-morph.js', 'i18n.js', 'content/core-vocab.js', 'content/packs.js', 'content/grammar.js', 'content/reader.js', 'content/art.js', 'content/games.js', 'content/nexus.js', 'content/grammar-it.js', 'content/packs-it.js', 'content/reader-it.js', 'content/history.js', 'app.js'].map(f => read(f).replace(/<\/script/g, '<\\/script').replace(/__BUILD__/g, BUILD)).join('\n;\n');
const icon = fs.readFileSync(path.join(W, 'icon-192.png')).toString('base64');
fs.writeFileSync(path.join(D, 'index.html'), `<title>Lessico Calabrese</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cinzel:wght@400;600;700&family=IM+Fell+English:ital@0;1&display=swap">\n<meta name="description" content="Dictionary of the Calabrian dialects with conjugations, grammar, reader and games.">\n<link rel="icon" href="data:image/png;base64,${icon}">\n<style>\n${read('style.css')}\n</style>\n${body}\n<script>window.LX_EMBEDDED = true;</script>\n<script>\n${scripts}\n</script>\n`);
let n = 0, bytes = 0; const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else { n++; bytes += fs.statSync(p).size; } } }; walk(OUT);
console.log('pages:', n, 'files', (bytes / 1048576).toFixed(1), 'MB; dist/index.html', (fs.statSync(path.join(D, 'index.html')).size / 1024 | 0), 'KB; build', BUILD);
