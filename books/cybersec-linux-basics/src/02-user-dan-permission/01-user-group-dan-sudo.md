# 2.1 Manajemen User, Group, & Hak Akses Sudo

> **Target Belajar**: Memahami perbedaan `root` dan user biasa, membaca struktur `/etc/passwd`, `/etc/shadow`, dan `/etc/group`, serta menggunakan `sudo` secara aman.

## 1. Konsep Multi-User: `root` vs User Biasa

Linux dirancang sejak awal sebagai sistem *multi-user*:
- **`root` (UID `0`)**: Superuser dengan kekuasaan penuh. Bisa membaca/menghapus file apa pun, mengubah konfigurasi jaringan, hingga merusak sistem.
- **User biasa (UID ≥ `1000`)**: Hanya punya kendali penuh di dalam `/home/<username>` miliknya sendiri.
- **System / Service user (UID `1`–`999`)**: Akun khusus untuk menjalankan layanan (misal `www-data` untuk Nginx, `postgres` untuk database) agar jika layanan diretas, penyerang tidak langsung menjadi `root`.

```bash
whoami          # cek siapa aku sekarang
id              # cek UID, GID, dan semua grup yang diikuti
w               # cek siapa saja yang sedang login saat ini
```

## 2. File Identitas Penting di `/etc/`

### a. `/etc/passwd` (bisa dibaca semua user)
Format tiap baris dipisahkan tanda titik dua (`:`):
```text
ubuntu:x:1000:1000:Ubuntu:/home/ubuntu:/bin/bash
  │    │  │    │     │         │          └─ Shell login (/bin/bash vs /usr/sbin/nologin)
  │    │  │    │     │         └──────────── Home directory
  │    │  │    │     └────────────────────── Keterangan (GECOS)
  │    │  │    └──────────────────────────── GID (Primary Group ID)
  │    │  └───────────────────────────────── UID (0 = root!)
  │    └──────────────────────────────────── Placeholder password (hash asli ada di /etc/shadow)
  └───────────────────────────────────────── Username
```

### b. `/etc/shadow` (hanya bisa dibaca `root` / grup `shadow`)
Menyimpan **hash password** serta kebijakan masa berlaku password. Jika kolom ke-2 diawali `!` atau `*`, artinya login password akun tersebut **dikunci**.

### c. `/etc/group`
Menyimpan daftar grup dan anggotanya. Cek anggota grup `sudo` dengan:
```bash
getent group sudo
```

## 3. Menggunakan `sudo` & Manajemen Akun Dasar

Alih-alih login terus-menerus sebagai `root`, praktik aman di Linux adalah login sebagai user biasa lalu memakai **`sudo`** hanya saat menjalankan perintah administratif:

```bash
# Menjalankan 1 perintah sebagai root
sudo apt update

# Membuat user baru beserta home directory dan shell bash
sudo useradd -m -s /bin/bash siswa1
sudo passwd siswa1

# Memasukkan user ke grup tertentu (-aG = append, JANGAN lupa huruf -a!)
sudo usermod -aG sudo siswa1

# Mengunci akun yang tidak dipakai lagi
sudo passwd -l siswa1
sudo usermod -s /usr/sbin/nologin siswa1

# Melihat hak sudo apa saja yang dimiliki sebuah user
sudo -l
sudo -l -U intern
```

> **Jebakan Klasik**: Menjalankan `usermod -G grupbaru user` **tanpa `-a`** akan **mengeluarkan** user dari semua grup lamanya (termasuk grup `sudo`)! Selalu gunakan **`-aG`**.

---

## Latihan & Evaluasi 2.1

1. Apa arti angka `0` pada kolom UID di `/etc/passwd`?
2. Mengapa layanan web seperti Nginx dijalankan oleh user `www-data` dan bukan `root`?
3. **(Praktikum)** Jalankan `id` dan `grep "/bin/bash" /etc/passwd` di VM latihanmu, lalu catat user mana saja yang bisa login interaktif.
