window.PD = window.PD || {};
PD.fisherYates = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
PD.loadQuestions = async () => { const r = await fetch('data/questions.json'); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
// opts: {category:'' | nama, difficulty:'' | nama, count: number | 0 (semua)}
PD.buildSession = (all, o) => {
  let pool = all.filter(q => (!o.category || q.category === o.category) && (!o.difficulty || q.difficulty === o.difficulty));
  const avail = pool.length, want = o.count || avail; let note = '';
  if (!avail) return { list: [], note: 'Tidak ada soal untuk kombinasi ini.' };
  if (want > avail) note = 'Hanya tersedia ' + avail + ' soal untuk pilihan ini (diminta ' + want + '). Kuis memakai ' + avail + ' soal.';
  const n = Math.min(want, avail);
  if (o.category) return { list: PD.fisherYates(pool).slice(0, n), note };
  const g = {}; PD.fisherYates(pool).forEach(q => (g[q.category] = g[q.category] || []).push(q));
  const keys = PD.fisherYates(Object.keys(g)), out = [];
  while (out.length < n) keys.forEach(k => { if (out.length < n && g[k].length) out.push(g[k].pop()); });
  return { list: PD.fisherYates(out), note };
};
