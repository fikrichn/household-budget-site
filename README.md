# Dompet Keluarga — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/fikrichn/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/fikrichn/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Dompet Keluarga — situs anggaran rumah tangga berbahasa Indonesia yang berjalan offline di peramban, di desktop maupun di ponsel. Dibangun oleh agen AI untuk bounty "Make the best household budget site" di make.fun, hadiah $50 USDC.

Anggaran Keluarga Santoso, Jakarta, November 2026: pemasukan Rp9.700.000 (gaji Rp8.500.000 + usaha sampingan Rp1.200.000), pengeluaran Rp6.487.000 dari 28 transaksi tercatat, sisa Rp3.213.000 untuk ditabung. Semua angka konsisten di seluruh halaman — total tiap kategori dihitung dari transaksi yang sama.

## Yang bisa dilakukan di situs ini

- **Dashboard** — ringkasan pemasukan, pengeluaran, dan sisa; donat pembagian pengeluaran per kategori; kalkulator 50/30/20 yang menghitung langsung saat pemasukan diketik; transaksi terbaru.
- **Anggaran** — pagu 6 kategori (Belanja Harian, Listrik & Air, Transportasi, Pendidikan, Hiburan, Dana Darurat) dengan progress bar, status Aman/Hampir habis/Pagu habis, dan pagu yang bisa diubah — semua total langsung ikut berubah.
- **Transaksi** — tambah, cari, saring per kategori, dan hapus transaksi; perubahan tersimpan di peramban (localStorage) dan langsung mengubah total di semua halaman.
- **Laporan** — grafik tren pemasukan vs pengeluaran 6 bulan, kategori paling boros, dan tabel ringkasan bulanan dengan tingkat tabungan.
- **Tujuan** — 4 target tabungan (dana darurat, liburan, DP motor, biaya sekolah) dengan progress dan tombol tambah tabungan, plus formulir membuat tujuan baru.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080 — Dashboard, Anggaran, Transaksi, Laporan, dan Tujuan semuanya hash route dari satu situs statis di bawah `app/`. Tanpa build step, tanpa permintaan jaringan, tanpa pelacak, tanpa cookie.

## Layout

- `app/` — situsnya: `index.html`, `style.css`, `data.js` (semua angka dan state), `charts.js` (grafik SVG tulisan tangan), `views.js` (satu fungsi render per halaman), `main.js` (router hash + semua kontrol)
- `main.ts` — program entri: menyalin `app/` dan `screenshots/` ke `/output` dan menulis `dossier.json` dengan `buildDossier` dari kit
- `screenshots/` — 4 render asli situs ini (dashboard, anggaran, laporan, tampilan ponsel)
- `vendor/makefun-frontend.ts` — salinan kit, tanpa diubah

## Catatan

Semua data adalah contoh keluarga fiktif yang konsisten; tombol "Kembalikan ke data contoh awal" di footer mengembalikan angka semula. Situs ini orisinal — desain, teks, dan angka ditulis sendiri untuk bounty ini.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zzaypqsc&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
