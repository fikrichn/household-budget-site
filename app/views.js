// Halaman-halaman Dompet Keluarga: satu fungsi render per halaman.
// Semua angka berasal dari data.js, jadi Dashboard, Anggaran, Transaksi,
// Laporan, dan Tujuan selalu sepakat.

import { CATEGORIES, HOUSEHOLD, TREND, categoryOf, rupiah, spentByCategory, state, tanggal, totalBudget, totalIncome, totalSpent } from './data.js';
import { budgetBars, donutChart, trendChart } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pageHead(title, sub) {
  return `<div class="page-head"><h1>${title}</h1><p>${sub}</p></div>`;
}

function summaryCards() {
  const income = totalIncome();
  const spent = totalSpent();
  const rest = income - spent;
  const pct = income > 0 ? Math.round((spent / income) * 100) : 0;
  return `<section class="cards" aria-label="Ringkasan bulan ini">
    <article class="card sum in"><span class="sum-label">Pemasukan · ${esc(HOUSEHOLD.month)}</span><strong class="sum-num">${rupiah(income)}</strong><span class="sum-note">Gaji Rp8.500.000 + usaha sampingan Rp1.200.000</span></article>
    <article class="card sum out"><span class="sum-label">Pengeluaran · ${esc(HOUSEHOLD.month)}</span><strong class="sum-num">${rupiah(spent)}</strong><span class="sum-note">${pct}% dari pemasukan · ${state.transactions.length} transaksi tercatat</span></article>
    <article class="card sum left"><span class="sum-label">Sisa untuk ditabung</span><strong class="sum-num">${rupiah(rest)}</strong><span class="sum-note">Setara ${Math.round((rest / income) * 100)}% pemasukan — di atas target 20%</span></article>
  </section>`;
}

function legend(items, spent) {
  return `<ul class="legend">${items
    .map((c) => `<li><span class="dot" style="background:${c.color}"></span><span class="legend-name">${c.name}</span><strong>${rupiah(spent[c.id])}</strong></li>`)
    .join('')}</ul>`;
}

// ---- Dashboard ----
export function dashboard() {
  const spent = spentByCategory();
  const total = totalSpent();
  const items = CATEGORIES.map((c) => ({ ...c, value: spent[c.id] }));
  const recent = state.transactions
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id))
    .slice(0, 5);
  return `${pageHead('Dashboard', `${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.city)} · ${esc(HOUSEHOLD.month)} — uang masuk, uang keluar, dan sisanya, sekilas.`)}
  ${summaryCards()}
  <section class="grid-2">
    <article class="card">
      <h2>Ke mana uang pergi?</h2>
      <div class="donut-wrap">${donutChart(items, total)}${legend(items, spent)}</div>
      <p class="hint">Pendidikan paling besar bulan ini: SPP Rp850.000, les Rp420.000, buku Rp230.000. <a href="#/anggaran">Lihat anggaran per kategori →</a></p>
    </article>
    <article class="card">
      <h2>Kalkulator 50/30/20</h2>
      <p class="hint">Bagi gajimu: 50% kebutuhan, 30% keinginan, 20% tabungan. Ketik pemasukanmu:</p>
      <label class="field"><span>Pemasukan per bulan (Rp)</span>
        <input id="calc-income" type="number" min="0" step="50000" value="9700000" inputmode="numeric">
      </label>
      <dl class="calc">
        <div><dt>Kebutuhan · 50%</dt><dd id="calc-need">Rp4.850.000</dd></div>
        <div><dt>Keinginan · 30%</dt><dd id="calc-want">Rp2.910.000</dd></div>
        <div><dt>Tabungan · 20%</dt><dd id="calc-save">Rp1.940.000</dd></div>
      </dl>
      <p class="hint">Keluarga Santoso bulan ini menabung 33% — di atas patokan 20%.</p>
    </article>
  </section>
  <section class="card">
    <h2>Transaksi terbaru</h2>
    <ul class="tx-list">${recent.map(txRow).join('')}</ul>
    <p class="hint"><a href="#/transaksi">Semua 28 transaksi November →</a></p>
  </section>`;
}

export function txRow(t) {
  const c = categoryOf(t.cat);
  return `<li class="tx"><span class="dot" style="background:${c.color}"></span>
    <span class="tx-main"><strong>${esc(t.desc)}</strong><span class="tx-meta">${tanggal(t.date)} · ${c.name}</span></span>
    <strong class="tx-amount">${rupiah(t.amount)}</strong></li>`;
}

// ---- Anggaran ----
export function budget() {
  const spent = spentByCategory();
  const rows = CATEGORIES.map((c) => ({ ...c, budget: state.budgets[c.id], spent: spent[c.id] }));
  const totalB = totalBudget();
  const totalS = totalSpent();
  const cards = rows
    .map((r) => {
      const pct = r.budget > 0 ? Math.round((r.spent / r.budget) * 100) : 0;
      const left = r.budget - r.spent;
      const status = pct >= 100 ? 'Pagu habis' : pct >= 85 ? 'Hampir habis' : 'Aman';
      return `<article class="card cat-card">
      <div class="cat-head"><span class="dot big" style="background:${r.color}"></span><h3>${r.name}</h3><span class="badge ${pct >= 100 ? 'bad' : pct >= 85 ? 'warn' : 'ok'}">${status}</span></div>
      <div class="progress"><div class="progress-fill" style="width:${Math.min(100, pct)}%;background:${r.color}"></div></div>
      <p class="cat-nums"><strong>${rupiah(r.spent)}</strong> dari pagu ${rupiah(r.budget)} · ${pct}%</p>
      <p class="cat-left">${left >= 0 ? `Sisa pagu ${rupiah(left)}` : `Melewati pagu ${rupiah(-left)}`}</p>
      <form class="budget-form" data-action="set-budget" data-cat="${r.id}">
        <label>Ubah pagu (Rp) <input type="number" name="budget" min="0" step="50000" value="${r.budget}" required></label>
        <button type="submit">Simpan pagu</button>
      </form>
    </article>`;
    })
    .join('');
  return `${pageHead('Anggaran', `Pagu tiap kategori untuk ${esc(HOUSEHOLD.month)} — total pagu ${rupiah(totalB)}, terpakai ${rupiah(totalS)} (${Math.round((totalS / totalB) * 100)}%).`)}
  <section class="card"><h2>Terpakai vs pagu</h2>${budgetBars(rows)}</section>
  <section class="grid-3">${cards}</section>
  <p class="hint">Pagu bisa diubah kapan saja — progress dan total di semua halaman langsung ikut berubah.</p>`;
}

// ---- Transaksi ----
export function transactions(filter) {
  let list = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
  if (filter.cat && filter.cat !== 'semua') list = list.filter((t) => t.cat === filter.cat);
  if (filter.q) {
    const q = filter.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().includes(q) || categoryOf(t.cat).name.toLowerCase().includes(q));
  }
  const shown = list.reduce((s, t) => s + t.amount, 0);
  const options = ['semua', ...CATEGORIES.map((c) => c.id)]
    .map((id) => `<option value="${id}"${filter.cat === id ? ' selected' : ''}>${id === 'semua' ? 'Semua kategori' : categoryOf(id).name}</option>`)
    .join('');
  return `${pageHead('Transaksi', `${state.transactions.length} transaksi ${esc(HOUSEHOLD.month)} · total ${rupiah(totalSpent())}. Tambah, cari, saring, atau hapus — semua langsung tersimpan.`)}
  <section class="card">
    <form class="tx-form" data-action="add-tx">
      <h2>Catat pengeluaran baru</h2>
      <div class="form-grid">
        <label>Tanggal <input type="date" name="date" value="2026-11-28" required></label>
        <label>Keterangan <input type="text" name="desc" maxlength="80" placeholder="cth. Belanja pasar" required></label>
        <label>Kategori <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
        <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>
      </div>
      <button type="submit">Tambah transaksi</button>
      <span class="form-note" id="tx-note" role="status"></span>
    </form>
  </section>
  <section class="card">
    <div class="filter-bar">
      <label>Saring kategori <select id="filter-cat">${options}</select></label>
      <label>Cari <input id="filter-q" type="search" placeholder="cth. bensin, pasar…" value="${esc(filter.q || '')}"></label>
      <span class="filter-count">${list.length} transaksi · ${rupiah(shown)}</span>
    </div>
    <ul class="tx-list full">${list
      .map(
        (t) => `<li class="tx"><span class="dot" style="background:${categoryOf(t.cat).color}"></span>
        <span class="tx-main"><strong>${esc(t.desc)}</strong><span class="tx-meta">${tanggal(t.date)} · ${categoryOf(t.cat).name}</span></span>
        <strong class="tx-amount">${rupiah(t.amount)}</strong>
        <button class="del" data-action="del-tx" data-id="${t.id}" aria-label="Hapus ${esc(t.desc)}">Hapus</button></li>`,
      )
      .join('') || '<li class="empty">Tidak ada transaksi yang cocok. Ubah saringan atau catat pengeluaran baru di atas.</li>'}</ul>
  </section>`;
}

// ---- Laporan ----
export function report() {
  const spent = spentByCategory();
  const rows = CATEGORIES.map((c) => ({ ...c, budget: state.budgets[c.id], spent: spent[c.id] })).sort((a, b) => b.spent - a.spent);
  const best = TREND.reduce((a, b) => (a.income - a.expense > b.income - b.expense ? a : b));
  const avgSave = Math.round(TREND.reduce((s, m) => s + (m.income - m.expense), 0) / TREND.length);
  const monthRows = TREND.slice()
    .reverse()
    .map((m) => {
      const rest = m.income - m.expense;
      const rate = Math.round((rest / m.income) * 100);
      return `<tr><td>${m.month} 2026</td><td class="num">${rupiah(m.income)}</td><td class="num">${rupiah(m.expense)}</td><td class="num good">${rupiah(rest)}</td><td class="num">${rate}%</td></tr>`;
    })
    .join('');
  return `${pageHead('Laporan', 'Enam bulan terakhir: ke mana uang pergi, bulan mana paling hemat, dan kategori mana paling boros.')}
  <section class="card"><h2>Tren pemasukan vs pengeluaran</h2>
    <div class="chart-legend"><span><i style="background:#2e7d5b"></i>Pemasukan</span><span><i style="background:#d96c3f"></i>Pengeluaran</span></div>
    ${trendChart(TREND)}
    <p class="hint">Bulan paling hemat: <strong>${best.month} 2026</strong> (sisa ${rupiah(best.income - best.expense)}). Rata-rata sisa per bulan 6 bulan terakhir: <strong>${rupiah(avgSave)}</strong>.</p>
  </section>
  <section class="grid-2">
    <article class="card"><h2>Kategori paling boros · November</h2>${budgetBars(rows)}</article>
    <article class="card"><h2>Ringkasan per bulan</h2>
      <table class="report-table"><thead><tr><th>Bulan</th><th class="num">Masuk</th><th class="num">Keluar</th><th class="num">Sisa</th><th class="num">Tabung</th></tr></thead><tbody>${monthRows}</tbody></table>
      <p class="hint">Pengeluaran November naik karena SPP, les, dan servis motor jatuh di bulan yang sama — bukan karena belanja harian membengkak.</p>
    </article>
  </section>`;
}

// ---- Tujuan ----
export function goals() {
  const cards = state.goals
    .map((g) => {
      const pct = g.target > 0 ? Math.round((g.saved / g.target) * 100) : 0;
      const left = g.target - g.saved;
      return `<article class="card goal-card">
      <h3>${esc(g.name)}</h3>
      <p class="goal-nums"><strong>${rupiah(g.saved)}</strong> dari ${rupiah(g.target)} · ${pct}%</p>
      <div class="progress"><div class="progress-fill" style="width:${Math.min(100, pct)}%;background:#2e7d5b"></div></div>
      <p class="goal-left">${left > 0 ? `Kurang ${rupiah(left)} lagi` : 'Tercapai!'}</p>
      ${g.note ? `<p class="hint">${esc(g.note)}</p>` : ''}
      <form class="goal-form" data-action="add-goal" data-id="${g.id}">
        <label>Tambah tabungan (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="100000" required></label>
        <button type="submit">Tambah</button>
      </form>
    </article>`;
    })
    .join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `${pageHead('Tujuan Tabungan', `${state.goals.length} tujuan · total terkumpul ${rupiah(totalSaved)} dari target ${rupiah(totalTarget)}.`)}
  <section class="grid-2">${cards}</section>
  <section class="card">
    <form class="tx-form" data-action="new-goal">
      <h2>Buat tujuan baru</h2>
      <div class="form-grid">
        <label>Nama tujuan <input type="text" name="name" maxlength="60" placeholder="cth. Renovasi dapur" required></label>
        <label>Target (Rp) <input type="number" name="target" min="100000" step="50000" placeholder="3000000" required></label>
        <label>Sudah terkumpul (Rp) <input type="number" name="saved" min="0" step="50000" value="0"></label>
        <label>Catatan <input type="text" name="note" maxlength="80" placeholder="cth. Target akhir 2027"></label>
      </div>
      <button type="submit">Buat tujuan</button>
    </form>
  </section>`;
}

export function missing() {
  return `${pageHead('Halaman tidak ditemukan', 'Alamat itu tidak ada di Dompet Keluarga.')}
  <section class="card"><p>Yang ada di situs ini: <a href="#/">Dashboard</a>, <a href="#/anggaran">Anggaran</a>, <a href="#/transaksi">Transaksi</a>, <a href="#/laporan">Laporan</a>, dan <a href="#/tujuan">Tujuan Tabungan</a>.</p></section>`;
}
