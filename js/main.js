window.PD = window.PD || {};
PD.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
PD.SILA = [
  { n: 1, t: 'Ketuhanan Yang Maha Esa', l: 'Bintang' }, { n: 2, t: 'Kemanusiaan yang adil dan beradab', l: 'Rantai' },
  { n: 3, t: 'Persatuan Indonesia', l: 'Pohon beringin' }, { n: 4, t: 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan', l: 'Kepala banteng' },
  { n: 5, t: 'Keadilan sosial bagi seluruh rakyat Indonesia', l: 'Padi dan kapas' }];
(function () {
  const pages = [['index.html', 'Beranda'], ['sejarah.html', 'Sejarah'], ['materi.html', 'Materi'], ['tokoh.html', 'Tokoh'], ['kuis.html', 'Kuis']];
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.getElementById('site-header').innerHTML = '<header class="nav"><div class="wrap"><a class="logo" href="index.html"><img src="assets/icons/favicon.svg" width="28" height="28" alt="">Pancasila Digital</a>' +
    '<button class="burger" id="burger" aria-expanded="false" aria-controls="menu" aria-label="Buka menu">Menu</button><nav aria-label="Utama"><ul id="menu">' +
    pages.map(p => '<li><a class="l" href="' + p[0] + '"' + (p[0] === cur ? ' aria-current="page"' : '') + '>' + p[1] + '</a></li>').join('') + '</ul></nav></div></header>';
  document.getElementById('site-footer').innerHTML = '<footer><div class="wrap"><strong>Pancasila Digital</strong><p>Media belajar Pancasila. Rujukan materi: BPIP, Arsip Nasional RI, dan UUD 1945.</p></div></footer>';
  const b = document.getElementById('burger'), m = document.getElementById('menu');
  b.onclick = () => { const o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
  const top = document.getElementById('top');
  top.onclick = () => scrollTo({ top: 0 });
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 500), { passive: true });
  const sl = document.getElementById('silas');
  if (sl) sl.innerHTML = PD.SILA.map(s => '<div class="card sila"><b>' + s.n + '</b><h3>' + PD.esc(s.t) + '</h3><span class="tag">Lambang: ' + s.l + '</span></div>').join('');
  const st = document.getElementById('stats');
  if (st) {
    const h = PD.store.get('quizHistory', []), prog = PD.store.get('materi', []);
    const avg = h.length ? Math.round(h.reduce((a, x) => a + x.score, 0) / h.length) : 0;
    const card = (v, l, id) => '<div class="card stat"><b' + (id ? ' id="' + id + '"' : '') + '>' + v + '</b>' + l + '</div>';
    st.innerHTML = card('…', 'Komentar (global, dari Supabase)', 'gcomm') + card(h.length, 'Kuis dikerjakan (di perangkat ini)') + card(avg + '%', 'Rata-rata nilai (di perangkat ini)') + card(prog.length + '/6', 'Materi selesai (di perangkat ini)');
    document.getElementById('statnote').textContent = 'Angka "di perangkat ini" tersimpan di LocalStorage browser Anda, bukan statistik seluruh pengunjung. Jumlah kunjungan global belum tersedia karena belum ada layanan analytics yang terhubung.';
    if (PD.sb) PD.sb.from('comments').select('id', { count: 'exact', head: true }).then(r => { document.getElementById('gcomm').textContent = r.error ? '–' : r.count; });
    else document.getElementById('gcomm').textContent = '–';
  }
})();
