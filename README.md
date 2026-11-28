# PT Bintang Mitra Safindo — Company Profile

Website company profile responsive berbasis React + Vite.

## Persyaratan
- Node.js 20.19+ atau 22.12+ (disarankan Node.js 22 LTS)
- npm yang disertakan dengan Node.js
- Koneksi internet saat pertama kali memasang dependency dan untuk memuat foto/brand logo eksternal.

## Instalasi dependency
Buka terminal pada folder project, lalu jalankan:

```bash
npm install
```

Perintah tersebut membaca `package.json`, memasang React, React DOM, Lucide React, Vite, dan plugin React Vite, sekaligus membuat `package-lock.json` sesuai versi yang terselesaikan pada komputer Anda.

## Menjalankan website
```bash
npm run dev
```

Buka URL lokal yang ditampilkan Vite (umumnya http://localhost:5173).

## Build untuk deployment
```bash
npm run build
```

Hasil produksi berada di folder `dist`. Untuk Vercel gunakan Build Command `npm run build` dan Output Directory `dist`.

## Preview hasil build
```bash
npm run preview
```

## Logo dan gambar
Logo resmi perusahaan disimpan lokal di `public/logo-bintang-mitra-safindo.png` dan digunakan pada header serta footer. Foto ilustrasi dan sebagian logo merek diambil dari layanan eksternal (Unsplash/Simple Icons) sehingga memerlukan internet. Foto tersebut adalah ilustrasi, bukan dokumentasi kegiatan aktual perusahaan.

## Catatan dependency
Folder `node_modules` tidak disertakan di ZIP karena ukurannya besar dan harus dipasang sesuai sistem operasi menggunakan `npm install`.


## Logo lokal
Semua logo ditempatkan di `public/images/brands/`. Logo utama perusahaan tersedia sebagai `bintang-mitra-safindo.png`. Daftar nama file logo brand yang dipanggil React tersedia pada `brand-assets-manifest.json`. Tambahkan aset resmi dengan nama file yang sama agar otomatis tampil. Jika aset belum ada, komponen menampilkan nama brand sebagai fallback tanpa mengambil logo dari CDN.


## Logo brand lokal

Jalankan `npm install` lalu `npm run download:brand-logos` untuk membuat SVG lokal bagi brand yang tersedia di paket Simple Icons. Hasil dan daftar yang belum ditemukan dicatat di `public/images/brands/download-report.json`. Script tidak membuat logo palsu untuk brand yang tidak tersedia. Logo perusahaan tetap menggunakan file lokal yang sudah disertakan.
