// Grafik SVG tulisan tangan untuk Dompet Keluarga: donat pembagian pengeluaran,
// batang tren bulanan, dan batang perbandingan antar kategori. Tanpa library,
// tanpa gambar luar — semuanya digambar dari angka di data.js.

import { rupiah } from './data.js';

// Donat: irisan per kategori, dengan total di tengah.
export function donutChart(items, total) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 84;
  const inner = 58;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  const slices = items
    .map((item) => {
      const frac = total > 0 ? item.value / total : 0;
      const len = frac * circumference;
      const gap = frac > 0 ? 2 : 0;
      const dash = `${Math.max(0, len - gap)} ${circumference - Math.max(0, len - gap)}`;
      const out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${item.color}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" />`;
      offset += len;
      return out;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donat pembagian pengeluaran">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#efe6d8" stroke-width="26" />
    ${slices}
    <circle cx="${cx}" cy="${cy}" r="${inner}" fill="#fffdf8" />
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">${rupiah(total)}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">total belanja</text>
  </svg>`;
}

// Batang vertikal: pemasukan vs pengeluaran per bulan.
export function trendChart(months) {
  const w = 640;
  const h = 260;
  const padL = 8;
  const padB = 28;
  const padT = 14;
  const max = Math.max(...months.flatMap((m) => [m.income, m.expense]));
  const plotH = h - padT - padB;
  const slot = (w - padL * 2) / months.length;
  const barW = 26;
  const bars = months
    .map((m, i) => {
      const x = padL + i * slot + slot / 2;
      const hi = (m.income / max) * plotH;
      const he = (m.expense / max) * plotH;
      return `<rect x="${x - barW - 3}" y="${padT + plotH - hi}" width="${barW}" height="${hi}" rx="4" fill="#2e7d5b" />
      <rect x="${x + 3}" y="${padT + plotH - he}" width="${barW}" height="${he}" rx="4" fill="#d96c3f" />
      <text x="${x}" y="${h - 8}" text-anchor="middle" class="chart-axis">${m.month}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik tren pemasukan dan pengeluaran 6 bulan">
    <line x1="${padL}" y1="${padT + plotH}" x2="${w - padL}" y2="${padT + plotH}" stroke="#d8cbb6" stroke-width="1" />
    ${bars}
  </svg>`;
}

// Batang horizontal: pagu vs terpakai per kategori.
export function budgetBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.budget, r.spent)));
  return rows
    .map((r) => {
      const pctBudget = max > 0 ? (r.budget / max) * 100 : 0;
      const pctSpent = max > 0 ? (r.spent / max) * 100 : 0;
      const over = r.spent > r.budget;
      return `<div class="hbar-row">
      <div class="hbar-head"><span class="hbar-name">${r.name}</span><span class="hbar-nums">${rupiah(r.spent)} <em>dari ${rupiah(r.budget)}</em></span></div>
      <div class="hbar-track"><div class="hbar-budget" style="width:${pctBudget.toFixed(1)}%"></div><div class="hbar-spent${over ? ' over' : ''}" style="width:${pctSpent.toFixed(1)}%;background:${r.color}"></div></div>
    </div>`;
    })
    .join('');
}
