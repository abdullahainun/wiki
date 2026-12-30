# 5.1 Membaca Log Sistem & Olah Teks untuk Investigasi

> **Target Belajar**: Mengenal lokasi file log utama Linux (`/var/log`), membaca log systemd dengan `journalctl`, serta menyaring ribuan baris log menggunakan `grep`, `awk`, `sort`, dan `uniq` (bekal langsung **Forensics** & **SOC**).

## 1. File Log Utama di `/var/log/`

Ketika terjadi serangan (brute-force SSH, eksploitasi web, atau eskalasi hak akses), jejaknya hampir selalu terekam di `/var/log/`:

| File Log | Isi Utama | Dipakai untuk Mendeteksi |
|---|---|---|
| `/var/log/auth.log` | Login SSH, penggunaan `sudo`, perubahan user/password | Brute-force SSH, login tidak sah, penyalahgunaan `sudo` |
| `/var/log/syslog` | Pesan umum sistem, cron, daemon | Cron mencurigakan, service crash/restart |
| `/var/log/nginx/access.log` | Seluruh request HTTP masuk ke Nginx | SQLi, LFI, scanning directory, eksfiltrasi data |
| `/var/log/nginx/error.log` | Error aplikasi & konfigurasi Nginx | Percobaan eksploitasi yang memicu error |
| `/var/log/audit/audit.log` | Rekaman kernel dari `auditd` | Siapa yang mengubah `/etc/passwd` atau `/etc/sudoers` |

## 2. Membaca Log `systemd` dengan `journalctl`

Selain file teks di `/var/log/`, `systemd` menyimpan log seluruh service yang bisa dibaca dengan `journalctl`:

```bash
# Lihat 50 baris terakhir log layanan SSH
sudo journalctl -u ssh -n 50 --no-pager

# Lihat log sejak 1 jam terakhir
sudo journalctl --since "1 hour ago" --no-pager

# Pantau log layanan nginx secara real-time
sudo journalctl -u nginx -f
```

## 3. Teknik Olah Teks Cepat untuk Investigasi Log

Di soal **Log Forensics** atau saat menginvestigasi insiden, file log bisa berisi ribuan baris. Gabungkan perintah ini untuk menemukan pola dalam hitungan detik:

```bash
# 1. Cari semua percobaan login SSH yang gagal
sudo grep "Failed password" /var/log/auth.log

# 2. Hitung IP mana yang paling banyak melakukan brute-force SSH
sudo grep "Failed password" /var/log/auth.log \
  | awk '{for(i=1;i<=NF;i++) if($i=="from") print $(i+1)}' \
  | sort | uniq -c | sort -nr | head -n 10

# 3. Lihat 10 IP teratas yang mengakses web server Nginx
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -nr | head -n 10

# 4. Cari request HTTP mencurigakan (misal percobaan SQLi / Path Traversal)
grep -iE "union|select|\.\./|/etc/passwd|cmd=" /var/log/nginx/access.log
```

Penjelasan pipeline di atas:
- `awk '{print $1}'`: mengambil **kolom pertama** tiap baris (biasanya IP sumber di `access.log`).
- `sort`: mengurutkan baris agar baris yang sama berdekatan.
- `uniq -c`: menggabungkan baris identik sambil menghitung jumlah kemunculannya (`-c`).
- `sort -nr`: mengurutkan ulang secara angka (`-n`) dari terbesar ke terkecil (`-r`).

---

## Latihan & Evaluasi 5.1

1. File log mana yang pertama kali harus kamu periksa jika mencurigai ada serangan *brute-force* SSH?
2. Mengapa perintah `uniq -c` hampir selalu didahului oleh perintah `sort`?
3. **(Praktikum)** Jalankan `sudo journalctl -u ssh -n 20 --no-pager` di VM latihanmu dan temukan dari alamat IP mana sesi SSH-mu saat ini masuk.
