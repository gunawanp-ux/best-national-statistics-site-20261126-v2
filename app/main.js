// NusaStat router — hash routes, no framework, no network.
// Routes: #/ (beranda), #/penduduk, #/ekonomi, #/kesehatan,
// #/pendidikan, #/provinsi, #/metodologi.
import { PROVINCES, totalPopulation } from './data.js';
import {
  homeView, populationView, economyView, healthView, educationView,
  provincesView, methodsView, notFoundView,
} from './views.js';

const ROUTES = {
  '/': { view: homeView, title: 'Beranda', nav: 'Beranda' },
  '/penduduk': { view: populationView, title: 'Penduduk', nav: 'Penduduk' },
  '/ekonomi': { view: economyView, title: 'Ekonomi', nav: 'Ekonomi' },
  '/kesehatan': { view: healthView, title: 'Kesehatan', nav: 'Kesehatan' },
  '/pendidikan': { view: educationView, title: 'Pendidikan', nav: 'Pendidikan' },
  '/provinsi': { view: provincesView, title: 'Provinsi', nav: 'Provinsi' },
  '/metodologi': { view: methodsView, title: 'Metodologi', nav: 'Metodologi' },
};

const NAV_ORDER = ['/', '/penduduk', '/ekonomi', '/kesehatan', '/pendidikan', '/provinsi', '/metodologi'];

const viewEl = document.getElementById('view');
const navEl = document.getElementById('main-nav');

function buildNav(active) {
  navEl.innerHTML = NAV_ORDER.map((path) => {
    const route = ROUTES[path];
    const cls = path === active ? ' class="active" aria-current="page"' : '';
    return `<a href="#${path}"${cls}>${route.nav}</a>`;
  }).join('');
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : null;
}

function render() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const route = ROUTES[hash];
  if (!route) {
    viewEl.innerHTML = notFoundView(hash);
    document.title = 'Tidak ditemukan — NusaStat';
    buildNav('');
    return;
  }
  viewEl.innerHTML = route.view();
  document.title = `${route.title} — NusaStat`;
  buildNav(hash);
  window.scrollTo(0, 0);
  if (hash === '/provinsi') wireProvinceTable();
}

// --- Province table: live search + column sorting -------------------------
let sortKey = 'pop';
let sortDir = -1;
let query = '';

function fmtNum(value, digits = 2) {
  return value.toFixed(digits).replace('.', ',');
}

function filteredRows() {
  const total = totalPopulation();
  const q = query.trim().toLowerCase();
  const rows = PROVINCES
    .filter((p) => !q || p.name.toLowerCase().includes(q))
    .map((p) => ({ ...p, share: (p.pop / total) * 100 }));
  rows.sort((a, b) => {
    if (sortKey === 'name') return sortDir * a.name.localeCompare(b.name, 'id');
    return sortDir * (a[sortKey] - b[sortKey]);
  });
  return rows;
}

function paintRows() {
  const tbody = document.querySelector('#province-table tbody');
  const countEl = document.getElementById('province-count');
  if (!tbody) return;
  const rows = filteredRows();
  tbody.innerHTML = rows.map((p) => `
    <tr>
      <td>${p.name}</td>
      <td class="num">${fmtNum(p.pop)}</td>
      <td class="num">${fmtNum(p.share, 1)}%</td>
      <td class="num">${fmtNum(p.growth)}%</td>
    </tr>`).join('') || '<tr><td colspan="4">Tidak ada provinsi yang cocok.</td></tr>';
  if (countEl) countEl.textContent = `${rows.length} dari ${PROVINCES.length} provinsi`;
}

function wireProvinceTable() {
  const search = document.getElementById('province-search');
  if (search) {
    search.addEventListener('input', () => { query = search.value; paintRows(); });
  }
  document.querySelectorAll('#province-table th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
      paintRows();
    });
  });
  paintRows();
}

window.addEventListener('hashchange', render);
render();
