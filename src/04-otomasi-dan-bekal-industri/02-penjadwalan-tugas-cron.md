# 4.2 Otomasi Jadwal dengan Cron

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami format 5 kolom jadwal **`crontab`**, mampu menjadwalkan script Bash agar berjalan otomatis pada waktu tertentu, dan mampu memverifikasi hasil eksekusinya.

## Apa itu Cron?

**Cron** adalah *daemon* (layanan latar belakang) di Linux yang bertugas menjalankan perintah atau script secara **otomatis dan berulang** sesuai jadwal yang ditentukan (tiap menit, tiap jam, setiap hari pukul 02.00 pagi, atau setiap hari Minggu).

Daftar jadwal tugas disebut **Crontab (*Cron Table*)**.

## Membaca Format 5 Kolom Crontab

Setiap baris di `crontab` terdiri dari **5 kolom waktu** diikuti **perintah yang dijalankan**:

```text
┌───────────── Menit (0 - 59)
│ ┌───────────── Jam (0 - 23)
│ │ ┌───────────── Tanggal dalam bulan (1 - 31)
│ │ │ ┌───────────── Bulan (1 - 12)
│ │ │ │ ┌───────────── Hari dalam minggu (0 - 7, Minggu = 0 atau 7)
│ │ │ │ │
* * * * *  /path/lengkap/ke/script.sh
```

### Contoh Pola Jadwal yang Paling Sering Dipakai

| Pola Crontab | Arti Jadwal |
| :--- | :--- |
| `* * * * *` | Setiap **1 menit** sekali (cocok untuk uji coba) |
| `*/5 * * * *` | Setiap **5 menit** sekali |
| `0 * * * *` | Setiap **awal jam** (00:00, 01:00, 02:00, ...) |
| `0 2 * * *` | Setiap hari pukul **02:00 pagi** (waktu ideal untuk backup!) |
| `30 7 * * 1-5` | Setiap hari **Senin–Jumat** pukul **07:30 pagi** |
| `0 0 * * 0` | Setiap hari **Minggu** pukul **00:00** (mingguan) |
| `@reboot` | Otomatis dijalankan **satu kali setiap server selesai booting** |

## Mengelola Crontab

```bash
# Membuka & mengedit jadwal cron untuk user saat ini
crontab -e

# Melihat seluruh jadwal cron yang aktif saat ini
crontab -l

# Menghapus seluruh jadwal cron milik user saat ini (hati-hati!)
crontab -r
```

> Jika pertama kali menjalankan `crontab -e`, sistem akan meminta memilih editor—pilih **`nano`** (biasanya angka `1`).

## Praktik: Menjadwalkan Script Backup Otomatis

Misalkan kita ingin menjalankan `~/backup-web.sh` (dari Bab 4.1) **setiap hari pukul 02:00 pagi** dan mencatat seluruh output serta pesan error-nya ke dalam file log `/home/siswa/backups/cron.log`:

1. Jalankan `crontab -e`.
2. Tambahkan baris berikut di bagian paling bawah:
   ```cron
   0 2 * * * /home/siswa/backup-web.sh >> /home/siswa/backups/cron.log 2>&1
   ```
   *(Arti `2>&1`: gabungkan pesan error `stderr` ke dalam output `stdout` agar ikut tercatat di `cron.log`.)*
3. Simpan (`Ctrl+O`, Enter) dan keluar (`Ctrl+X`).
4. Verifikasi dengan `crontab -l`.

> **Tips Penting Agar Cron Tidak Gagal**:
> 1. **Selalu gunakan Absolute Path** (misal `/home/siswa/backup-web.sh`, bukan `./backup-web.sh` atau `~/backup-web.sh`).
> 2. Pastikan script sudah punya izin eksekusi (`chmod +x`).
> 3. Untuk **menguji coba di lab** tanpa menunggu jam 2 pagi, ubah sementara jadwal menjadi `* * * * *` (setiap menit), tunggu 1–2 menit, cek isi `cron.log`, lalu kembalikan ke `0 2 * * *`.

## Memeriksa Log Eksekusi Cron

```bash
# Memastikan layanan cron aktif
systemctl status cron

# Melihat riwayat cron yang dieksekusi sistem (Ubuntu/Debian)
grep CRON /var/log/syslog | tail -n 15
```

---

## Latihan & Evaluasi 4.2

### A. Kuis Membaca Jadwal Crontab
Terjemahkan jadwal berikut ke dalam bahasa Indonesia:
1. `15 6 * * *`
2. `*/10 * * * *`
3. `0 18 * * 5`

### B. Tugas Praktikum
1. Buat script sederhana `/home/$USER/catat-waktu.sh` yang mencetak tanggal, waktu, dan penggunaan RAM (`free -m | grep Mem`) dalam satu baris.
2. Jadwalkan script tersebut di `crontab -e` agar berjalan **setiap 1 menit** (`* * * * *`) dan menyimpan output-nya ke `/home/$USER/monitor-ram.log`.
3. Tunggu 3 menit, cek isi `monitor-ram.log` (harus ada minimal 3 baris waktu berbeda), lalu hapus jadwal 1 menitan tersebut agar disk tidak penuh.
