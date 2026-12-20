// Validasi bank soal & tulis data/questions.json (opsi diacak deterministik, jawaban benar diberi indeks)
const fs = require('fs'), path = require('path');
const bank = require('./bank.js');
const CATS = bank.CATS, DIFF = { m: 'Mudah', s: 'Sedang', k: 'Sulit' };
let seed = 20261220; const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
const seen = new Set(), out = [];
bank.rows.forEach((r, i) => {
  const [c, d, q, a, w1, w2, w3, ex, src] = r;
  const opts = [a, w1, w2, w3];
  if (new Set(opts).size !== 4) throw new Error('Opsi duplikat pada soal ' + (i + 1));
  if (seen.has(q)) throw new Error('Soal duplikat: ' + q); seen.add(q);
  if (!CATS[c - 1] || !DIFF[d]) throw new Error('Kategori/tingkat salah pada soal ' + (i + 1));
  const idx = [0, 1, 2, 3]; for (let j = 3; j > 0; j--) { const k = Math.floor(rnd() * (j + 1)); [idx[j], idx[k]] = [idx[k], idx[j]]; }
  out.push({ id: 'Q' + String(i + 1).padStart(4, '0'), category: CATS[c - 1], difficulty: DIFF[d], question: q,
    options: idx.map(j => opts[j]), answer: idx.indexOf(0), explanation: ex, source: src || 'BPIP; ANRI; UUD 1945' });
});
fs.writeFileSync(path.join(__dirname, '../data/questions.json'), JSON.stringify({ categories: CATS, questions: out }, null, 1));
console.log('OK: ' + out.length + ' soal ditulis ke data/questions.json');
