# NusaStat — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/gunawanp-ux/best-national-statistics-site-20261126-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/gunawanp-ux/best-national-statistics-site-20261126-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat adalah portal statistik Indonesia: penduduk, ekonomi, kesehatan,
pendidikan, dan tabel 38 provinsi yang bisa dicari dan diurutkan — semuanya
dari angka resmi Badan Pusat Statistik (BPS) dan Kementerian Kesehatan,
lengkap dengan sumber dan tahunnya.

## Isi situs

- **Beranda** — delapan indikator utama, grafik pertumbuhan penduduk, struktur umur, dan provinsi terpadat.
- **Penduduk** — tren 2015–2024, struktur umur, dan bonus demografi.
- **Ekonomi** — PDB Rp22.139 triliun (2024), pertumbuhan, inflasi, kemiskinan, dan struktur PDB.
- **Kesehatan** — harapan hidup 74,1 tahun, stunting 19,8%, dan empat indikator lainnya.
- **Pendidikan** — melek huruf, lama sekolah, dan partisipasi sekolah per jenjang.
- **Provinsi** — tabel 38 provinsi dengan pencarian langsung dan pengurutan per kolom.
- **Metodologi** — dari mana angka-angka ini berasal dan keterbatasannya.

## Cara kerja

Situs statis murni di `app/`: HTML + CSS + modul JavaScript, tanpa
framework, tanpa build step, tanpa permintaan jaringan. Semua grafik digambar
sebagai SVG dari data yang sama. Jalankan lokal:

```sh
node serve.ts   # http://localhost:8080
```

## Hand-in

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis
`dossier.json` dengan pustaka `vendor/makefun-frontend.ts` (salinan kit, tidak
diubah):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entri untuk kompetisi make.fun
[best-national-statistics-site-20261126-0539](https://make.fun/c/best-national-statistics-site-20261126-0539)
($50, 10 tempat berbayar). Lisensi MIT.
