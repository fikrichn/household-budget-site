// Router dan pengendali Dompet Keluarga: hash route per halaman, delegasi event
// untuk semua formulir dan tombol, dan kalkulator 50/30/20 yang menghitung langsung.
//
//   #/            Dashboard
//   #/anggaran    Anggaran
//   #/transaksi   Transaksi
//   #/laporan     Laporan
//   #/tujuan      Tujuan Tabungan
//
// window.__shotReady bernilai false selama halaman dirender dan true setelah
// tampil, supaya skrip screenshot tahu kapan boleh memotret.

import { addGoal, addToGoal, addTransaction, removeTransaction, resetAll, rupiah, setBudget, state } from './data.js';
import { budget, dashboard, goals, missing, report, transactions } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];
const filter = { cat: 'semua', q: '' };

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\/?/, '').split('/')[0];
  let html;
  let title;
  if (route === '' || route === 'dashboard') {
    html = dashboard();
    title = 'Dompet Keluarga — Anggaran Rumah Tangga';
  } else if (route === 'anggaran') {
    html = budget();
    title = 'Anggaran | Dompet Keluarga';
  } else if (route === 'transaksi') {
    html = transactions(filter);
    title = 'Transaksi | Dompet Keluarga';
  } else if (route === 'laporan') {
    html = report();
    title = 'Laporan | Dompet Keluarga';
  } else if (route === 'tujuan') {
    html = goals();
    title = 'Tujuan Tabungan | Dompet Keluarga';
  } else {
    html = missing();
    title = 'Tidak ditemukan | Dompet Keluarga';
  }
  document.title = title;
  app.innerHTML = html;
  for (const link of navLinks) {
    const href = link.getAttribute('href') || '';
    const linkRoute = href.replace(/^#\/?/, '').split('/')[0];
    link.classList.toggle('active', linkRoute === route || (linkRoute === '' && route === ''));
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerenderKeepScroll() {
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
}

function calcUpdate() {
  const input = document.getElementById('calc-income');
  if (!input) return;
  const income = Math.max(0, Number(input.value) || 0);
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = rupiah(value);
  };
  set('calc-need', income * 0.5);
  set('calc-want', income * 0.3);
  set('calc-save', income * 0.2);
}

app.addEventListener('submit', (event) => {
  const form = event.target.closest('form[data-action]');
  if (!form) return;
  event.preventDefault();
  const action = form.dataset.action;
  const data = new FormData(form);
  if (action === 'set-budget') {
    const amount = Math.max(0, Math.round(Number(data.get('budget')) || 0));
    setBudget(form.dataset.cat, amount);
    rerenderKeepScroll();
  } else if (action === 'add-tx') {
    const desc = String(data.get('desc') || '').trim();
    const amount = Math.round(Number(data.get('amount')) || 0);
    const date = String(data.get('date') || '2026-11-28');
    const cat = String(data.get('cat') || 'belanja');
    if (!desc || amount < 1000) return;
    addTransaction({ date, desc, cat, amount });
    form.reset();
    const dateInput = form.querySelector('input[name="date"]');
    if (dateInput) dateInput.value = '2026-11-28';
    render();
    const note = document.getElementById('tx-note');
    if (note) note.textContent = `Tersimpan: ${desc} — ${rupiah(amount)}. Total bulan ini sekarang ${rupiah(state.transactions.reduce((s, t) => s + t.amount, 0))}.`;
  } else if (action === 'add-goal') {
    const amount = Math.round(Number(data.get('amount')) || 0);
    if (amount < 1000) return;
    addToGoal(form.dataset.id, amount);
    rerenderKeepScroll();
  } else if (action === 'new-goal') {
    const name = String(data.get('name') || '').trim();
    const target = Math.round(Number(data.get('target')) || 0);
    const saved = Math.max(0, Math.round(Number(data.get('saved')) || 0));
    const note = String(data.get('note') || '').trim();
    if (!name || target < 100000) return;
    addGoal({ name, target, saved: Math.min(saved, target), note });
    render();
  }
});

app.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action="del-tx"]');
  if (!btn) return;
  removeTransaction(Number(btn.dataset.id));
  rerenderKeepScroll();
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'calc-income') calcUpdate();
  if (event.target.id === 'filter-q') {
    filter.q = event.target.value;
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    const q = document.getElementById('filter-q');
    if (q) {
      q.focus();
      q.setSelectionRange(q.value.length, q.value.length);
    }
  }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'filter-cat') {
    filter.cat = event.target.value;
    render();
  }
});

document.getElementById('reset-data')?.addEventListener('click', () => {
  resetAll();
  render();
});

window.addEventListener('hashchange', render);
render();
