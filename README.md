# Pancasila Digital

Website edukasi Pancasila (HTML, CSS, JavaScript vanilla) dengan kuis acak, materi, sejarah, tokoh, dan komentar publik berbasis Supabase. Statis, siap GitHub Pages.

## Fitur
Beranda, Sejarah (timeline + filter), Materi (tab, accordion, progres LocalStorage), Tokoh (cari, filter, modal), Kuis (Fisher-Yates, kategori, tingkat, 10/20/50/100/semua soal, timer opsional, pembahasan, riwayat), Komentar publik (Supabase, realtime, anti-spam, anti-XSS).

## Struktur
`*.html` halaman, `css/`, `js/`, `data/questions.json` (hasil build), `scripts/bank.js` (sumber soal), `scripts/build.js`, `scripts/check.js`, `supabase/schema.sql`.

## Menjalankan lokal
```
npm install   # opsional, tidak ada dependensi runtime
npm run dev   # server statis (npx serve)
npm test      # build soal + pemeriksaan statis
```
Buka lewat server, bukan klik ganda file, karena kuis memuat `data/questions.json` dengan fetch.

## Konfigurasi Supabase
1. Isi Project URL dan Publishable Key di `js/supabase.js` (sudah berisi nilai proyek Anda).
2. Supabase Dashboard > SQL Editor > tempel dan jalankan `supabase/schema.sql`. File ini membuat tabel `comments`, mengaktifkan RLS, policy SELECT dan INSERT publik dengan validasi panjang, tanpa policy UPDATE/DELETE, dan mendaftarkan tabel ke Realtime.
3. Jangan pernah menaruh Secret API Key di repositori atau frontend. Jika kunci rahasia pernah dibagikan di tempat umum, buat ulang di Dashboard.

## Menambah soal
Tambahkan baris di `scripts/bank.js` dengan format `[kategori 1-10, tingkat m/s/k, pertanyaan, JAWABAN BENAR, salah1, salah2, salah3, penjelasan]` (jawaban benar selalu di posisi pertama), lalu `npm run build`. Build menolak soal duplikat atau opsi kembar dan mengacak urutan opsi.

## Deploy GitHub Pages
Push ke repositori, lalu Settings > Pages > Deploy from branch > `main` / root. Pastikan `data/questions.json` ikut di-commit.

## Batasan yang diketahui
Jumlah kunjungan global belum ada (butuh layanan analytics). Foto tokoh memakai inisial; tambahkan foto berlisensi di `assets/images` bila diperlukan. Bank soal saat ini 50 soal, target 300+ belum tercapai.
