Gunakan akun pengujian di bawah ini untuk mencoba fitur kasir dan sinkronisasi stok:

- **Email:** `admin@gmail.co` *(akhiran `.co`, bukan `.com`)*
- **Password:** `admin123`

**Alur Pengujian Singkat:**
1. Masuk menggunakan kredensial di atas.
2. Pilih salah satu menu kebab untuk mencatat pesanan.
3. Buka menu **Stock** untuk melihat jumlah bahan baku berkurang secara otomatis sesuai resep.


# Kebab-Gatsu — Multi-Branch POS & Recipe-Based Inventory System

Sistem kasir (POS) multi-cabang dan kontrol stok otomatis anti-bocoran yang dirancang untuk mendukung operasional 35+ cabang Kebab Gatsu. Dibangun dan di-deliver dalam waktu 1 minggu untuk menutup celah selisih uang kas maupun manipulasi stok barang di lapangan.

## Masalah yang Diselesaikan
Pada operasional F&B dengan puluhan lapak, pencatatan transaksi dan stok secara manual rawan memicu kebocoran arus kas, selisih bahan baku, serta menyulitkan pemilik memantau kondisi tiap cabang secara langsung. Sistem ini mengunci akses per cabang dan mengotomatiskan pemotongan stok bahan baku berdasarkan takaran resep setiap kali transaksi terjadi.

## Fitur Utama
- **Isolasi Akses & Keamanan per Cabang:** Autentikasi dan Row Level Security (RLS) untuk memisahkan data transaksi serta stok antar 35+ lapak agar tidak terjadi tumpang tindih atau manipulasi akses.
- **Potong Stok Otomatis Berbasis Resep:** Logika pengurangan bahan baku otomatis sesuai komposisi resep setiap kali produk terjual, menjaga kesesuaian antara data stok di database dengan fisik barang di lapangan.
- **Pemantauan Arus Kas & Stok Real-Time:** Sinkronisasi data langsung menggunakan WebSockets sehingga pemilik bisnis dapat memantau rekap penjualan dan mutasi stok seluruh cabang tanpa pengecekan manual satu per satu.
- **Antarmuka Kasir Cepat & Intuitif:** Desain UI yang ringkas untuk mempercepat proses input pesanan dan meminimalkan kesalahan staf lapangan saat jam sibuk.

## Tech Stack
- **Frontend:** React.js, TypeScript, Vite, Tailwind CSS
- **Backend & Database:** Supabase (PostgreSQL / SQL)
- **Keamanan & Sinkronisasi:** Row Level Security (RLS), WebSockets (Realtime Sync), REST API
- **Tools:** Git, ESLint, NPM

## Alur Kerja Sistem
1. Staf kasir masuk menggunakan akun yang terisolasi khusus untuk cabang terkait.
2. Kasir menginput pesanan pelanggan melalui antarmuka POS.
3. Sistem memproses transaksi penjualan dan secara otomatis memotong stok bahan baku cabang sesuai takaran resep produk yang terjual.
4. Perubahan arus kas dan sisa stok langsung tersinkronisasi secara real-time ke dashboard pemantauan pemilik.

## Instalasi Lokal

1. Clone repository ini:
```bash
git clone https://github.com
cd Kebab-Gatsu
```

2. Install dependencies:
```bash
npm install
```

3. Buat file `.env` di root folder proyek dan sesuaikan konfigurasi Supabase:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Jalankan server development:
```bash
npm run dev
```

5. Untuk build produksi:
```bash
npm run build
```
