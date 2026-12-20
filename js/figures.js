(function () {
  // s: anggota Panitia Sembilan; p: pembicara sidang I BPUPKI
  const F = [
    ['Soekarno', '1901–1970', 'Ketua Panitia Sembilan, pencetus nama Pancasila (pidato 1 Juni 1945), Proklamator, Presiden pertama RI.', 'Mengusulkan lima dasar negara dan memimpin perumusan Piagam Jakarta. Ketua PPKI.', 'Pidato 1 Juni 1945 kini diperingati sebagai Hari Lahir Pancasila.', 's p'],
    ['Mohammad Hatta', '1902–1980', 'Anggota Panitia Sembilan, Proklamator, Wakil Presiden pertama RI.', 'Berperan dalam perumusan Piagam Jakarta dan penyempurnaan rumusan sila pertama pada 18 Agustus 1945. Wakil ketua PPKI.', 'Bersama Soekarno membacakan Proklamasi 17 Agustus 1945.', 's'],
    ['Mohammad Yamin', '1903–1962', 'Anggota Panitia Sembilan, pembicara pertama sidang BPUPKI.', 'Menyampaikan lima asas dasar negara pada 29 Mei 1945.', 'Juga dikenal sebagai sastrawan dan sejarawan.', 's p'],
    ['Soepomo', '1903–1958', 'Pakar hukum adat dan penyusun rancangan UUD.', 'Menyampaikan gagasan negara integralistik pada 31 Mei 1945.', 'Berperan besar dalam penyusunan rancangan UUD 1945.', 'p'],
    ['Ahmad Soebardjo', '1896–1978', 'Anggota Panitia Sembilan dan Menteri Luar Negeri pertama RI.', 'Ikut merumuskan Piagam Jakarta dan berperan dalam peristiwa menjelang proklamasi.', 'Ikut menjemput Soekarno-Hatta dari Rengasdengklok.', 's'],
    ['A.A. Maramis', '1897–1977', 'Anggota Panitia Sembilan dan tokoh dari Minahasa.', 'Mewakili kalangan Kristen dalam Panitia Sembilan.', 'Satu-satunya anggota Panitia Sembilan yang beragama Kristen.', 's'],
    ['Agus Salim', '1884–1954', 'Anggota Panitia Sembilan, diplomat, dan tokoh pergerakan.', 'Ikut merumuskan Piagam Jakarta dan kemudian aktif dalam diplomasi kemerdekaan.', 'Dijuluki "The Grand Old Man" karena kepiawaiannya berdiplomasi.', 's'],
    ['Abikoesno Tjokrosoejoso', '1897–1968', 'Anggota Panitia Sembilan dan tokoh Sarekat Islam/PSII.', 'Mewakili aspirasi umat Islam dalam perumusan Piagam Jakarta.', 'Pernah menjabat menteri pada kabinet awal Republik.', 's'],
    ['Wahid Hasyim', '1914–1953', 'Anggota Panitia Sembilan, tokoh Nahdlatul Ulama, dan Menteri Agama.', 'Berperan dalam perumusan Piagam Jakarta dan kompromi sila pertama.', 'Putra pendiri NU, K.H. Hasyim Asy\'ari.', 's'],
    ['Abdul Kahar Muzakir', '1907–1973', 'Anggota Panitia Sembilan dan tokoh Muhammadiyah.', 'Mewakili aspirasi umat Islam dalam perumusan Piagam Jakarta.', 'Rektor pertama Universitas Islam Indonesia.', 's']];
  const list = document.getElementById('list'), q = document.getElementById('q'), f = document.getElementById('f'), dlg = document.getElementById('dlg'), em = document.getElementById('empty');
  const ini = n => n.split(' ').filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('');
  function draw() {
    const k = q.value.trim().toLowerCase(), r = F.map((x, i) => [x, i]).filter(([x]) => (!k || (x[0] + x[2] + x[3]).toLowerCase().includes(k)) && (!f.value || x[5].split(' ').includes(f.value)));
    list.innerHTML = r.map(([x, i]) => '<button class="card" data-i="' + i + '" style="text-align:left;font:inherit;cursor:pointer"><div class="av" aria-hidden="true">' + ini(x[0]) + '</div><h3>' + PD.esc(x[0]) + '</h3><small class="muted">' + x[1] + '</small><p class="muted">' + PD.esc(x[2]) + '</p></button>').join('');
    em.hidden = r.length > 0;
    list.querySelectorAll('button').forEach(b => b.onclick = () => { const x = F[+b.dataset.i];
      dlg.innerHTML = '<div class="av" aria-hidden="true">' + ini(x[0]) + '</div><h2>' + PD.esc(x[0]) + '</h2><p class="muted">' + x[1] + '</p><h3>Peran</h3><p>' + PD.esc(x[2]) + '</p><h3>Kontribusi</h3><p>' + PD.esc(x[3]) + '</p><h3>Fakta</h3><p>' + PD.esc(x[4]) + '</p><button class="btn" id="cl">Tutup</button>';
      dlg.querySelector('#cl').onclick = () => dlg.close(); dlg.showModal(); });
  }
  q.oninput = draw; f.onchange = draw; draw();
})();
