# 2.2 Remote Server (SSH) & Firewall (UFW)

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu memasang dan mengamankan layanan **OpenSSH**, mengatur login tanpa password dengan **SSH Key**, serta membatasi akses port server menggunakan **Firewall (`ufw`)**.

## Instalasi & Verifikasi OpenSSH Server

Di dunia nyata, kita jarang duduk langsung di depan monitor server. Semua konfigurasi dilakukan dari laptop admin menggunakan **SSH (*Secure Shell*)**.

```bash
# Pasang paket OpenSSH Server
sudo apt update
sudo apt install -y openssh-server

# Pastikan layanan ssh aktif dan otomatis berjalan saat boot
sudo systemctl enable --now ssh
systemctl status ssh
```

Uji koneksi dari komputer klien (Terminal Linux, macOS, atau PowerShell Windows):

```bash
ssh username@192.168.56.10
```

## Hardening Dasar OpenSSH

Secara default, port SSH (`22`) adalah target utama serangan *brute-force* di internet. Lakukan pengamanan dasar pada `/etc/ssh/sshd_config`:

```bash
# Backup konfigurasi asli terlebih dahulu
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak

# Edit konfigurasi SSH
sudo nano /etc/ssh/sshd_config
```

Beberapa pengaturan keamanan dasar yang umum diterapkan:

```text
# 1. Larang login langsung sebagai root (wajib pakai user biasa + sudo)
PermitRootLogin no

# 2. Batasi maksimal percobaan login yang gagal
MaxAuthTries 3

# 3. (Opsional) Ubah port default 22 ke port kustom, misal 2222
# Port 2222
```

Uji sintaks konfigurasi sebelum restart agar tidak terkunci keluar (*lockout*):

```bash
sudo sshd -t
sudo systemctl restart ssh
```

## Login Lebih Aman dengan SSH Key

Menggunakan **SSH Key** (pasangan kunci publik & privat) jauh lebih aman dan praktis daripada mengetik password berulang kali.

Jalankan perintah berikut **di komputer klien (laptop admin)**:

```bash
# 1. Buat pasangan kunci Ed25519 (tekan Enter untuk lokasi default)
ssh-keygen -t ed25519 -C "admin-smkm"

# 2. Salin kunci publik ke server
ssh-copy-id username@192.168.56.10

# 3. Uji login — sekarang langsung masuk tanpa mengetik password akun server!
ssh username@192.168.56.10
```

> **Catatan**: Kunci publik (`id_ed25519.pub`) boleh dibagikan ke server mana pun (tersimpan di `~/.ssh/authorized_keys` server). Sebaliknya, **kunci privat (`id_ed25519`) bersifat sangat rahasia** dan tidak boleh diberikan kepada siapa pun.

## Mengamankan Server dengan Firewall (`ufw`)

**UFW (*Uncomplicated Firewall*)** adalah antarmuka yang mudah digunakan untuk mengelola firewall Linux (`iptables`/`nftables`). Prinsip dasar firewall server adalah: **blokir semua koneksi masuk secara default, lalu buka hanya port layanan yang dibutuhkan**.

```bash
# 1. Atur kebijakan default: tolak semua koneksi masuk, izinkan keluar
sudo ufw default deny incoming
sudo ufw default allow outgoing

# 2. WAJIB: Izinkan port SSH TERLEBIH DAHULU sebelum mengaktifkan UFW!
sudo ufw allow OpenSSH
# (Jika port SSH diubah ke 2222, gunakan: sudo ufw allow 2222/tcp)

# 3. Izinkan port layanan lain sesuai kebutuhan (misal HTTP & HTTPS)
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# 4. Aktifkan firewall
sudo ufw enable

# 5. Cek status dan daftar aturan yang aktif
sudo ufw status verbose
```

Contoh output `sudo ufw status numbered`:
```text
Status: active

     To                         Action      From
     --                         ------      ----
[ 1] OpenSSH                    ALLOW IN    Anywhere
[ 2] 80/tcp                     ALLOW IN    Anywhere
[ 3] 443/tcp                    ALLOW IN    Anywhere
```

Untuk menghapus aturan tertentu (misalnya aturan nomor 3):
```bash
sudo ufw delete 3
```

> **Kesalahan Fatal yang Sering Terjadi**: Mengaktifkan `sudo ufw enable` **sebelum** menjalankan `sudo ufw allow OpenSSH` akan langsung memutus akses SSH-mu ke server! Selalu izinkan SSH lebih dulu.

---

## Latihan & Evaluasi 2.2

### A. Pertanyaan Pemahaman
1. Mengapa `PermitRootLogin no` sangat dianjurkan pada konfigurasi OpenSSH Server?
2. Apa perbedaan fungsi antara file `id_ed25519` dan `id_ed25519.pub`?
3. Mengapa urutan perintah `ufw allow OpenSSH` harus dijalankan sebelum `ufw enable`?

### B. Tugas Praktikum
1. Pasang `openssh-server` di VM Ubuntu Server dan pastikan kamu berhasil login via SSH dari komputer klien/host.
2. Ubah `PermitRootLogin` menjadi `no`, validasi dengan `sudo sshd -t`, lalu restart service `ssh`.
3. Aktifkan **UFW** dengan aturan hanya mengizinkan `OpenSSH` (port `22/tcp`). Verifikasi dengan `sudo ufw status verbose` dan pastikan koneksi SSH tetap berjalan normal.
