# 1.6 Dasar Jaringan & Mini Praktikum

## Perintah Dasar Jaringan di Linux

Sebagai teknisi jaringan maupun pengembang aplikasi, kemampuan mengecek koneksi dan konfigurasi jaringan langsung dari terminal Linux sangat penting.

```bash
# Melihat alamat IP dan interface jaringan
ip a

# Melihat tabel routing (termasuk default gateway)
ip r

# Menguji konektivitas ke host lain (kirim 4 paket)
ping -c 4 8.8.8.8
ping -c 4 google.com

# Mengecek resolusi DNS
nslookup google.com

# Melihat port yang sedang terbuka / listening
ss -tulnp

# Menguji permintaan HTTP dari terminal
curl -I https://example.com
```

## Remote Access dengan SSH

**SSH (*Secure Shell*)** digunakan untuk mengakses dan mengelola komputer/server Linux lain dari jarak jauh secara terenkripsi.

```bash
# Masuk ke server Linux lain
ssh username@192.168.1.10

# Menyalin file ke server lain lewat SSH (SCP)
scp laporan.txt username@192.168.1.10:/home/username/
```

---

## Mini Praktikum Terpadu (Evaluasi Modul 1)

Kerjakan tugas berikut di mesin Linux (VM atau WSL) secara berurutan:

1. Buat direktori kerja `~/ujian-linux` beserta sub-direktori `scripts` dan `logs`.
2. Buat file `~/ujian-linux/scripts/cek-sistem.sh` yang berisi perintah untuk menampilkan:
   - Tanggal & waktu saat ini (`date`)
   - User yang sedang login (`whoami`)
   - Penggunaan disk (`df -h`)
   - Alamat IP (`ip -br a`)
3. Ubah izin file `cek-sistem.sh` menjadi `750` agar bisa dieksekusi oleh pemiliknya.
4. Jalankan script tersebut dan simpan output-nya ke dalam `~/ujian-linux/logs/laporan.log` menggunakan *redirection* (`>`).
5. Verifikasi isi `~/ujian-linux/logs/laporan.log` menggunakan `cat`.

> **Tip**: Dokumentasikan screenshot hasil eksekusi langkah 4 dan 5 sebagai bukti penyelesaian praktikum.
