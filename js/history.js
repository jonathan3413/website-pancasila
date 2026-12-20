(function () {
  const P = ['Semua', 'Persiapan', 'BPUPKI', 'PPKI dan Kemerdekaan', 'Setelah merdeka'];
  const E = [
    [1, '1945', 'Janji kemerdekaan dan pembentukan BPUPKI', 'Menjelang kekalahan Jepang, BPUPKI diumumkan pada 29 April 1945 dan dilantik 28 Mei 1945 dengan ketua dr. K.R.T. Radjiman Wedyodiningrat.'],
    [2, '29 Mei 1945', 'Pidato Mohammad Yamin', 'Pada hari pertama sidang pertama BPUPKI, Yamin menyampaikan lima asas dasar negara: Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, dan Kesejahteraan Rakyat.'],
    [2, '31 Mei 1945', 'Pidato Soepomo', 'Soepomo mengemukakan gagasan negara integralistik, yaitu persatuan antara pemimpin dan rakyat, serta lima prinsip dasar negara.'],
    [2, '1 Juni 1945', 'Pidato Soekarno: lahirnya Pancasila', 'Soekarno mengusulkan lima dasar yang ia namai Pancasila: Kebangsaan, Internasionalisme (perikemanusiaan), Mufakat/demokrasi, Kesejahteraan sosial, dan Ketuhanan. Tanggal ini diperingati sebagai Hari Lahir Pancasila.'],
    [2, '22 Juni 1945', 'Panitia Sembilan dan Piagam Jakarta', 'Panitia Sembilan yang diketuai Soekarno menghasilkan naskah Piagam Jakarta. Rumusan sila pertamanya: "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya".'],
    [2, '10–17 Juli 1945', 'Sidang kedua BPUPKI', 'Sidang membahas rancangan UUD, wilayah negara, dan hal-hal pokok kenegaraan.'],
    [3, '7 Agustus 1945', 'Pembentukan PPKI', 'PPKI dibentuk dengan Soekarno sebagai ketua dan Mohammad Hatta sebagai wakil ketua.'],
    [3, '16 Agustus 1945', 'Peristiwa Rengasdengklok', 'Golongan muda membawa Soekarno dan Hatta ke Rengasdengklok agar proklamasi segera dilakukan tanpa menunggu Jepang.'],
    [3, '17 Agustus 1945', 'Proklamasi Kemerdekaan', 'Soekarno dan Hatta membacakan Proklamasi Kemerdekaan Indonesia di Jakarta.'],
    [3, '18 Agustus 1945', 'Sidang PPKI dan penetapan Pancasila', 'PPKI mengesahkan UUD 1945 dengan Pembukaan yang memuat Pancasila, serta memilih Soekarno dan Hatta sebagai presiden dan wakil presiden. Sila pertama dirumuskan menjadi "Ketuhanan Yang Maha Esa".'],
    [4, '1949–1950', 'Konstitusi RIS dan UUDS 1950', 'Pada masa ini rumusan Pancasila dalam pembukaan konstitusi sedikit berbeda dari rumusan 18 Agustus 1945.'],
    [4, '5 Juli 1959', 'Dekrit Presiden', 'Konstituante dibubarkan dan UUD 1945 diberlakukan kembali.'],
    [4, '1998', 'Tap MPR XVIII/MPR/1998', 'MPR menegaskan Pancasila sebagai dasar negara dalam Pembukaan UUD 1945.'],
    [4, '2016', 'Keppres No. 24 Tahun 2016', 'Pemerintah menetapkan 1 Juni sebagai Hari Lahir Pancasila.']];
  const f = document.getElementById('filters'), t = document.getElementById('timeline'); let cur = 0;
  function draw() {
    f.innerHTML = P.map((p, i) => '<button aria-pressed="' + (i === cur) + '" aria-selected="' + (i === cur) + '" data-i="' + i + '">' + p + '</button>').join('');
    f.querySelectorAll('button').forEach(b => b.onclick = () => { cur = +b.dataset.i; draw(); });
    t.innerHTML = E.filter(e => !cur || e[0] === cur).map(e => '<div class="ev"><span class="tag">' + e[1] + '</span><details><summary>' + e[2] + '</summary><div>' + e[3] + '</div></details></div>').join('');
  }
  draw();
})();
