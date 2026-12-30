# 3.2 Penjadwalan Tugas (Cron) & Dasar Bash Script

> **Target Belajar**: Memahami cara membaca jadwal `cron`, mengaudit cron job mencurigakan di sistem, serta menulis dan membaca *bash script* sederhana.

## 1. Apa Itu Cron?

**Cron** adalah penjadwal otomatis di Linux untuk menjalankan perintah atau script secara berkala (misal backup database setiap tengah malam). Di dunia keamanan siber, penyerang juga sering menyisipkan *backdoor* di cron agar tetap bertahan (*persistence*) meski sistem di-reboot.

### Membaca Format 5 Kolom Waktu Cron
```text
┌───────────── menit (0 - 59)
│ ┌───────────── jam (0 - 23)
│ │ ┌───────────── tanggal (1 - 31)
│ │ │ ┌───────────── bulan (1 - 12)
│ │ │ │ ┌───────────── hari dalam minggu (0 - 7, 0 & 7 = Minggu)
│ │ │ │ │
* * * * *  <user>  <perintah>
```

Contoh baca jadwal:
- `*/5 * * * *` → dijalankan **setiap 5 menit**.
- `0 2 * * *` → dijalankan setiap hari pukul **02:00**.
- `30 8 * * 1` → dijalankan setiap hari **Senin pukul 08:30**.

## 2. Lokasi Cron yang Wajib Diaudit

```bash
# 1. Cron pribadi milik user saat ini
crontab -l

# 2. Cron pribadi milik root
sudo crontab -l

# 3. Cron sistem (paling sering dipakai layanan & attacker!)
cat /etc/crontab
ls -la /etc/cron.d/
cat /etc/cron.d/*

# 4. Folder periodik harian/jam/mingguan
ls -la /etc/cron.hourly /etc/cron.daily /etc/cron.weekly
```

> **Tanda Bahaya di Cron**: Jika kamu menemukan cron yang dijalankan sebagai **`root`**, tetapi menunjuk ke script di `/tmp/` atau script dengan permission `777` (bisa diedit siapa saja), itu adalah celah **Privilege Escalation** kritis!

## 3. Pengenalan Bash Script Sederhana

*Bash script* hanyalah file teks berisi kumpulan perintah terminal yang dijalankan berurutan. Baris pertama wajib diawali **shebang** (`#!/usr/bin/env bash`):

```bash
#!/usr/bin/env bash
set -euo pipefail

NAMA_HOST="$(hostname)"
WAKTU="$(date '+%Y-%m-%d %H:%M:%S')"

echo "[$WAKTU] Cek cepat host: $NAMA_HOST"
echo "Pemakaian disk root:"
df -h /
```

Cara menjalankan script di atas:
```bash
chmod +x cek-host.sh
./cek-host.sh
```

- `set -euo pipefail`: praktik aman agar script langsung berhenti jika ada perintah gagal atau variabel kosong.

---

## Latihan & Evaluasi 3.2

1. Kapan perintah dengan jadwal `15 */2 * * *` akan dieksekusi?
2. Mengapa cron job milik `root` yang memanggil `/tmp/healthcheck.sh` ber-permission `777` sangat berbahaya?
3. **(Praktikum)** Buat script `info.sh` yang mencetak hasil `whoami`, `hostname`, dan `uptime`, beri izin eksekusi (`chmod +x`), lalu jalankan dengan `./info.sh`.
