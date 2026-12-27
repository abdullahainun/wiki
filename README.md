# smkm-docs

Repositori materi pembelajaran dan panduan praktikum **SMK Maskumambang**, dibangun menggunakan [mdBook](https://rust-lang.github.io/mdBook/).

## Menjalankan Secara Lokal

Pastikan `mdbook` sudah terpasang, lalu jalankan:

```bash
# Preview lokal dengan live-reload (default: http://localhost:3000)
mdbook serve --open

# Build HTML statis ke folder book/
mdbook build
```

## Struktur Repositori

```text
smkm-docs/
├── book.toml                          # Konfigurasi mdBook
├── src/
│   ├── SUMMARY.md                     # Daftar isi & struktur bab
│   ├── introduction.md                # Halaman pembuka
│   └── 01-sistem-operasi-linux/       # Modul 01: Sistem Operasi & Linux OS
└── book/                              # Output HTML (tidak di-commit ke Git)
```

## Menambah Materi Baru

1. Buat folder/file Markdown baru di dalam `src/`.
2. Daftarkan halamannya di `src/SUMMARY.md`.
3. Cek hasilnya dengan `mdbook serve`.
