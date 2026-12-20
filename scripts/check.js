// Pemeriksaan statis: sintaks JS, tautan antarhalaman, rahasia, struktur soal
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'); let err = 0; const bad = m => { console.error('GAGAL:', m); err++; };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);
const files = walk(root);
files.filter(f => f.endsWith('.js')).forEach(f => { try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }); } catch (e) { bad('Sintaks ' + f + ': ' + e.message); } });
files.filter(f => f.endsWith('.html')).forEach(f => {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/(?:href|src)="(?!https?:|#|mailto:)([^"]+)"/g)) if (!fs.existsSync(path.join(root, m[1].split('#')[0]))) bad(path.basename(f) + ' tautan rusak: ' + m[1]);
});
files.filter(f => /\.(js|html|md|sql|json)$/.test(f) && !f.endsWith('check.js')).forEach(f => { if (/sb_secret_|service_role/i.test(fs.readFileSync(f, 'utf8'))) bad('Kemungkinan secret key di ' + f); });
const q = JSON.parse(fs.readFileSync(path.join(root, 'data/questions.json'), 'utf8')).questions;
q.forEach(x => { if (x.options.length !== 4 || x.answer < 0 || x.answer > 3) bad('Soal rusak ' + x.id); });
console.log(q.length + ' soal diperiksa, ' + files.length + ' file.'); process.exit(err ? 1 : 0);
