# smkm-docs

Portal dan repositori materi pembelajaran serta panduan praktikum **SMK Maskumambang**, menggunakan arsitektur **Monorepo Multi-Book** berbasis [mdBook](https://rust-lang.github.io/mdBook/).

## Struktur Repositori

```text
smkm-docs/
├── index.html                        # Halaman portal utama (pilih jurusan/mapel)
├── scripts/
│   └── build.sh                      # Script build semua book ke folder _site/
├── .github/workflows/
│   └── deploy.yml                    # Auto-deploy ke GitHub Pages saat push ke main
└── books/
    ├── tjkt-10-s1/                   # Buku Kelas 10 TKJ/TJKT (Semester 1 - Ganjil)
    ├── tjkt-10-s2/                   # Buku Kelas 10 TKJ/TJKT (Semester 2 - Genap)
    ├── tjkt-11-s3/                   # Buku Kelas 11 TKJ/TJKT (Semester 3 - Ganjil)
    ├── tjkt-11-s4/                   # Buku Kelas 11 TKJ/TJKT (Semester 4 - Genap)
    ├── tjkt-12-s5/                   # Buku Kelas 12 TKJ/TJKT (Semester 5 - Ganjil)
    └── tjkt-12-s6/                   # Buku Kelas 12 TKJ/TJKT (Semester 6 - Genap)
```

## Menjalankan Secara Lokal

### Preview 1 Buku Spesifik (Live Reload)
```bash
mdbook serve books/tjkt-11-s3 --open
# atau
mdbook serve books/tjkt-11-s4 --open
```

### Build Seluruh Portal & Semua Buku Sekaligus
```bash
bash scripts/build.sh
# Hasil build gabungan ada di _site/ (bisa dipreview dengan: python3 -m http.server -d _site 8000)
```

## Menambah Buku / Mapel Baru

1. Buat folder baru di dalam `books/` (misal `books/pplg-11/`), lalu inisialisasi dengan `mdbook init books/pplg-11`.
2. Tambahkan kartu link baru di `index.html` yang mengarah ke `./pplg-11/`.
3. Jalankan `bash scripts/build.sh` untuk memverifikasi seluruh portal, lalu commit dan push ke GitHub.

## Deploy ke GitHub Pages

Repositori ini sudah dilengkapi workflow `.github/workflows/deploy.yml`. Setelah push ke GitHub:
1. Buka **Settings → Pages** pada repositori GitHub.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Setiap kali ada *push* ke branch `main`, seluruh portal dan buku akan otomatis dibangun dan dipublikasikan.
