[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Bozet404/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Bozet404/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# NusaStat — Statistik Indonesia

Portal statistik Indonesia yang berjalan sepenuhnya dari berkas statis, tanpa
jaringan: penduduk, ekonomi, provinsi, tenaga kerja, dan harga — dengan angka
nyata, sumber, dan tahun yang jelas di setiap angka.

Dibuat untuk kompetisi [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
di make.fun.

## Isi situs

- **Beranda** — delapan indikator utama Indonesia 2024, sorotan, dan grafik
  pertumbuhan ekonomi serta provinsi terpadat.
- **Penduduk** — jumlah penduduk 2010–2024 (pilih tahun), struktur umur 2024
  (jumlah atau persen), kepadatan, dan rasio ketergantungan.
- **Ekonomi** — pertumbuhan PDB 2019–2024 (grafik garis atau batang), PDB
  menurut lapangan usaha, perdagangan luar negeri, dan unduh data PDB (CSV).
- **Provinsi** — 38 provinsi dalam tabel yang bisa dicari dan diurutkan,
  grafik 10 besar (penduduk atau kepadatan), detail per provinsi, dan unduh
  tabel (CSV).
- **Tenaga Kerja** — pengangguran dan kemiskinan 2019–2024, angkatan kerja,
  dan pekerja informal.
- **Harga** — inflasi tahunan 2019–2024 atau bulanan 2024.
- **Tentang** — sumber data (BPS, Bank Indonesia, Bank Dunia) dan cara
  membaca angka.

## Menjalankan

Buka `app/index.html` di browser, atau sajikan folder `app/` dengan server
statis apa pun:

```sh
cd app && python3 -m http.server 8080
```

Lalu buka http://localhost:8080 — semua halaman, grafik, dan kontrol bekerja
tanpa request jaringan.

## Penyerahan

`main.ts` (Node 22) menyalin `app/` dan `screenshots/` ke direktori keluaran
dan menulis `dossier.json` dengan `buildDossier` dari
`vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat `LICENSE`.
