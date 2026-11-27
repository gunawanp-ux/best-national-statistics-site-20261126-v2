// NusaStat page views — each function returns the HTML for one route.
// All figures come from data.js and carry their source and year inline.
import {
  HEADLINES, POP_SERIES, AGE_GROUPS, TOP_PROVINCES, GDP_GROWTH,
  GDP_SHARES, TOP_SECTORS, INFLATION, POVERTY, HEALTH, EDUCATION,
  PROVINCES, totalPopulation,
} from './data.js';
import { lineChart, barChart, donutChart, sparkline } from './charts.js';

function sourceLine(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function headlineCards() {
  return HEADLINES.map((h) => `
    <article class="card">
      <div class="stat-label">${h.label}</div>
      <div class="stat-value">${h.value}</div>
      <div class="stat-note">${h.note}</div>
      <div class="stat-delta">${h.delta}</div>
      <div class="stat-note">${h.source}</div>
    </article>`).join('');
}

function indicatorList(rows) {
  return `<ul class="keylist">${rows.map((r) => `
    <li><span>${r.label}<span class="tag">${r.source} · ${r.year}</span></span><b>${r.value}</b></li>`).join('')}
  </ul>`;
}

export function homeView() {
  return `
  <section class="hero">
    <h1>Statistik Indonesia, satu tempat.</h1>
    <p>NusaStat merangkum angka-angka resmi Indonesia — penduduk, ekonomi,
    kesehatan, dan pendidikan — dari Badan Pusat Statistik dan kementerian,
    lengkap dengan sumber dan tahunnya, supaya Anda tidak perlu membuka
    belasan publikasi untuk satu jawaban.</p>
    <p class="hero-figures">281,6 juta penduduk · PDB Rp22.139 triliun · inflasi 1,57% · kemiskinan 8,57%</p>
    <div class="btn-row">
      <a class="btn" href="#/penduduk">Lihat penduduk</a>
      <a class="btn secondary" href="#/provinsi">Tabel 38 provinsi</a>
    </div>
  </section>
  <div class="grid grid-cards">${headlineCards()}</div>
  <div class="grid grid-60-40" style="margin-top:16px">
    <section class="card">
      <h2>Pertumbuhan penduduk 2015–2024</h2>
      <p class="lede">Penduduk Indonesia bertambah sekitar 2,6 juta jiwa setiap tahun.</p>
      ${lineChart(POP_SERIES, { label: 'Penduduk Indonesia 2015-2024, juta jiwa', decimals: 1 })}
      ${sourceLine('BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk 2015–2024 (perkiraan pertengahan tahun).')}
    </section>
    <section class="card">
      <h2>Siapa saja penduduknya?</h2>
      <p class="lede">Struktur umur 2024: hampir tujuh dari sepuluh penduduk berada di usia produktif.</p>
      ${donutChart(AGE_GROUPS, { label: 'Struktur umur penduduk 2024', centre: '68,9%', centreLabel: 'usia produktif' })}
      ${sourceLine('BPS, Proyeksi Penduduk 2024.')}
    </section>
  </div>
  <div class="grid grid-two" style="margin-top:16px">
    <section class="card">
      <h2>Pertumbuhan ekonomi</h2>
      <p class="lede">PDB tumbuh 5,03% pada 2024 — tahun ketiga berturut-turut di atas 5%.</p>
      ${barChart(GDP_GROWTH, { label: 'Pertumbuhan PDB riil 2019-2024', suffix: '%', decimals: 2 })}
      ${sourceLine('BPS, Produk Domestik Bruto 2019–2024.')}
    </section>
    <section class="card">
      <h2>Provinsi terpadat</h2>
      <p class="lede">Tiga provinsi di Pulau Jawa menampung hampir setengah penduduk Indonesia.</p>
      ${barChart(TOP_PROVINCES, { label: 'Lima provinsi terpadat 2024', suffix: ' jt', decimals: 2 })}
      ${sourceLine('BPS, Proyeksi Penduduk 2024. <a href="#/provinsi">Lihat semua 38 provinsi →</a>')}
    </section>
  </div>`;
}

export function populationView() {
  return `
  <header class="page-head">
    <p class="kicker">Kependudukan</p>
    <h1>Penduduk Indonesia: 281,6 juta jiwa</h1>
    <p>Perkiraan pertengahan 2024 dari BPS. Pulau Jawa masih menjadi rumah bagi
    55% penduduk, sementara Kalimantan Utara adalah provinsi dengan laju tumbuh
    tercepat, 2,31% per tahun.</p>
  </header>
  <div class="grid grid-two">
    <section class="card">
      <h2>Sepuluh tahun terakhir</h2>
      <p class="lede">Dari 255,6 juta (2015) menjadi 281,6 juta (2024).</p>
      ${lineChart(POP_SERIES, { label: 'Penduduk 2015-2024', decimals: 1 })}
      ${sourceLine('BPS, Proyeksi Penduduk 2015–2024.')}
    </section>
    <section class="card">
      <h2>Struktur umur</h2>
      <p class="lede">Bonus demografi: 68,9% penduduk berusia 15–64 tahun.</p>
      ${donutChart(AGE_GROUPS, { label: 'Struktur umur 2024', centre: '68,9%', centreLabel: 'usia produktif' })}
      <div class="note-box"><b>Artinya:</b> setiap 100 penduduk usia produktif
      menanggung sekitar 45 penduduk usia non-produktif — rasio ketergantungan
      terendah dalam sejarah Indonesia.</div>
      ${sourceLine('BPS, Proyeksi Penduduk 2024.')}
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Lima provinsi terpadat</h2>
    ${barChart(TOP_PROVINCES, { label: 'Provinsi terpadat', suffix: ' jt', decimals: 2 })}
    ${sourceLine('BPS, Proyeksi Penduduk 2024. Tabel lengkap ada di <a href="#/provinsi">halaman provinsi</a>.')}
  </section>`;
}

export function economyView() {
  return `
  <header class="page-head">
    <p class="kicker">Ekonomi</p>
    <h1>Ekonomi Indonesia: PDB Rp22.139 triliun</h1>
    <p>Tahun 2024 ekonomi tumbuh 5,03%, inflasi terkendali di 1,57%, dan
    kemiskinan turun ke 8,57% — level terendah sepanjang sejarah.</p>
  </header>
  <div class="grid grid-cards">
    <article class="card"><div class="stat-label">PDB nominal 2024</div><div class="stat-value">Rp22.139 T</div><div class="stat-note">BPS, PDB 2024</div></article>
    <article class="card"><div class="stat-label">Pertumbuhan riil</div><div class="stat-value">5,03%</div><div class="stat-note">BPS, PDB 2024</div></article>
    <article class="card"><div class="stat-label">Inflasi Des 2024 (yoy)</div><div class="stat-value">1,57%</div><div class="stat-note">BPS, IHK Des 2024</div></article>
    <article class="card"><div class="stat-label">Kemiskinan Sep 2024</div><div class="stat-value">8,57%</div><div class="stat-note">BPS, Kemiskinan 2024</div></article>
  </div>
  <div class="grid grid-two" style="margin-top:16px">
    <section class="card">
      <h2>Pertumbuhan PDB riil 2019–2024</h2>
      <p class="lede">Kontraksi 2020 akibat pandemi, lalu pulih di atas 5% sejak 2022.</p>
      ${barChart(GDP_GROWTH, { label: 'Pertumbuhan PDB', suffix: '%', decimals: 2 })}
      ${sourceLine('BPS, Produk Domestik Bruto 2019–2024.')}
    </section>
    <section class="card">
      <h2>Inflasi tahunan (yoy)</h2>
      <p class="lede">Lonjakan 2022 dipicu penyesuaian harga BBM; 2024 kembali ke 1,57%.</p>
      ${lineChart(INFLATION, { label: 'Inflasi 2019-2024', decimals: 2 })}
      ${sourceLine('BPS, Indeks Harga Konsumen 2019–2024.')}
    </section>
  </div>
  <div class="grid grid-two" style="margin-top:16px">
    <section class="card">
      <h2>PDB menurut pengeluaran, 2024</h2>
      <p class="lede">Konsumsi rumah tangga masih menjadi mesin utama, 54% dari PDB.</p>
      ${donutChart(GDP_SHARES.filter((s) => s.value > 0), { label: 'PDB menurut pengeluaran', centre: '100%', centreLabel: 'dari PDB' })}
      ${sourceLine('BPS, PDB menurut Pengeluaran 2024. Impor (19,3%) mengurangi PDB sehingga tidak ditampilkan di donat.')}
    </section>
    <section class="card">
      <h2>Lapangan usaha terbesar, 2024</h2>
      <p class="lede">Industri pengolahan menyumbang hampir seperlima PDB.</p>
      ${barChart(TOP_SECTORS, { label: 'Lapangan usaha terbesar', suffix: '%', decimals: 1 })}
      ${sourceLine('BPS, PDB menurut Lapangan Usaha 2024.')}
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Kemiskinan terus menurun</h2>
    <p class="lede">Dari 9,57% (September 2022) menjadi 8,57% (September 2024).</p>
    ${lineChart(POVERTY, { label: 'Tingkat kemiskinan 2022-2024', decimals: 2 })}
    ${sourceLine('BPS, Profil Kemiskinan 2022–2024.')}
  </section>`;
}

export function healthView() {
  return `
  <header class="page-head">
    <p class="kicker">Kesehatan</p>
    <h1>Kesehatan: hidup lebih lama, stunting menurun</h1>
    <p>Harapan hidup mencapai 74,1 tahun pada 2024 dan prevalensi stunting
    balita turun ke 19,8% — tapi masih satu dari lima balita.</p>
  </header>
  <div class="grid grid-cards">
    <article class="card"><div class="stat-label">Harapan hidup</div><div class="stat-value">74,1 thn</div><div class="stat-note">BPS 2024</div></article>
    <article class="card"><div class="stat-label">Stunting balita</div><div class="stat-value">19,8%</div><div class="stat-note">Kemenkes, SSGI 2024</div></article>
    <article class="card"><div class="stat-label">Kematian bayi</div><div class="stat-value">±16 / 1.000</div><div class="stat-note">BPS 2023</div></article>
    <article class="card"><div class="stat-label">Air minum layak</div><div class="stat-value">92,6%</div><div class="stat-note">BPS, Susenas 2024</div></article>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Indikator kesehatan utama</h2>
    <p class="lede">Enam angka yang paling sering dicari dari data kesehatan Indonesia.</p>
    ${indicatorList(HEALTH)}
    ${sourceLine('BPS dan Kementerian Kesehatan, berbagai publikasi 2023–2024.')}
  </section>
  <div class="note-box"><b>Catatan:</b> prevalensi stunting 19,8% (SSGI 2024)
  turun dari 21,5% pada 2023. Target pemerintah: di bawah 14% pada 2029.</div>`;
}

export function educationView() {
  return `
  <header class="page-head">
    <p class="kicker">Pendidikan</p>
    <h1>Pendidikan: hampir semua anak bersekolah</h1>
    <p>Partisipasi sekolah usia 7–12 tahun mencapai 99,5% pada 2024, dan
    rata-rata lama sekolah naik menjadi 9,19 tahun — setara kelas 3 SMP.</p>
  </header>
  <div class="grid grid-cards">
    <article class="card"><div class="stat-label">Melek huruf 15+</div><div class="stat-value">96,0%</div><div class="stat-note">BPS 2024</div></article>
    <article class="card"><div class="stat-label">Rata-rata lama sekolah</div><div class="stat-value">9,19 thn</div><div class="stat-note">BPS, IPM 2024</div></article>
    <article class="card"><div class="stat-label">Harapan lama sekolah</div><div class="stat-value">13,21 thn</div><div class="stat-note">BPS, IPM 2024</div></article>
    <article class="card"><div class="stat-label">Sekolah usia 7–12</div><div class="stat-value">99,5%</div><div class="stat-note">BPS 2024</div></article>
  </div>
  <section class="card" style="margin-top:16px">
    <h2>Indikator pendidikan utama</h2>
    <p class="lede">Enam angka yang paling sering dicari dari data pendidikan Indonesia.</p>
    ${indicatorList(EDUCATION)}
    ${sourceLine('BPS, Indikator Pendidikan dan IPM 2024.')}
  </section>
  <div class="note-box"><b>Yang perlu diperhatikan:</b> partisipasi turun
  tajam setelah usia 15 tahun — 97,8% di usia 13–15, tetapi 84,1% di usia
  16–18. Jenjang SMA adalah titik rawan putus sekolah.</div>`;
}

export function provincesView() {
  const total = totalPopulation();
  const rows = PROVINCES.map((p) => `
    <tr>
      <td>${p.name}</td>
      <td class="num">${p.pop.toFixed(2).replace('.', ',')}</td>
      <td class="num">${((p.pop / total) * 100).toFixed(1).replace('.', ',')}%</td>
      <td class="num">${p.growth.toFixed(2).replace('.', ',')}%</td>
    </tr>`).join('');
  return `
  <header class="page-head">
    <p class="kicker">Wilayah</p>
    <h1>Tabel 38 provinsi</h1>
    <p>Ketik nama provinsi untuk mencari, atau klik judul kolom untuk
    mengurutkan. Angka adalah perkiraan pertengahan 2024 dari BPS; jumlah
    perkiraan provinsi sekitar ${total.toFixed(0)} juta jiwa.</p>
  </header>
  <section class="card">
    <div class="table-tools">
      <input type="search" id="province-search" placeholder="Cari provinsi… contoh: Jawa" aria-label="Cari provinsi">
      <span class="count" id="province-count">${PROVINCES.length} provinsi</span>
    </div>
    <div class="table-scroll">
      <table class="data-table" id="province-table">
        <thead>
          <tr>
            <th><button type="button" data-sort="name">Provinsi ↕</button></th>
            <th class="num"><button type="button" data-sort="pop">Penduduk (jt) ↕</button></th>
            <th class="num"><button type="button" data-sort="share">Pangsa ↕</button></th>
            <th class="num"><button type="button" data-sort="growth">Tumbuh / thn ↕</button></th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${sourceLine('BPS, Proyeksi Penduduk 2024. Pangsa dihitung dari total 38 provinsi.')}
  </section>`;
}

export function methodsView() {
  return `
  <header class="page-head">
    <p class="kicker">Metodologi</p>
    <h1>Dari mana angka-angka ini berasal?</h1>
    <p>NusaStat bukan sumber data primer. Semua angka dikutip dari publikasi
    resmi dan ditulis ulang dengan bahasa kami sendiri.</p>
  </header>
  <div class="two-col">
    <section class="card">
      <h2>Sumber utama</h2>
      <ol class="steps">
        <li><b>Badan Pusat Statistik (BPS)</b> — Sensus Penduduk 2020, Proyeksi Penduduk, PDB, IHK, Kemiskinan, Sakernas, Susenas, dan IPM.</li>
        <li><b>Kementerian Kesehatan</b> — Survei Status Gizi Indonesia (SSGI) 2024 untuk stunting.</li>
        <li><b>Kementerian Pendidikan</b> — data partisipasi sekolah yang dirilis melalui BPS.</li>
      </ol>
    </section>
    <section class="card">
      <h2>Cara kami menyajikan</h2>
      <ol class="steps">
        <li>Setiap angka menampilkan sumber dan tahunnya di halaman yang sama.</li>
        <li>Angka "perkiraan" adalah proyeksi pertengahan tahun BPS, dibulatkan ke satu desimal.</li>
        <li>Grafik digambar sebagai SVG dari data yang sama — bukan gambar hasil unduhan.</li>
        <li>Situs ini sepenuhnya statis: tidak ada pelacakan, tidak ada permintaan jaringan.</li>
      </ol>
    </section>
  </div>
  <div class="note-box"><b>Keterbatasan:</b> angka provinsi adalah perkiraan
  proyeksi, bukan hasil sensus. Untuk keputusan resmi, selalu periksa publikasi
  asli BPS di bps.go.id.</div>`;
}

export function notFoundView(route) {
  return `
  <header class="page-head">
    <h1>Halaman tidak ditemukan</h1>
    <p>Tidak ada halaman <code>${route}</code> di NusaStat.</p>
  </header>
  <div class="btn-row"><a class="btn" href="#/">Kembali ke beranda</a></div>`;
}
