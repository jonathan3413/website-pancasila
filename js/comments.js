(function () {
  const root = document.getElementById('comments'); if (!root) return;
  const PAGE = 10, COOLDOWN = 30000; let from = 0; const seen = new Set();
  root.innerHTML = '<form id="cf" novalidate><div class="row"><div><label for="cn">Nama panggilan (2–30 karakter)</label><input id="cn" maxlength="30" autocomplete="nickname"></div></div>' +
    '<div style="margin:10px 0"><label for="cm">Komentar (3–500 karakter)</label><textarea id="cm" rows="3" maxlength="500"></textarea><small class="muted" id="cc">0/500</small></div>' +
    '<input id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-999px;width:1px"><button class="btn" id="cs">Kirim komentar</button><div id="cmsg" role="status" aria-live="polite"></div></form>' +
    '<div id="clist" style="margin-top:20px"></div><button class="btn o" id="cmore" hidden>Muat komentar berikutnya</button>';
  const $ = id => document.getElementById(id), list = $('clist');
  const say = (t, k) => { $('cmsg').innerHTML = t ? '<div class="msg ' + k + '"></div>' : ''; if (t) $('cmsg').firstChild.textContent = t; };
  $('cn').value = PD.store.get('nama', '');
  $('cm').oninput = e => $('cc').textContent = e.target.value.length + '/500';
  function item(c) {
    const d = document.createElement('div'); d.className = 'cm';
    const n = document.createElement('strong'); n.textContent = c.name;
    const s = document.createElement('small'); s.textContent = ' · ' + new Date(c.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    const p = document.createElement('p'); p.textContent = c.message; p.style.margin = '4px 0 0'; p.style.whiteSpace = 'pre-wrap';
    d.append(n, s, p); return d;
  }
  function add(c, top) { if (seen.has(c.id)) return; seen.add(c.id); const e = list.querySelector('.msg'); if (e) e.remove(); top ? list.prepend(item(c)) : list.append(item(c)); }
  async function load(more) {
    if (!PD.sb) { list.innerHTML = '<div class="msg err">Koneksi Supabase belum dikonfigurasi (lihat js/supabase.js dan README).</div>'; return; }
    if (!more) list.innerHTML = '<div class="msg info">Memuat komentar…</div>';
    const { data, error } = await PD.sb.from('comments').select('id,name,message,created_at').order('created_at', { ascending: false }).range(from, from + PAGE - 1);
    if (error) { list.innerHTML = '<div class="msg err"></div>'; list.firstChild.textContent = 'Komentar gagal dimuat. Periksa koneksi atau pastikan tabel sudah dibuat (supabase/schema.sql).'; return; }
    if (!more) list.innerHTML = '';
    if (!data.length && !more) list.innerHTML = '<div class="msg info">Belum ada komentar. Jadilah yang pertama.</div>';
    data.forEach(c => add(c)); from += data.length; $('cmore').hidden = data.length < PAGE;
  }
  $('cmore').onclick = () => load(true);
  $('cf').onsubmit = async e => {
    e.preventDefault(); if ($('hp').value) return;
    const name = $('cn').value.trim(), message = $('cm').value.trim();
    if (name.length < 2 || name.length > 30) return say('Nama harus 2–30 karakter.', 'err');
    if (message.length < 3 || message.length > 500) return say('Komentar harus 3–500 karakter.', 'err');
    const wait = COOLDOWN - (Date.now() - PD.store.get('lastComment', 0));
    if (wait > 0) return say('Tunggu ' + Math.ceil(wait / 1000) + ' detik sebelum mengirim lagi.', 'err');
    if (!PD.sb) return say('Supabase belum dikonfigurasi.', 'err');
    $('cs').disabled = true; say('Mengirim…', 'info');
    const { error } = await PD.sb.from('comments').insert({ name, message });
    $('cs').disabled = false;
    if (error) return say('Gagal mengirim. Periksa koneksi lalu coba lagi.', 'err');
    PD.store.set('nama', name); PD.store.set('lastComment', Date.now()); $('cm').value = ''; $('cc').textContent = '0/500'; say('Komentar terkirim.', 'ok');
    from = 0; seen.clear(); load();
  };
  load();
  if (PD.sb) try { PD.sb.channel('comments-live').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'comments' }, p => add(p.new, true)).subscribe(); } catch (e) {}
})();
