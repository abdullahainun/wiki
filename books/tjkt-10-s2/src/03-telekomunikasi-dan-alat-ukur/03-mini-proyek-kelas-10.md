# 3.3 Mini Proyek Terpadu Kelas 10

> **Tujuan Evaluasi**: Mengukur kesiapan menyeluruh siswa **Kelas 10 TKJ/TJKT (Fase E)** sebelum naik ke **Kelas 11 (Fase F)** — menggabungkan budaya K3LH, Perakitan/Instalasi OS, Python & Sistem Bilangan, serta Pengujian Alat Ukur/Kabel LAN.

## Skenario Proyek Akhir Tahun Kelas 10

Kamu bertugas menyiapkan **1 unit workstation praktikum siap pakai** di Lab SMK Maskumambang beserta utilitas Python kecil untuk membantu teknisi lab.

### Daftar Tugas Wajib

1. **Checklist K3LH & Persiapan Hardware (Semester 1)**
   - Siapkan meja kerja bersih sesuai prinsip 5R.
   - Lakukan pengecekan spesifikasi hardware PC/laptop (CPU, RAM, Storage, BIOS/UEFI Virtualization aktif).
2. **Instalasi Sistem Operasi di Virtual Machine (Semester 1)**
   - Buat VM di VirtualBox, instal **Ubuntu Desktop** (atau Windows) hingga selesai, pasang *Guest Additions*, dan buat 1 **Snapshot** bernama `Siap-Pakai`.
3. **Pembuatan & Pengujian Kabel LAN (Semester 1–2)**
   - Buat 1 kabel UTP **Straight-Through (`T568B`)** dan uji dengan **LAN Cable Tester** hingga pin 1–8 menyala berurutan sempurna.
4. **Program Utilitas Python (Semester 2)**
   - Jalankan program `tools_tjkt.py` (dari Bab 2.3) yang sudah kamu modifikasi agar mendukung 3 fitur:
     1. Konversi **Desimal (0–255) → Biner 8-bit**
     2. Konversi **Desimal → Heksadesimal**
     3. Generator daftar **IP Address Lab** sebanyak $N$ komputer.

## Rubrik Penilaian

| Aspek Penilaian | Bobot | Indikator Keberhasilan |
| :--- | :---: | :--- |
| **Penerapan K3LH & 5R** | 15% | Kerja aman, alat dikembalikan rapi, area lab bersih setelah praktik |
| **Instalasi OS di VM & Snapshot** | 30% | OS berjalan lancar di VirtualBox, resolusi baik, Snapshot tersedia |
| **Kabel UTP Straight (`T568B`)** | 25% | Urutan warna benar, jaket kabel terjepit rapi di RJ-45, lulus *LAN Tester* (1–8) |
| **Program Utilitas Python** | 30% | Program berjalan tanpa error, hasil konversi biner/heksa & generator IP akurat |
| **Total** | **100%** | |

> **Selamat Menuntaskan Kelas 10 (Fase E)!** Kamu kini siap melangkah ke **Kelas 11 — Semester 3** untuk mendalami **Jaringan Komputer, IPv4 Subnetting/VLSM, Protokol Inti, dan Routing Dasar**!
