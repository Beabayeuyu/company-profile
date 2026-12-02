FOLDER LOGO LOKAL

Logo utama perusahaan: bintang-mitra-safindo.png (sudah tersedia).

App.jsx memanggil logo brand dari folder ini menggunakan pola:
/images/brands/nama-file.svg

Seluruh 49 brand pada section "Nama-nama brand" kini memiliki file SVG lokal:

- 9 brand memakai brand mark dari paket Simple Icons (3M, ABB, BOSCH, HAVELLS,
  MikroTik, Mitsubishi Electric, Panasonic, Schneider Electric, SIEMENS).
- 40 brand lainnya memakai wordmark tipografi SVG yang dibuat otomatis oleh
  scripts/download-brand-logos.mjs, sehingga tidak ada lagi tile kosong.

Catatan: wordmark dibuat sebagai identifikasi nama merek, bukan logo resmi.
Ganti file SVG apa pun dengan logo resmi dari brand guidelines bila tersedia,
selama nama file tetap sama dengan daftar di brand-assets-manifest.json.

REGENERATE ASSETS
Run from the project root: npm install && npm run download:brand-logos
The script rewrites all SVG files, brand-assets-manifest.json, and
download-report.json. It never downloads logos from a CDN.

Untuk menambah brand baru: tambahkan entri { name, file, slug?, color } pada
array `brands` di scripts/download-brand-logos.mjs, jalankan ulang script, lalu
tambahkan pasangan [name, file] di brandGroups pada src/App.jsx.
