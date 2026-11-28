FOLDER LOGO LOKAL

Logo utama perusahaan: bintang-mitra-safindo.png (sudah tersedia).

App.jsx memanggil logo brand dari folder ini menggunakan pola:
/images/brands/nama-file.svg

Tambahkan file logo resmi dengan nama persis seperti daftar di brand-assets-manifest.json.
Format yang direkomendasikan: SVG; PNG transparan juga bisa digunakan jika ekstensi dan nama file pada App.jsx disesuaikan.

Catatan: ZIP ini belum berisi file logo resmi untuk seluruh 49 brand. Jika suatu file belum tersedia, website menampilkan nama brand sebagai fallback, bukan mengambil gambar dari CDN. Pastikan sumber dan izin penggunaan logo diperiksa sebelum publikasi.


AUTO-DOWNLOAD SCRIPT
Run from the project root: npm install && npm run download:brand-logos
This script generates local SVGs for brands found in the Simple Icons package and writes download-report.json.
It does not invent missing logos. Brands absent from the package remain listed as missing and need official assets supplied separately.
