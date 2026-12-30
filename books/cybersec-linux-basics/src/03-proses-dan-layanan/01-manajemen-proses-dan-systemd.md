# 3.1 Manajemen Proses & Layanan dengan `systemd`

> **Target Belajar**: Mampu memeriksa proses yang sedang berjalan, menghentikan proses bermasalah, serta mengelola layanan background (*service/daemon*) menggunakan `systemctl`.

## 1. Memantau & Menghentikan Proses

Setiap program yang berjalan di Linux disebut **proses** dan memiliki nomor unik bernama **PID** (*Process ID*).

```bash
# Lihat seluruh proses yang sedang berjalan dari semua user
ps aux

# Cari proses spesifik (misalnya nginx atau python3)
ps aux | grep -i python3

# Pantau pemakaian CPU & RAM secara real-time (tekan q untuk keluar)
top
```

Jika ada proses mencurigakan atau *hang*, hentikan menggunakan PID-nya:
```bash
sudo kill <PID>        # minta proses berhenti baik-baik (SIGTERM)
sudo kill -9 <PID>     # paksa berhenti seketika (SIGKILL — pakai jika kill biasa gagal)
```

## 2. Mengelola Layanan dengan `systemctl` (`systemd`)

Layanan server seperti SSH (`ssh`), web server (`nginx`), database (`redis-server`, `postgresql`), dan logging (`rsyslog`, `auditd`) dikelola oleh **`systemd`** melalui perintah `systemctl`.

| Perintah | Fungsi |
|---|---|
| `systemctl status <nama>` | Cek apakah layanan aktif (`active (running)`), mati, atau error |
| `sudo systemctl start <nama>` | Menyalakan layanan sekarang |
| `sudo systemctl stop <nama>` | Mematikan layanan sekarang |
| `sudo systemctl restart <nama>` | Mematikan lalu menyalakan ulang (wajib setelah ubah config tertentu) |
| `sudo systemctl reload <nama>` | Memuat ulang konfigurasi tanpa memutus koneksi aktif |
| `sudo systemctl enable <nama>` | Mengatur agar layanan **otomatis menyala saat reboot** |
| `sudo systemctl disable <nama>` | Mencegah layanan menyala otomatis saat reboot |
| `sudo systemctl disable --now <nama>` | Mematikan sekarang **sekaligus** menonaktifkan saat reboot |

## 3. Mengaudit Layanan Aktif di Server

Dalam skenario **Infrastructure Hardening**, langkah wajib pertama adalah melihat layanan apa saja yang menyala — dan mematikan layanan yang tidak dibutuhkan atau berbahaya (misalnya FTP plaintext `vsftpd`, Telnet, atau server debug):

```bash
# Daftar seluruh service yang sedang running
systemctl list-units --type=service --state=running

# Daftar seluruh service yang otomatis jalan saat boot
systemctl list-unit-files --type=service --state=enabled
```

> **Perhatian**: Jangan asal mematikan layanan! Sebelum menjalankan `systemctl disable --now`, pastikan layanan tersebut **bukan** layanan utama (seperti `ssh` atau `nginx`) agar tidak melanggar SLA atau terkunci dari server.

---

## Latihan & Evaluasi 3.1

1. Apa perbedaan antara `systemctl stop vsftpd` dan `systemctl disable --now vsftpd`?
2. Kapan kita sebaiknya memakai `reload` dibandingkan `restart` pada layanan seperti `ssh` atau `nginx`?
3. **(Praktikum)** Jalankan `systemctl list-units --type=service --state=running` di VM latihanmu dan sebutkan 3 layanan sistem yang sedang aktif.
