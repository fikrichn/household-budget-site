// Data dan state Dompet Keluarga — situs anggaran rumah tangga Keluarga Santoso,
// Jakarta, November 2026. Semua angka nyata dan konsisten: total pengeluaran tiap
// kategori dihitung dari daftar transaksi di bawah, dan total di Dashboard, Anggaran,
// Transaksi, dan Laporan memakai angka yang sama. State yang diubah pengunjung
// (tambah/hapus transaksi, ubah pagu, tambah tabungan) tersimpan di localStorage;
// kalau penyimpanan tidak tersedia, situs tetap jalan dengan data sesi ini.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  city: 'Jakarta',
  month: 'November 2026',
  members: 'Ayah, Ibu, dan 2 anak',
};

export const INCOME = [
  { source: 'Gaji Ayah (karyawan swasta)', amount: 8500000 },
  { source: 'Usaha sampingan Ibu (jualan online)', amount: 1200000 },
];

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja Harian', color: '#2e7d5b', budget: 2500000 },
  { id: 'listrik', name: 'Listrik & Air', color: '#d96c3f', budget: 650000 },
  { id: 'transport', name: 'Transportasi', color: '#2b6cb0', budget: 900000 },
  { id: 'pendidikan', name: 'Pendidikan', color: '#7c5cbf', budget: 1500000 },
  { id: 'hiburan', name: 'Hiburan', color: '#c98a1b', budget: 500000 },
  { id: 'darurat', name: 'Dana Darurat', color: '#8a6d3b', budget: 1000000 },
];

// 26 transaksi November 2026. Jumlah per kategori:
// Belanja Harian 2.145.000 · Listrik & Air 612.000 · Transportasi 845.000
// Pendidikan 1.500.000 · Hiburan 385.000 · Dana Darurat 1.000.000
// Total pengeluaran: Rp6.487.000 dari pemasukan Rp9.700.000.
export const TRANSACTIONS_DEFAULT = [
  { id: 1, date: '2026-11-01', desc: 'SPP anak (bulan November)', cat: 'pendidikan', amount: 850000 },
  { id: 2, date: '2026-11-01', desc: 'Setoran dana darurat ke tabungan', cat: 'darurat', amount: 1000000 },
  { id: 3, date: '2026-11-01', desc: 'Belanja pasar tradisional', cat: 'belanja', amount: 185000 },
  { id: 4, date: '2026-11-02', desc: 'Bensin motor', cat: 'transport', amount: 100000 },
  { id: 5, date: '2026-11-03', desc: 'Belanja supermarket', cat: 'belanja', amount: 320000 },
  { id: 6, date: '2026-11-04', desc: 'Langganan streaming film', cat: 'hiburan', amount: 54000 },
  { id: 7, date: '2026-11-05', desc: 'Token listrik 200 ribu + 100 ribu', cat: 'listrik', amount: 300000 },
  { id: 8, date: '2026-11-06', desc: 'Belanja pasar tradisional', cat: 'belanja', amount: 210000 },
  { id: 9, date: '2026-11-07', desc: 'Bensin motor', cat: 'transport', amount: 100000 },
  { id: 10, date: '2026-11-08', desc: 'Buku & alat tulis anak', cat: 'pendidikan', amount: 230000 },
  { id: 11, date: '2026-11-09', desc: 'Warung sayur keliling', cat: 'belanja', amount: 95000 },
  { id: 12, date: '2026-11-10', desc: 'Tagihan air PDAM', cat: 'listrik', amount: 187000 },
  { id: 13, date: '2026-11-11', desc: 'Ojek online ke kantor', cat: 'transport', amount: 45000 },
  { id: 14, date: '2026-11-12', desc: 'Belanja supermarket', cat: 'belanja', amount: 385000 },
  { id: 15, date: '2026-11-13', desc: 'Nonton bioskop sekeluarga', cat: 'hiburan', amount: 180000 },
  { id: 16, date: '2026-11-14', desc: 'Bensin motor', cat: 'transport', amount: 100000 },
  { id: 17, date: '2026-11-15', desc: 'Les matematika anak', cat: 'pendidikan', amount: 420000 },
  { id: 18, date: '2026-11-15', desc: 'Belanja pasar tradisional', cat: 'belanja', amount: 175000 },
  { id: 19, date: '2026-11-16', desc: 'Servis motor + ganti oli', cat: 'transport', amount: 250000 },
  { id: 20, date: '2026-11-18', desc: 'Belanja supermarket', cat: 'belanja', amount: 290000 },
  { id: 21, date: '2026-11-20', desc: 'Token listrik', cat: 'listrik', amount: 125000 },
  { id: 22, date: '2026-11-21', desc: 'Bensin motor', cat: 'transport', amount: 100000 },
  { id: 23, date: '2026-11-21', desc: 'Warung sayur keliling', cat: 'belanja', amount: 120000 },
  { id: 24, date: '2026-11-22', desc: 'Makan di luar sekeluarga', cat: 'hiburan', amount: 151000 },
  { id: 25, date: '2026-11-24', desc: 'Belanja pasar tradisional', cat: 'belanja', amount: 165000 },
  { id: 26, date: '2026-11-25', desc: 'Ojek online ke kantor', cat: 'transport', amount: 50000 },
  { id: 27, date: '2026-11-26', desc: 'Belanja supermarket', cat: 'belanja', amount: 200000 },
  { id: 28, date: '2026-11-27', desc: 'Bensin motor', cat: 'transport', amount: 100000 },
];

// Tren 6 bulan terakhir (Juni–November 2026): pemasukan vs pengeluaran.
export const TREND = [
  { month: 'Jun', income: 9700000, expense: 6120000 },
  { month: 'Jul', income: 9700000, expense: 6340000 },
  { month: 'Agu', income: 9850000, expense: 6580000 },
  { month: 'Sep', income: 9700000, expense: 6210000 },
  { month: 'Okt', income: 9900000, expense: 6720000 },
  { month: 'Nov', income: 9700000, expense: 6487000 },
];

export const GOALS_DEFAULT = [
  { id: 'g1', name: 'Dana darurat 6 bulan', target: 12000000, saved: 7250000, note: 'Setoran rutin Rp1.000.000/bulan' },
  { id: 'g2', name: 'Liburan keluarga ke Yogyakarta', target: 5000000, saved: 2100000, note: 'Berangkat libur sekolah Juni 2027' },
  { id: 'g3', name: 'DP motor baru', target: 8000000, saved: 3400000, note: 'Motor lama sudah 9 tahun' },
  { id: 'g4', name: 'Biaya sekolah tahun ajaran baru', target: 6000000, saved: 1800000, note: 'Daftar ulang Juli 2027' },
];

const STORAGE_KEY = 'dompet-keluarga-v1';

function loadStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStored(patch) {
  try {
    const current = loadStored();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...patch }));
  } catch {
    // Penyimpanan tidak tersedia: perubahan tetap berlaku untuk sesi ini.
  }
}

const stored = loadStored();

export const state = {
  transactions: Array.isArray(stored.transactions) ? stored.transactions : TRANSACTIONS_DEFAULT.slice(),
  budgets: { ...Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])), ...(stored.budgets || {}) },
  goals: Array.isArray(stored.goals) ? stored.goals : GOALS_DEFAULT.map((g) => ({ ...g })),
  nextId: stored.nextId || 100,
};

export function totalIncome() {
  return INCOME.reduce((sum, item) => sum + item.amount, 0);
}

export function spentByCategory() {
  const spent = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (spent[t.cat] !== undefined) spent[t.cat] += t.amount;
  }
  return spent;
}

export function totalSpent() {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function totalBudget() {
  return CATEGORIES.reduce((sum, c) => sum + state.budgets[c.id], 0);
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: 'Lainnya', color: '#888888' };
}

export function addTransaction({ date, desc, cat, amount }) {
  const t = { id: state.nextId, date, desc, cat, amount };
  state.nextId += 1;
  state.transactions.push(t);
  saveStored({ transactions: state.transactions, nextId: state.nextId });
  return t;
}

export function removeTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveStored({ transactions: state.transactions });
}

export function setBudget(catId, amount) {
  state.budgets[catId] = amount;
  saveStored({ budgets: state.budgets });
}

export function addToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  saveStored({ goals: state.goals });
}

export function addGoal({ name, target, saved, note }) {
  const goal = { id: `g${Date.now()}`, name, target, saved: saved || 0, note: note || '' };
  state.goals.push(goal);
  saveStored({ goals: state.goals });
  return goal;
}

export function resetAll() {
  try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* abaikan */ }
  state.transactions = TRANSACTIONS_DEFAULT.slice();
  state.budgets = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget]));
  state.goals = GOALS_DEFAULT.map((g) => ({ ...g }));
  state.nextId = 100;
}

// Format Rp1.234.567
export function rupiah(n) {
  return `Rp${Math.round(n).toLocaleString('id-ID')}`;
}

// Format tanggal 2026-11-05 menjadi "5 Nov 2026".
export function tanggal(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${bulan[m - 1]} ${y}`;
}
