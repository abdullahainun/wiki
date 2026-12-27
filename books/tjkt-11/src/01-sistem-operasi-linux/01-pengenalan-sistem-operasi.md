# 1.1 Pengenalan Sistem Operasi

> **Target Belajar**: Setelah membaca bab ini, kamu mampu menjelaskan peran sistem operasi, alur booting singkat, perbedaan kernel dan user space, serta ragam sistem operasi di dunia nyata.

## Apa itu Sistem Operasi?

**Sistem Operasi (*Operating System* / OS)** adalah perangkat lunak utama yang mengelola seluruh sumber daya **perangkat keras (*hardware*)** komputer dan menyediakan layanan dasar agar **aplikasi** serta **pengguna (*user*)** dapat bekerja dengan mudah dan aman.

### Analogi Sederhana

Bayangkan komputer sebagai sebuah **restoran**:
- **Hardware (CPU, RAM, Disk)** adalah dapur, kompor, panci, dan bahan makanan.
- **Pengguna** adalah pelanggan yang memesan makanan.
- **Aplikasi** adalah menu makanan yang ingin dinikmati.
- **Sistem Operasi** adalah **manajer dapur & koki utama** yang mengatur siapa memakai kompor mana, memastikan bahan tidak tercampur, dan mengantarkan pesanan ke meja yang tepat.

Tanpa sistem operasi, setiap aplikasi harus menulis kode sendiri hanya untuk membaca tombol keyboard atau menampilkan satu huruf di layar.

```text
+---------------------------------------------------+
|                 Pengguna (User)                   |
+---------------------------------------------------+
|   Aplikasi (Browser, VS Code, LibreOffice, Game)  |
+---------------------------------------------------+
|               Sistem Operasi (OS)                 |
|  +----------------------+----------------------+  |
|  |      User Space      |        Kernel        |  |
|  | (Shell, GUI, Daemon) | (CPU, RAM, FS, I/O)  |  |
|  +----------------------+----------------------+  |
+---------------------------------------------------+
|      Hardware (CPU, RAM, SSD/HDD, GPU, NIC)       |
+---------------------------------------------------+
```

## Fungsi Utama Sistem Operasi

1. **Manajemen Proses (*Process Management*)**
   - Mengatur program mana yang sedang berjalan, kapan harus bergantian memakai CPU (*CPU scheduling*), serta menangani komunikasi antar-proses.
   - Berkat fungsi ini, komputer bisa melakukan **multitasking** (misalnya memutar musik, membuka browser, dan mengunduh file secara bersamaan).
2. **Manajemen Memori (*Memory Management*)**
   - Mengalokasikan ruang RAM untuk setiap proses dan membersihkannya kembali saat program ditutup.
   - Memastikan satu program tidak membaca atau merusak memori milik program lain (*memory isolation*).
3. **Manajemen Penyimpanan & Sistem File (*Filesystem Management*)**
   - Mengubah blok-blok data mentah di SSD/HDD menjadi struktur **folder** dan **file** yang mudah dipahami manusia.
   - Contoh sistem file: `ext4` dan `btrfs` (Linux), `NTFS` (Windows), `APFS` (macOS), `FAT32`/`exFAT` (flashdisk).
4. **Manajemen Perangkat I/O (*Device Management*)**
   - Berkomunikasi dengan perangkat keras (keyboard, mouse, monitor, printer, kartu jaringan) melalui perantara bernama **driver**.
5. **Keamanan & Proteksi (*Security & Access Control*)**
   - Mengatur akun pengguna (*authentication*) dan hak akses (*authorization*) agar file penting sistem tidak terhapus secara tidak sengaja maupun oleh pihak yang tidak berwenang.

## Kernel vs User Space

Sistem operasi modern membagi lingkungan eksekusi menjadi dua zona untuk menjaga stabilitas dan keamanan:

| Aspek | Kernel Space (Inti OS) | User Space (Ruang Pengguna) |
| :--- | :--- | :--- |
| **Hak Akses Hardware** | Penuh (langsung mengakses CPU, RAM, disk) | Terbatas (tidak bisa menyentuh hardware langsung) |
| **Isi** | Kernel, *scheduler*, manajemen memori, *device driver* | Aplikasi, browser, shell (`bash`), GUI desktop |
| **Dampak jika Crash** | Sistem berhenti total (*Kernel Panic* / BSOD) | Hanya aplikasi tersebut yang tertutup (*force close*) |
| **Cara Berinteraksi** | Menjawab permintaan dari User Space | Meminta layanan kernel lewat **System Call** |

> **Contoh System Call**: Saat kamu menekan tombol *Save* di teks editor, aplikasi tidak langsung menulis ke SSD. Aplikasi memanggil *system call* (`open`, `write`, `close`), lalu **kernel** yang memeriksa izin dan menuliskan datanya ke disk.

## Bagaimana Komputer Menyala? (Alur Booting Singkat)

Saat tombol power ditekan, urutan berikut terjadi dalam hitungan detik:

```text
Power ON ──▶ BIOS / UEFI (cek hardware / POST)
                 │
                 ▼
            Bootloader (mis. GRUB di Linux)
                 │
                 ▼
            Kernel OS dimuat ke RAM
                 │
                 ▼
            Init / Systemd (menjalankan service & login screen)
```

1. **BIOS / UEFI**: Firmware di motherboard mengecek kondisi dasar hardware (*POST — Power-On Self-Test*) lalu mencari media penyimpanan yang bisa di-boot.
2. **Bootloader**: Program kecil (seperti **GRUB** di Linux) yang memilih dan memuat kernel OS ke dalam RAM.
3. **Kernel**: Menginisialisasi driver hardware dan me-mount sistem file utama (`/`).
4. **Init / `systemd`**: Proses pertama (PID `1`) yang menyalakan layanan latar belakang (jaringan, audio, tampilan login) hingga komputer siap digunakan.

## Antarmuka Sistem Operasi: GUI vs CLI

| Aspek | GUI (*Graphical User Interface*) | CLI (*Command Line Interface*) |
| :--- | :--- | :--- |
| **Bentuk** | Jendela, ikon, menu, klik mouse | Teks perintah di terminal / shell |
| **Kelebihan** | Intuitif untuk pemula, visual menarik | Sangat cepat, ringan, mudah diotomatisasi dengan script |
| **Konsumsi Resource** | Lebih besar (butuh RAM & GPU) | Sangat ringan (cocok untuk server) |
| **Penggunaan Umum** | Laptop/PC harian, desain grafis | Administrasi server, jaringan, cloud, DevOps |

## Jenis-Jenis Sistem Operasi

| Kategori | Contoh | Penggunaan Umum |
| :--- | :--- | :--- |
| **Desktop / Workstation** | Windows 11, macOS, Ubuntu Desktop, Fedora | Pekerjaan harian, pemrograman, desain, multimedia |
| **Server** | Ubuntu Server, Debian, RHEL, Rocky Linux | Web server, database, mail server, cloud computing |
| **Mobile** | Android (berbasis kernel Linux), iOS | Smartphone dan tablet |
| **Embedded / IoT** | Raspberry Pi OS, OpenWrt, MikroTik RouterOS | Router, kamera CCTV, mesin ATM, perangkat IoT |

---

## Latihan & Evaluasi 1.1

### A. Pertanyaan Pemahaman
1. Jelaskan dengan bahasamu sendiri mengapa aplikasi di *user space* tidak diperbolehkan mengakses hardware secara langsung.
2. Apa perbedaan dampak yang terjadi ketika sebuah aplikasi di *user space* mengalami *crash* dibandingkan jika *kernel* yang mengalami *crash*?
3. Urutkan tahapan *booting* dari komputer menyala hingga muncul layar login, dan jelaskan peran **bootloader**.
4. Mengapa sebagian besar server di dunia tidak menginstal antarmuka grafis (GUI) dan hanya menggunakan CLI?

### B. Tugas Pengamatan
Buka komputer atau laptop yang kamu gunakan sekarang, lalu catat:
- Nama dan versi sistem operasi yang terpasang.
- Jenis sistem file pada partisi utama (misal `NTFS`, `ext4`, atau `APFS`).
- 3 proses/aplikasi yang paling banyak memakan RAM saat ini (bisa dicek lewat *Task Manager* di Windows atau `top` di Linux).
