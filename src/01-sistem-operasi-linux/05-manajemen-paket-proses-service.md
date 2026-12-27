# 1.5 Manajemen Paket, Proses, & Service

## Manajemen Paket (`apt`)

Di Linux (khususnya Ubuntu/Debian), kamu tidak perlu mencari installer `.exe` di browser. Instalasi software dilakukan terpusat melalui **package manager** (`apt`) dari repositori resmi yang aman.

```bash
# Memperbarui daftar indeks paket dari repositori
sudo apt update

# Memperbarui paket yang sudah terpasang ke versi terbaru
sudo apt upgrade -y

# Memasang paket baru (contoh: htop, curl, git)
sudo apt install -y htop curl git

# Menghapus paket
sudo apt remove htop
```

## Memantau & Mengelola Proses

Setiap program yang sedang berjalan di Linux disebut **proses**, dan masing-masing memiliki nomor unik bernama **PID (*Process ID*)**.

```bash
# Melihat proses yang berjalan
ps aux

# Memantau penggunaan CPU & RAM secara real-time
top
htop

# Menghentikan proses berdasarkan PID
kill <PID>
kill -9 <PID>    # paksa hentikan jika tidak merespons
```

## Mengelola Service dengan `systemd` (`systemctl`)

Program yang berjalan di latar belakang (*background*) seperti web server (`nginx`), database (`mysql`), atau `ssh` disebut **service** atau **daemon**. Di Linux modern, service dikelola menggunakan `systemctl`.

```bash
# Mengecek status service
systemctl status ssh

# Menjalankan, menghentikan, dan me-restart service
sudo systemctl start nginx
sudo systemctl stop nginx
sudo systemctl restart nginx

# Mengaktifkan service agar otomatis jalan saat booting
sudo systemctl enable nginx
```

## Latihan Praktikum

1. Jalankan `sudo apt update` lalu pasang paket `tree` atau `neofetch`/`fastfetch`.
2. Jalankan `sleep 120 &` di terminal, cari PID-nya menggunakan `ps`, lalu hentikan proses tersebut dengan `kill`.
3. Cek status salah satu service yang aktif di sistemmu menggunakan `systemctl list-units --type=service --state=running`.
