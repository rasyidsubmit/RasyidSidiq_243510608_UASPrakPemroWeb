# Vitta — Simple Personal Finance

Vitta adalah aplikasi pencatatan keuangan pribadi (income & expense tracker) berbasis web. Seluruh data transaksi disimpan di `localStorage` browser, tanpa backend atau database, sehingga tetap persisten meskipun halaman di-refresh.

Dibuat untuk memenuhi Ujian Akhir Semester Praktikum Pemrograman Web — Universitas Islam Riau.

## ✨ Fitur Utama

- **Create** — tambah transaksi baru (tipe, nominal, kategori, tanggal, catatan)
- **Read** — lihat seluruh transaksi dalam daftar yang rapi
- **Update** — edit transaksi yang sudah ada
- **Delete** — hapus transaksi (dengan dialog konfirmasi)
- **Search** — cari transaksi berdasarkan catatan atau kategori
- **Filter** — filter berdasarkan tipe (pemasukan/pengeluaran) dan kategori
- **Ringkasan otomatis** — Total Balance, Total Income, dan Total Expense dihitung otomatis
- **Light / Dark mode** — mengikuti preferensi sistem, bisa diubah manual, tersimpan di localStorage
- **Responsive** — nyaman digunakan di mobile, tablet, maupun desktop

## 🎨 Konsep Desain

- **Modern Minimalist** dengan sentuhan **Soft Neumorphism** — setiap kartu, tombol, dan input dibangun dari satu warna permukaan (surface) yang sama, diberi bayangan ganda (terang di kiri-atas, gelap di kanan-bawah) sehingga terkesan timbul atau tenggelam secara halus.
- Palet warna diturunkan dari logo **Vitta** (huruf "V" bergradasi indigo-periwinkle): indigo pekat sebagai warna utama, hijau teal untuk pemasukan, merah lembut untuk pengeluaran.
- Tipografi: **Sora** untuk judul/angka (karakter geometris, tegas), **Inter** untuk teks isi.

## 🛠️ Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Browser `localStorage` (tanpa backend)

## 📁 Struktur Proyek

```
src/
├── components/
│   ├── Layout/          # Header, ThemeToggle
│   ├── Dashboard/       # BalanceOverview (hero), VMark (watermark brand)
│   ├── Transactions/    # Form, Modal, List, Item, SearchFilterBar
│   └── UI/              # Button, Input, Select, Modal, ConfirmDialog, EmptyState
├── context/
│   └── ThemeContext.tsx # Provider light/dark mode
├── hooks/
│   ├── useLocalStorage.ts  # Generic typed localStorage hook
│   └── useTransactions.ts  # CRUD + search + filter + summary
├── types/
│   └── transaction.ts   # Semua tipe & kategori transaksi
├── utils/
│   ├── formatCurrency.ts
│   └── id.ts
├── App.tsx
├── main.tsx
└── index.css             # Design tokens Tailwind v4 + utilitas neumorphism
```

## 🚀 Menjalankan Proyek

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build untuk production
npm run build
npm run preview
```

Buka `http://localhost:5173` di browser.

## 📝 Catatan

Data transaksi disimpan sepenuhnya di perangkat pengguna (localStorage), key: `vitta:transactions`. Menghapus data browser (cache/localStorage) akan menghapus seluruh riwayat transaksi.
