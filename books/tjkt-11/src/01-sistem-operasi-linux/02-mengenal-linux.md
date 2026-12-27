# 1.2 Mengenal Linux

> **Target Belajar**: Setelah membaca bab ini, kamu memahami sejarah singkat Linux, konsep *open source*, perbedaan kernel dan distro, serta siap menyiapkan lingkungan belajar Linux sendiri.

## Sejarah Singkat Linux

Pada tahun **1991**, **Linus Torvalds**—saat itu mahasiswa ilmu komputer di Universitas Helsinki, Finlandia—mulai menulis kernel sistem operasi sendiri sebagai proyek hobi yang gratis dan terbuka. Ia membagikannya ke internet sehingga programmer dari seluruh dunia bisa ikut memperbaiki dan mengembangkannya.

Di sisi lain, sejak tahun 1983, **Richard Stallman** telah membangun proyek **GNU** yang berisi banyak perangkat lunak bebas (compiler `gcc`, shell `bash`, utilitas file `coreutils`, dan lainnya), tetapi belum memiliki kernel yang matang.

Ketika **kernel Linux** digabungkan dengan **perangkat lunak GNU**, lahirlah sistem operasi lengkap yang dikenal sebagai **GNU/Linux** atau populer disebut **Linux**.

## Mengenal Open Source & Lisensi Bebas

Linux dirilis di bawah lisensi **GPL (*GNU General Public License*)**. Artinya, siapa pun bebas untuk:

1. **Menggunakan** sistem operasi untuk keperluan pribadi, pendidikan, maupun komersial tanpa biaya lisensi.
2. **Mempelajari** kode sumbernya (*source code*) untuk memahami cara kerjanya.
3. **Memodifikasi** sesuai kebutuhan (misalnya membuat distro khusus sekolah atau router).
4. **Mendistribusikan ulang** versi asli maupun hasil modifikasinya.

> **Penting**: *Open source* bukan hanya soal "gratis", melainkan soal **kebebasan, transparansi keamanan, dan kolaborasi global**.

## Kenapa Siswa SMK Wajib Kenal Linux?

- **Tulang Punggung Internet & Cloud**: Lebih dari 90% server cloud (AWS, Google Cloud, Azure), web server, dan container (Docker/Kubernetes) berjalan di Linux.
- **Standar Industri TKJ/TJKT & RPL/PPLG**: Administrasi server, konfigurasi jaringan, *cybersecurity*, hingga *deployment* aplikasi web modern sangat bergantung pada keterampilan Linux.
- **Stabil & Hemat Sumber Daya**: Server Linux bisa menyala berbulan-bulan bahkan bertahun-tahun tanpa perlu *restart*, dan bisa berjalan lancar di spesifikasi komputer lama.
- **Aman & Terstruktur**: Sistem hak akses multi-user dan repositori paket resmi membuat Linux lebih tahan terhadap virus/malware tradisional dibanding instalasi sembarangan.

## Kernel Linux vs Distro Linux

Banyak pemula mengira "Ubuntu" dan "Linux" adalah dua hal yang terpisah. Padahal:

```mermaid
flowchart LR
    K["Kernel Linux"] --> D["Distro Linux (Ubuntu, Debian, Fedora, Arch)"]
    G["Utilitas GNU (bash, ls, cp)"] --> D
    PM["Package Manager (apt, dnf, pacman)"] --> D
    UI["Desktop / CLI (GNOME, KDE, Server)"] --> D
```

Karena semua komponennya bisa dirakit sesuai kebutuhan, muncullah berbagai **Distro (Distribusi) Linux**:

| Keluarga Distro | Contoh Distro | Package Manager | Karakteristik & Penggunaan |
| :--- | :--- | :--- | :--- |
| **Debian** | Debian, Ubuntu, Linux Mint, Kali Linux | `apt` (`.deb`) | Dokumentasi melimpah, ramah pemula, populer untuk server & *security* |
| **Red Hat** | Fedora, RHEL, Rocky Linux, AlmaLinux | `dnf` (`.rpm`) | Standar perusahaan besar (*enterprise server*) |
| **Arch** | Arch Linux, Manjaro, EndeavourOS | `pacman` | *Rolling release* (selalu versi terbaru), kustomisasi penuh untuk pengguna lanjutan |
| **Alpine** | Alpine Linux | `apk` | Super ringan (~5 MB), favorit untuk image Docker / container |

> **Catatan Modul**: Seluruh praktik pada modul ini menggunakan perintah standar keluarga **Debian / Ubuntu** (`apt`) karena paling umum dijumpai di lab sekolah, ujian kompetensi (UKK), dan server cloud.

## Memilih Cara Belajar Linux

Kamu **tidak perlu menghapus Windows** di laptopmu untuk mulai praktik Linux. Pilih salah satu metode berikut sesuai kondisi perangkat:

| Metode | Kelebihan | Kekurangan | Rekomendasi |
| :--- | :--- | :--- | :--- |
| **Virtual Machine (VirtualBox / VMware)** | Aman, punya tampilan penuh, bisa *snapshot* & eksperimen jaringan antar-VM | Membutuhkan RAM minimal 4–8 GB | **Paling disarankan untuk praktikum lab SMK** |
| **WSL 2 (Windows Subsystem for Linux)** | Ringan, langsung terintegrasi dengan Windows 10/11 | Fokus pada terminal (CLI), bukan full VM | Sangat cocok untuk latihan CLI cepat di laptop Windows |
| **Live USB** | Tidak mengubah hard disk sama sekali | Data hilang saat restart (kecuali pakai *persistence*) | Cocok untuk mencoba distro atau *troubleshooting* PC |
| **Dual Boot** | Performa 100% native hardware | Perlu partisi disk dengan hati-hati | Cocok jika sudah nyaman memakai Linux sehari-hari |

### Tips Cepat Menjalankan WSL di Windows 10/11

Jika menggunakan laptop Windows, buka **PowerShell (Run as Administrator)** lalu jalankan:

```powershell
wsl --install -d Ubuntu
```

Setelah restart, kamu akan diminta membuat `username` dan `password` Linux, lalu langsung masuk ke terminal Ubuntu.

## Cek Informasi Sistem Linux Pertamamu

Setelah berhasil masuk ke terminal Linux, coba jalankan beberapa perintah perkenalan berikut:

```bash
# Melihat versi kernel dan arsitektur CPU
uname -a

# Melihat nama dan versi distro yang dipakai
cat /etc/os-release

# Melihat berapa lama sistem sudah menyala
uptime
```

Contoh output yang akan muncul:

```text
Linux smkm-lab 6.8.0-45-generic #45-Ubuntu SMP x86_64 GNU/Linux
PRETTY_NAME="Ubuntu 24.04.1 LTS"
```

---

## Latihan & Evaluasi 1.2

### A. Pertanyaan Pemahaman
1. Apa perbedaan antara **kernel Linux** dan **distro Linux**? Berikan 2 contoh distro beserta keluarga dasarnya.
2. Jelaskan 3 alasan mengapa Linux sangat dominan digunakan di lingkungan server dibandingkan sistem operasi desktop biasa.
3. Mengapa **Virtual Machine** lebih direkomendasikan daripada *dual boot* saat siswa baru pertama kali belajar administrasi Linux?

### B. Tugas Praktikum
1. Siapkan satu lingkungan Linux (Ubuntu di VirtualBox atau WSL).
2. Buka terminal dan jalankan `uname -a` serta `cat /etc/os-release`.
3. Catat **versi kernel**, **arsitektur CPU**, dan **nama distro** yang terpasang di mesinmu.
