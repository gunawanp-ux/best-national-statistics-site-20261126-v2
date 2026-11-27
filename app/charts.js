// NusaStat chart builders — every chart is hand-drawn SVG, no library,
// no network. Each function takes plain data and returns an SVG string.

const NS = 'http://www.w3.org/2000/svg';

function fmt(value, digits = 1) {
  return value.toFixed(digits).replace('.', ',');
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const ticks = [];
  for (let i = 0; i <= count; i += 1) ticks.push(min + step * i);
  return ticks;
}

// Line chart with dots, value labels on first/last point and a soft area.
export function lineChart(series, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 260;
  const padL = 46;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.max(0, min - (max - min) * 0.25);
  max += (max - min) * 0.12;
  const x = (i) => padL + ((w - padL - padR) * i) / (series.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / (max - min);
  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `M ${x(0).toFixed(1)},${y(min).toFixed(1)} L ${series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' L ')} L ${x(series.length - 1).toFixed(1)},${y(min).toFixed(1)} Z`;
  const ticks = niceTicks(min, max);
  const grid = ticks.map((t) => {
    const yy = y(t);
    return `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${w - padR}" y2="${yy.toFixed(1)}" stroke="#e3e8ef" stroke-width="1"/><text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#667085">${fmt(t, opts.decimals ?? 1)}</text>`;
  }).join('');
  const labels = series.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#667085">${p.year ?? p.label}</text>`).join('');
  const dots = series.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="#0f766e" stroke="#fff" stroke-width="1.5"/>`).join('');
  const first = series[0];
  const last = series[series.length - 1];
  const callouts = `<text x="${x(0).toFixed(1)}" y="${(y(first.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">${fmt(first.value, opts.decimals ?? 1)}</text><text x="${x(series.length - 1).toFixed(1)}" y="${(y(last.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">${fmt(last.value, opts.decimals ?? 1)}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.label ?? 'Grafik garis'}" xmlns="${NS}">${grid}<path d="${area}" fill="#0f766e" opacity="0.08"/><polyline points="${points}" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${callouts}${labels}</svg>`;
}

// Horizontal bar chart, longest bar first or in given order.
export function barChart(rows, opts = {}) {
  const w = opts.width ?? 640;
  const rowH = 34;
  const h = rows.length * rowH + 14;
  const max = Math.max(...rows.map((r) => Math.abs(r.value)));
  const labelW = opts.labelWidth ?? 170;
  const barMax = w - labelW - 64;
  const color = opts.color ?? '#0f766e';
  const body = rows.map((r, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (Math.abs(r.value) / max) * barMax);
    const neg = r.value < 0;
    const fill = neg ? '#b42318' : color;
    const rowLabel = r.label ?? String(r.year ?? '');
    return `<text x="0" y="${y + 15}" font-size="12.5" fill="#1d2939">${rowLabel}</text><rect x="${labelW}" y="${y}" width="${bw.toFixed(1)}" height="20" rx="4" fill="${fill}"/><text x="${labelW + bw + 8}" y="${y + 15}" font-size="12.5" font-weight="700" fill="#1d2939">${fmt(r.value, opts.decimals ?? 1)}${opts.suffix ?? ''}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.label ?? 'Grafik batang'}" xmlns="${NS}">${body}</svg>`;
}

// Donut chart with a centre total and a legend list beside it.
export function donutChart(rows, opts = {}) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const circ = 2 * Math.PI * r;
  const total = rows.reduce((s, row) => s + row.value, 0);
  const palette = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#db2777', '#059669'];
  let offset = 0;
  const rings = rows.map((row, i) => {
    const frac = row.value / total;
    const len = Math.max(0, frac * circ - 2);
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${palette[i % palette.length]}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += frac * circ;
    return el;
  }).join('');
  const legend = rows.map((row, i) => `<li><span class="swatch" style="background:${palette[i % palette.length]}"></span>${row.label}<b>${fmt(row.value, 1)}%</b></li>`).join('');
  const svg = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${opts.label ?? 'Grafik donat'}" xmlns="${NS}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef2f6" stroke-width="26"/>${rings}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="#1d2939">${opts.centre ?? fmt(total, 0)}</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="12" fill="#667085">${opts.centreLabel ?? 'total'}</text></svg>`;
  return `<div class="donut-wrap">${svg}<ul class="legend">${legend}</ul></div>`;
}

// Tiny sparkline for headline cards.
export function sparkline(values, opts = {}) {
  const w = opts.width ?? 120;
  const h = opts.height ?? 36;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => ((w - 4) * i) / (values.length - 1) + 2;
  const y = (v) => h - 4 - ((h - 8) * (v - min)) / span;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" xmlns="${NS}"><polyline points="${pts}" fill="none" stroke="#0f766e" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
