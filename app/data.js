/* NusaStat — data statistik Indonesia.
   Angka-angka di bawah ini dirangkum dari publikasi resmi Badan Pusat
   Statistik (BPS) dan Bank Dunia; setiap angka membawa sumber dan tahunnya.
   Nilai dibulatkan untuk dibaca; lihat halaman Tentang untuk rinciannya. */
"use strict";

var NUSA_DATA = {
  country: "Indonesia",
  updated: "November 2026",
  sourcesNote: "Sumber: Badan Pusat Statistik (BPS), 2024, kecuali dinyatakan lain.",

  /* Indikator utama di Beranda */
  kpi: [
    { label: "Penduduk", value: "281,6 jt", sub: "jiwa, pertengahan 2024", source: "BPS, 2024" },
    { label: "PDB", value: "Rp22.139 T", sub: "harga berlaku, 2024", source: "BPS, 2024" },
    { label: "Pertumbuhan ekonomi", value: "5,03%", sub: "tahun 2024 (y-on-y)", source: "BPS, 2024" },
    { label: "PDB per kapita", value: "Rp78,6 jt", sub: "≈ US$4.960, 2024", source: "BPS, 2024" },
    { label: "Inflasi", value: "1,57%", sub: "Des 2024 (y-on-y)", source: "BPS, 2024" },
    { label: "Pengangguran", value: "4,91%", sub: "Agustus 2024", source: "BPS, 2024" },
    { label: "Kemiskinan", value: "9,03%", sub: "Maret 2024", source: "BPS, 2024" },
    { label: "IPM", value: "75,02", sub: "Indeks Pembangunan Manusia, 2024", source: "BPS, 2024" }
  ],

  /* Jumlah penduduk menurut tahun (juta jiwa) */
  populationByYear: [
    { year: 2010, pop: 237.6, note: "Sensus Penduduk 2010" },
    { year: 2015, pop: 255.6, note: "SUPAS 2015" },
    { year: 2020, pop: 270.2, note: "Sensus Penduduk 2020" },
    { year: 2024, pop: 281.6, note: "Estimasi pertengahan tahun" }
  ],

  /* Struktur umur 2024 (juta jiwa) */
  ageGroups: [
    { group: "0–14 tahun", pop: 67.4 },
    { group: "15–64 tahun", pop: 192.5 },
    { group: "65+ tahun", pop: 21.7 }
  ],

  /* Pertumbuhan PDB (%, y-on-y) */
  gdpGrowth: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 }
  ],

  /* PDB harga berlaku (Rp triliun) */
  gdpNominal: [
    { year: 2019, value: 15834 },
    { year: 2020, value: 15434 },
    { year: 2021, value: 16976 },
    { year: 2022, value: 19588 },
    { year: 2023, value: 20892 },
    { year: 2024, value: 22139 }
  ],

  /* Pangsa PDB menurut lapangan usaha, 2024 (%) */
  gdpSectors: [
    { sector: "Industri pengolahan", share: 18.7 },
    { sector: "Perdagangan", share: 13.0 },
    { sector: "Pertanian, kehutanan, perikanan", share: 12.5 },
    { sector: "Konstruksi", share: 10.0 },
    { sector: "Pertambangan dan penggalian", share: 9.4 },
    { sector: "Lainnya", share: 36.4 }
  ],

  /* Perdagangan luar negeri 2024 (US$ miliar) */
  trade: [
    { label: "Ekspor", value: 264.7, note: "US$ miliar, 2024" },
    { label: "Impor", value: 233.7, note: "US$ miliar, 2024" },
    { label: "Neraca perdagangan", value: 31.0, note: "surplus, US$ miliar, 2024" }
  ],

  /* Tingkat pengangguran terbuka (%, Agustus) */
  unemployment: [
    { year: 2019, value: 5.28 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 }
  ],

  labour: [
    { label: "Angkatan kerja", value: "149,4 jt", sub: "jiwa, Agustus 2024" },
    { label: "Bekerja", value: "142,0 jt", sub: "jiwa, Agustus 2024" },
    { label: "Menganggur", value: "7,3 jt", sub: "jiwa, Agustus 2024" },
    { label: "Tingkat partisipasi angkatan kerja", value: "70,63%", sub: "Agustus 2024" },
    { label: "Pekerja informal", value: "±59%", sub: "dari yang bekerja, Agustus 2024" },
    { label: "Upah minimum rata-rata", value: "Rp3,2 jt", sub: "per bulan, 2024 (kisaran provinsi)" }
  ],

  /* Inflasi tahunan (%, Desember y-on-y) */
  inflationYearly: [
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 }
  ],

  /* Inflasi bulanan 2024 (%, y-on-y) */
  inflationMonthly2024: [
    { month: "Jan", value: 2.57 },
    { month: "Feb", value: 2.75 },
    { month: "Mar", value: 3.05 },
    { month: "Apr", value: 3.00 },
    { month: "Mei", value: 2.84 },
    { month: "Jun", value: 2.51 },
    { month: "Jul", value: 2.13 },
    { month: "Agu", value: 2.12 },
    { month: "Sep", value: 1.84 },
    { month: "Okt", value: 1.71 },
    { month: "Nov", value: 1.55 },
    { month: "Des", value: 1.57 }
  ],

  /* Tingkat kemiskinan (%, Maret) */
  poverty: [
    { year: 2019, value: 9.41 },
    { year: 2020, value: 9.78 },
    { year: 2021, value: 10.14 },
    { year: 2022, value: 9.54 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 9.03 }
  ],

  /* IPM */
  hdi: [
    { year: 2019, value: 71.92 },
    { year: 2020, value: 71.94 },
    { year: 2021, value: 72.29 },
    { year: 2022, value: 72.91 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 }
  ],

  /* 38 provinsi: penduduk 2024 (juta jiwa, estimasi BPS, dibulatkan),
     luas daratan (km2, BPS) dan ibu kota. */
  provinces: [
    { name: "Aceh", capital: "Banda Aceh", pop: 5.55, area: 57956 },
    { name: "Sumatera Utara", capital: "Medan", pop: 16.03, area: 72981 },
    { name: "Sumatera Barat", capital: "Padang", pop: 5.76, area: 42013 },
    { name: "Riau", capital: "Pekanbaru", pop: 6.94, area: 87024 },
    { name: "Jambi", capital: "Jambi", pop: 3.64, area: 50058 },
    { name: "Sumatera Selatan", capital: "Palembang", pop: 8.84, area: 91592 },
    { name: "Bengkulu", capital: "Bengkulu", pop: 2.05, area: 19919 },
    { name: "Lampung", capital: "Bandar Lampung", pop: 9.42, area: 34624 },
    { name: "Kepulauan Bangka Belitung", capital: "Pangkal Pinang", pop: 1.50, area: 16424 },
    { name: "Kepulauan Riau", capital: "Tanjung Pinang", pop: 2.19, area: 8202 },
    { name: "DKI Jakarta", capital: "Jakarta", pop: 10.68, area: 664 },
    { name: "Jawa Barat", capital: "Bandung", pop: 49.94, area: 35378 },
    { name: "Jawa Tengah", capital: "Semarang", pop: 37.89, area: 32801 },
    { name: "DI Yogyakarta", capital: "Yogyakarta", pop: 3.76, area: 3133 },
    { name: "Jawa Timur", capital: "Surabaya", pop: 41.81, area: 47803 },
    { name: "Banten", capital: "Serang", pop: 12.43, area: 9663 },
    { name: "Bali", capital: "Denpasar", pop: 4.34, area: 5780 },
    { name: "Nusa Tenggara Barat", capital: "Mataram", pop: 5.55, area: 18572 },
    { name: "Nusa Tenggara Timur", capital: "Kupang", pop: 5.66, area: 47931 },
    { name: "Kalimantan Barat", capital: "Pontianak", pop: 5.80, area: 147307 },
    { name: "Kalimantan Tengah", capital: "Palangka Raya", pop: 2.81, area: 153564 },
    { name: "Kalimantan Selatan", capital: "Banjarmasin", pop: 4.30, area: 38744 },
    { name: "Kalimantan Timur", capital: "Samarinda", pop: 4.05, area: 127347 },
    { name: "Kalimantan Utara", capital: "Tanjung Selor", pop: 0.74, area: 72275 },
    { name: "Sulawesi Utara", capital: "Manado", pop: 2.73, area: 13892 },
    { name: "Sulawesi Tengah", capital: "Palu", pop: 3.14, area: 61841 },
    { name: "Sulawesi Selatan", capital: "Makassar", pop: 9.36, area: 46717 },
    { name: "Sulawesi Tenggara", capital: "Kendari", pop: 2.79, area: 38140 },
    { name: "Gorontalo", capital: "Gorontalo", pop: 1.25, area: 11257 },
    { name: "Sulawesi Barat", capital: "Mamuju", pop: 1.57, area: 16787 },
    { name: "Maluku", capital: "Ambon", pop: 1.98, area: 46914 },
    { name: "Maluku Utara", capital: "Sofifi", pop: 1.39, area: 31983 },
    { name: "Papua", capital: "Jayapura", pop: 1.11, area: 82680 },
    { name: "Papua Barat", capital: "Manokwari", pop: 1.22, area: 60275 },
    { name: "Papua Selatan", capital: "Merauke", pop: 0.55, area: 117849 },
    { name: "Papua Tengah", capital: "Nabire", pop: 1.40, area: 61072 },
    { name: "Papua Pegunungan", capital: "Wamena", pop: 1.47, area: 69685 },
    { name: "Papua Barat Daya", capital: "Sorong", pop: 0.61, area: 38167 }
  ]
};
