# 1.2 Mengenal Linux

## Sejarah Singkat Linux

Pada tahun **1991**, seorang mahasiswa dari Finlandia bernama **Linus Torvalds** membuat sebuah kernel sistem operasi secara gratis dan terbuka (*open source*) sebagai proyek pribadi. Kernel tersebut kemudian dinamai **Linux**.

Kernel Linux kemudian dipadukan dengan perangkat lunak dan utilitas dari proyek **GNU** (yang dipelopori oleh Richard Stallman), sehingga membentuk sistem operasi lengkap yang sering disebut **GNU/Linux** atau singkatnya **Linux**.

## Kenapa Belajar Linux Itu Penting?

- **Dominan di Dunia Server & Cloud**: Sebagian besar server web, cloud (AWS, GCP, Azure), dan superkomputer di dunia berjalan di atas Linux.
- **Gratis & Open Source**: Kode sumbernya terbuka, boleh dipelajari, dimodifikasi, dan didistribusikan secara legal tanpa biaya lisensi.
- **Ringan & Stabil**: Dapat berjalan di komputer berspesifikasi rendah hingga server berskala besar, serta jarang membutuhkan *restart*.
- **Ramah Developer & SysAdmin**: Dilengkapi *shell* dan tool bawaan yang sangat kuat untuk otomasi, pemrograman, dan administrasi jaringan.

## Mengenal Distro (Distribusi) Linux

Karena Linux bersifat terbuka, berbagai komunitas dan perusahaan mengemas kernel Linux bersama *package manager*, tampilan desktop, dan aplikasi bawaan masing-masing. Paket inilah yang disebut **Distro Linux**.

| Keluarga Distro | Contoh Distro | Package Manager | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **Debian** | Debian, Ubuntu, Linux Mint, Kali Linux | `apt` (`.deb`) | Pemula, desktop, server, keamanan siber |
| **Red Hat** | Fedora, RHEL, Rocky Linux, AlmaLinux | `dnf` (`.rpm`) | Enterprise server, workstation developer |
| **Arch** | Arch Linux, Manjaro, EndeavourOS | `pacman` | Pengguna lanjutan yang ingin kustomisasi penuh |

> **Rekomendasi untuk Praktikum**: Pada modul ini, contoh perintah manajemen paket akan menggunakan **Ubuntu / Debian** (`apt`) karena paling populer untuk pemula dan server.

## Cara Menyiapkan Lingkungan Belajar Linux

Kamu tidak harus menghapus Windows di laptop/PC untuk belajar Linux. Ada beberapa cara aman:

1. **Virtual Machine (VM)** *(disarankan untuk lab)*: Menggunakan **VirtualBox** atau **VMware** untuk menjalankan Ubuntu Desktop/Server di dalam Windows.
2. **WSL (Windows Subsystem for Linux)**: Menjalankan terminal Ubuntu langsung di Windows 10/11 dengan perintah `wsl --install`.
3. **Live USB**: Menjalankan Linux langsung dari flashdisk tanpa menginstal ke hard disk.
4. **Dual Boot**: Menginstal Linux berdampingan dengan Windows di satu komputer.

## Latihan Singkat

1. Jelaskan perbedaan antara **kernel Linux** dan **distro Linux**.
2. Jika kamu ingin membangun server web untuk latihan di lab sekolah, distro mana yang akan kamu pilih dan mengapa?
3. Siapkan minimal satu lingkungan Linux (VM VirtualBox atau WSL) dan pastikan kamu bisa membuka **Terminal**.
