(function () {
  const box = document.getElementById('quiz'); let DB, S;
  const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const pred = p => p >= 90 ? 'Sangat baik' : p >= 75 ? 'Baik' : p >= 60 ? 'Cukup' : 'Perlu belajar lagi';
  function setup() {
    clearInterval(S && S.tm); S = null;
    const h = PD.store.get('quizHistory', []);
    box.innerHTML = '<p class="muted">Bank soal: ' + DB.questions.length + ' soal. Soal dan urutannya diacak setiap sesi.</p><div class="card"><div class="row"><div><label for="c">Kategori</label><select id="c"><option value="">Semua (seimbang)</option>' + DB.categories.map(c => '<option>' + PD.esc(c) + '</option>').join('') + '</select></div>' +
      '<div><label for="d">Tingkat</label><select id="d"><option value="">Semua</option><option>Mudah</option><option>Sedang</option><option>Sulit</option></select></div>' +
      '<div><label for="n">Jumlah soal</label><select id="n"><option>10</option><option>20</option><option>50</option><option>100</option><option value="0">Latihan bebas (semua)</option></select></div></div>' +
      '<p><label><input type="checkbox" id="t" style="width:auto"> Tampilkan timer</label></p><button class="btn" id="go">Mulai kuis</button><div id="note"></div></div>' +
      '<h2 style="margin-top:32px">Riwayat kuis</h2>' + (h.length ? h.slice().reverse().slice(0, 10).map(x => '<div class="cm"><strong>' + x.score + '</strong> · ' + x.ok + '/' + x.total + ' benar · ' + PD.esc(x.cat) + ' · ' + PD.esc(x.date) + '</div>').join('') + '<button class="btn o" id="clr" style="margin-top:12px">Hapus riwayat</button>' : '<p class="msg info">Belum ada riwayat. Mulai kuis pertama Anda.</p>');
    const clr = document.getElementById('clr'); if (clr) clr.onclick = () => { if (confirm('Hapus semua riwayat kuis di perangkat ini?')) { PD.store.set('quizHistory', []); setup(); } };
    document.getElementById('go').onclick = () => {
      const o = { category: c.value, difficulty: d.value, count: +n.value }, r = PD.buildSession(DB.questions, o);
      if (!r.list.length) return document.getElementById('note').innerHTML = '<div class="msg err">' + r.note + '</div>';
      S = { list: r.list, ans: r.list.map(() => null), i: 0, t0: Date.now(), timer: t.checked, cat: o.category || 'Semua kategori', note: r.note };
      S.tm = setInterval(() => { const e = document.getElementById('tm'); if (e) e.textContent = mmss(Math.floor((Date.now() - S.t0) / 1000)); }, 1000); show();
    };
  }
  function show() {
    const q = S.list[S.i], a = S.ans[S.i], done = S.ans.filter(x => x !== null).length;
    box.innerHTML = (S.note ? '<div class="msg info">' + S.note + '</div>' : '') + '<div class="row" style="justify-content:space-between"><span>Soal ' + (S.i + 1) + ' dari ' + S.list.length + ' · <span class="tag">' + PD.esc(q.category) + '</span> <span class="tag">' + q.difficulty + '</span></span>' + (S.timer ? '<strong id="tm">0:00</strong>' : '') + '</div>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + S.list.length + '" aria-valuenow="' + done + '" style="margin:10px 0"><i style="width:' + done / S.list.length * 100 + '%"></i></div><h2 style="font-size:1.3rem">' + PD.esc(q.question) + '</h2>' +
      q.options.map((o, k) => '<button class="opt" data-k="' + k + '" aria-pressed="' + (a === k) + '">' + PD.esc(o) + '</button>').join('') +
      '<div class="row" style="margin-top:14px"><button class="btn o" id="pv"' + (S.i ? '' : ' disabled') + '>← Sebelumnya</button><button class="btn o" id="nx"' + (S.i < S.list.length - 1 ? '' : ' disabled') + '>Berikutnya →</button><button class="btn" id="fin">Akhiri kuis</button></div>' +
      '<div class="qnav">' + S.list.map((_, k) => '<button data-g="' + k + '" class="' + (S.ans[k] !== null ? 'a ' : '') + (k === S.i ? 'c' : '') + '" aria-label="Ke soal ' + (k + 1) + '">' + (k + 1) + '</button>').join('') + '</div>';
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => { S.ans[S.i] = +b.dataset.k; show(); });
    box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { S.i = +b.dataset.g; show(); });
    pv.onclick = () => { S.i--; show(); }; nx.onclick = () => { S.i++; show(); };
    fin.onclick = () => { const left = S.list.length - done; if (confirm(left ? left + ' soal belum dijawab. Akhiri kuis sekarang?' : 'Akhiri kuis dan lihat hasil?')) finish(); };
  }
  function finish() {
    clearInterval(S.tm); const dur = Math.round((Date.now() - S.t0) / 1000), total = S.list.length, ok = S.list.filter((q, k) => S.ans[k] === q.answer).length;
    const answered = S.ans.filter(x => x !== null).length, score = Math.round(ok / total * 100);
    const h = PD.store.get('quizHistory', []); h.push({ score, ok, total, cat: S.cat, dur, date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) }); PD.store.set('quizHistory', h.slice(-50));
    box.innerHTML = '<div class="card stat"><b>' + score + '</b>' + pred(score) + '</div><p>Benar <strong>' + ok + '</strong> · Salah <strong>' + (answered - ok) + '</strong> · Tidak dijawab <strong>' + (total - answered) + '</strong> · Persentase ' + score + '% · Durasi ' + mmss(dur) + '</p><div class="row"><button class="btn" id="again">Kuis baru</button></div><h2 style="margin-top:28px">Pembahasan</h2>' +
      S.list.map((q, k) => { const u = S.ans[k]; return '<div class="rev"><p><strong>' + (k + 1) + '. ' + PD.esc(q.question) + '</strong></p>' + q.options.map((o, j) => '<div class="opt ' + (j === q.answer ? 'ok' : j === u ? 'no' : '') + '">' + PD.esc(o) + (j === q.answer ? ' ✓ (benar)' : '') + (j === u && j !== q.answer ? ' ✗ (jawaban Anda)' : '') + '</div>').join('') + (u === null ? '<p class="muted">Tidak dijawab.</p>' : '') + '<p>' + PD.esc(q.explanation) + '</p><small class="muted">Sumber: ' + PD.esc(q.source) + ' · ' + q.id + '</small></div>'; }).join('');
    again.onclick = setup;
  }
  PD.loadQuestions().then(d => { DB = d; setup(); }).catch(() => box.innerHTML = '<div class="msg err">Bank soal gagal dimuat. Buka situs lewat server (npm run dev) atau GitHub Pages, bukan langsung dari file.</div>');
})();
