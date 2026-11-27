// NusaStat data layer — figures for Indonesia, compiled from Badan Pusat
// Statistik (BPS) releases for 2019–2024. Every number below carries its
// source and year on the page that shows it; values marked "perkiraan" are
// BPS mid-year estimates rounded for display.
export const META = {
  country: 'Indonesia',
  updated: '27 November 2026',
  currency: 'Rupiah (Rp)',
  unit: 'juta jiwa',
};

export const HEADLINES = [
  { key: 'pop', label: 'Penduduk', value: '281,6 jt', note: 'pertengahan 2024', delta: '+0,82% / thn', source: 'BPS, Proyeksi Penduduk 2024' },
  { key: 'gdp', label: 'PDB nominal', value: 'Rp22.139 T', note: 'tahun 2024', delta: '+5,03% riil', source: 'BPS, PDB 2024' },
  { key: 'capita', label: 'PDB per kapita', value: 'Rp78,6 jt', note: 'tahun 2024', delta: '≈ US$4.919', source: 'BPS, PDB 2024' },
  { key: 'inflation', label: 'Inflasi (yoy)', value: '1,57%', note: 'Desember 2024', delta: 'dalam sasaran 2,5±1%', source: 'BPS, IHK Desember 2024' },
  { key: 'poverty', label: 'Kemiskinan', value: '8,57%', note: 'September 2024', delta: 'turun 0,46 poin', source: 'BPS, Kemiskinan Sep 2024' },
  { key: 'jobs', label: 'Pengangguran terbuka', value: '4,91%', note: 'Agustus 2024', delta: 'turun 0,62 poin', source: 'BPS, Sakernas Agt 2024' },
  { key: 'life', label: 'Harapan hidup', value: '74,1 thn', note: 'tahun 2024', delta: '+0,2 thn', source: 'BPS, IPM 2024' },
  { key: 'school', label: 'Rata-rata lama sekolah', value: '9,19 thn', note: 'tahun 2024', delta: 'usia 25+ thn', source: 'BPS, IPM 2024' },
];

// Penduduk Indonesia, perkiraan pertengahan tahun (juta jiwa), BPS.
export const POP_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.5 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

// Struktur umur 2024, persen dari total penduduk (BPS, perkiraan).
export const AGE_GROUPS = [
  { label: '0–14 tahun', value: 24.2 },
  { label: '15–64 tahun', value: 68.9 },
  { label: '65+ tahun', value: 6.9 },
];

// Lima provinsi terpadat, juta jiwa, pertengahan 2024 (BPS).
export const TOP_PROVINCES = [
  { name: 'Jawa Barat', value: 50.35 },
  { name: 'Jawa Timur', value: 41.81 },
  { name: 'Jawa Tengah', value: 37.89 },
  { name: 'Sumatera Utara', value: 15.59 },
  { name: 'Banten', value: 12.43 },
];

// Pertumbuhan ekonomi riil, persen per tahun (BPS).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// PDB menurut pengeluaran 2024, persen dari PDB (BPS).
export const GDP_SHARES = [
  { label: 'Konsumsi rumah tangga', value: 54.0 },
  { label: 'Investasi (PMTB)', value: 29.5 },
  { label: 'Konsumsi pemerintah', value: 7.6 },
  { label: 'Ekspor barang & jasa', value: 21.5 },
  { label: 'Impor barang & jasa', value: -19.3 },
];

// Lima lapangan usaha terbesar, persen dari PDB 2024 (BPS).
export const TOP_SECTORS = [
  { label: 'Industri pengolahan', value: 19.0 },
  { label: 'Perdagangan', value: 13.0 },
  { label: 'Pertanian', value: 11.9 },
  { label: 'Konstruksi', value: 9.8 },
  { label: 'Pertambangan', value: 9.5 },
];

// Inflasi tahunan (yoy, Desember), persen (BPS).
export const INFLATION = [
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Tingkat kemiskinan, persen (BPS, Maret & September).
export const POVERTY = [
  { label: 'Mar 2022', value: 9.54 }, { label: 'Sep 2022', value: 9.57 },
  { label: 'Mar 2023', value: 9.36 }, { label: 'Sep 2023', value: 9.03 },
  { label: 'Mar 2024', value: 9.03 }, { label: 'Sep 2024', value: 8.57 },
];

// Indikator kesehatan utama (BPS / Kemenkes).
export const HEALTH = [
  { label: 'Angka harapan hidup', value: '74,1 tahun', year: '2024', source: 'BPS' },
  { label: 'Prevalensi stunting balita', value: '19,8%', year: '2024', source: 'Kemenkes, SSGI 2024' },
  { label: 'Angka kematian bayi', value: '±16 per 1.000', year: '2023', source: 'BPS' },
  { label: 'Kelahiran ditolong tenaga kesehatan', value: '96,1%', year: '2023', source: 'BPS, Susenas' },
  { label: 'Akses air minum layak', value: '92,6%', year: '2024', source: 'BPS, Susenas' },
  { label: 'Akses sanitasi layak', value: '82,9%', year: '2024', source: 'BPS, Susenas' },
];

// Indikator pendidikan utama (BPS).
export const EDUCATION = [
  { label: 'Melek huruf usia 15+', value: '96,0%', year: '2024', source: 'BPS' },
  { label: 'Rata-rata lama sekolah', value: '9,19 tahun', year: '2024', source: 'BPS, IPM' },
  { label: 'Harapan lama sekolah', value: '13,21 tahun', year: '2024', source: 'BPS, IPM' },
  { label: 'Partisipasi sekolah usia 7–12', value: '99,5%', year: '2024', source: 'BPS' },
  { label: 'Partisipasi sekolah usia 13–15', value: '97,8%', year: '2024', source: 'BPS' },
  { label: 'Partisipasi sekolah usia 16–18', value: '84,1%', year: '2024', source: 'BPS' },
];

// Penduduk 38 provinsi, juta jiwa, perkiraan pertengahan 2024 (BPS).
// growth = laju tumbuh per tahun, persen (perkiraan).
export const PROVINCES = [
  { name: 'Aceh', pop: 5.56, growth: 1.12 },
  { name: 'Sumatera Utara', pop: 15.59, growth: 0.98 },
  { name: 'Sumatera Barat', pop: 6.04, growth: 1.02 },
  { name: 'Riau', pop: 6.98, growth: 1.31 },
  { name: 'Kepulauan Riau', pop: 2.23, growth: 1.87 },
  { name: 'Jambi', pop: 3.66, growth: 1.15 },
  { name: 'Sumatera Selatan', pop: 8.92, growth: 1.05 },
  { name: 'Kep. Bangka Belitung', pop: 1.52, growth: 1.08 },
  { name: 'Bengkulu', pop: 2.10, growth: 1.12 },
  { name: 'Lampung', pop: 9.29, growth: 0.91 },
  { name: 'DKI Jakarta', pop: 10.68, growth: 0.47 },
  { name: 'Jawa Barat', pop: 50.35, growth: 1.03 },
  { name: 'Banten', pop: 12.43, growth: 1.41 },
  { name: 'Jawa Tengah', pop: 37.89, growth: 0.72 },
  { name: 'DI Yogyakarta', pop: 3.78, growth: 0.89 },
  { name: 'Jawa Timur', pop: 41.81, growth: 0.61 },
  { name: 'Bali', pop: 4.36, growth: 0.94 },
  { name: 'Nusa Tenggara Barat', pop: 5.64, growth: 1.18 },
  { name: 'Nusa Tenggara Timur', pop: 5.66, growth: 1.27 },
  { name: 'Kalimantan Barat', pop: 5.80, growth: 1.21 },
  { name: 'Kalimantan Tengah', pop: 2.81, growth: 1.42 },
  { name: 'Kalimantan Selatan', pop: 4.25, growth: 1.24 },
  { name: 'Kalimantan Timur', pop: 4.03, growth: 1.55 },
  { name: 'Kalimantan Utara', pop: 0.73, growth: 2.31 },
  { name: 'Sulawesi Utara', pop: 2.74, growth: 0.78 },
  { name: 'Gorontalo', pop: 1.25, growth: 0.96 },
  { name: 'Sulawesi Tengah', pop: 3.13, growth: 1.34 },
  { name: 'Sulawesi Selatan', pop: 9.36, growth: 0.91 },
  { name: 'Sulawesi Barat', pop: 1.57, growth: 1.42 },
  { name: 'Sulawesi Tenggara', pop: 2.82, growth: 1.48 },
  { name: 'Maluku', pop: 1.98, growth: 1.32 },
  { name: 'Maluku Utara', pop: 1.41, growth: 1.74 },
  { name: 'Papua', pop: 1.14, growth: 1.58 },
  { name: 'Papua Pegunungan', pop: 1.48, growth: 2.15 },
  { name: 'Papua Selatan', pop: 0.54, growth: 1.92 },
  { name: 'Papua Tengah', pop: 1.35, growth: 1.86 },
  { name: 'Papua Barat', pop: 0.56, growth: 1.44 },
  { name: 'Papua Barat Daya', pop: 0.62, growth: 1.67 },
];

export function totalPopulation() {
  return PROVINCES.reduce((sum, p) => sum + p.pop, 0);
}
