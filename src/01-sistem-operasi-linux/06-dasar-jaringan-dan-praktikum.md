# 1.6 Dasar Jaringan & Mini Praktikum

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu memeriksa konfigurasi IP & routing, menguji konektivitas jaringan & DNS, mengecek port yang terbuka, memahami dasar SSH/SCP, serta menyelesaikan studi kasus praktikum terpadu Modul 1.

## Memeriksa Konfigurasi Jaringan

Langkah pertama saat melakukan konfigurasi atau *troubleshooting* jaringan di Linux adalah memeriksa antarmuka jaringan (*Network Interface*) dan alamat IP.

```bash
# Melihat seluruh interface jaringan dan alamat IP secara lengkap
ip a

# Versi ringkas & lebih mudah dibaca (brief)
ip -br a

# Melihat alamat IP aktif saja dengan cepat
hostname -I

# Melihat tabel routing (termasuk default gateway)
ip r
```

Contoh output `ip -br a`:
```text
lo               UNKNOWN        127.0.0.1/8 ::1/128
eth0             UP             192.168.1.25/24 fe80::a00:27ff:fe4e:66a1/64
```

### Mengenal Nama Interface Umum
- **`lo` (*Loopback*)**: Selalu beralamat `127.0.0.1` (`localhost`), digunakan untuk komunikasi internal di dalam mesin itu sendiri.
- **`eth0` / `enp0s3` / `ens33`**: Interface kabel jaringan (*Ethernet*).
- **`wlan0` / `wlp2s0`**: Interface jaringan nirkabel (*Wi-Fi*).

## Menguji Konektivitas & DNS

Saat internet atau server tidak bisa diakses, lakukan pengecekan berurutan dari lapisan bawah ke atas:

```bash
# 1. Uji koneksi ke gateway lokal (ganti dengan IP gateway dari 'ip r')
ping -c 4 192.168.1.1

# 2. Uji koneksi ke internet menggunakan IP publik (melewati DNS)
ping -c 4 8.8.8.8

# 3. Uji koneksi menggunakan nama domain (menguji DNS)
ping -c 4 google.com

# 4. Cek DNS resolver yang sedang digunakan sistem
cat /etc/resolv.conf

# 5. Cek hasil resolusi domain ke IP
nslookup google.com
# atau (jika paket dnsutils terpasang)
dig +short google.com
```

> **Tips Troubleshooting Cepat**:
> - Jika `ping 8.8.8.8` **berhasil**, tetapi `ping google.com` **gagal** → koneksi internet sebenarnya jalan, masalahnya ada di **DNS** (`/etc/resolv.conf`).
> - Jika `ping 8.8.8.8` **gagal**, cek apakah `ping` ke **default gateway** berhasil.

## Mengecek Port Terbuka & Uji HTTP

Untuk mengetahui layanan apa saja yang sedang aktif mendengarkan koneksi jaringan (*listening*), gunakan perintah `ss` (*Socket Statistics*):

```bash
# Melihat semua port TCP (-t) dan UDP (-u) yang sedang listening (-l),
# tampilkan angka port (-n), beserta nama prosesnya (-p)
sudo ss -tulnp
```

Untuk menguji apakah sebuah web server merespons dengan baik dari terminal:

```bash
# Menampilkan HTTP header saja (-I)
curl -I https://example.com

# Mengunduh file langsung dari terminal
wget https://example.com/index.html
```

## Remote Access dengan SSH & Transfer File (SCP)

Di dunia nyata, server Linux biasanya berada di ruang server atau *cloud* tanpa monitor dan keyboard. Administrator mengaksesnya dari jarak jauh menggunakan **SSH (*Secure Shell*)** yang berjalan secara default di **port 22** dengan enkripsi penuh.

```bash
# Masuk ke server Linux jarak jauh
ssh siswa@192.168.1.10

# Masuk ke server jika port SSH diubah (misal ke port 2222)
ssh -p 2222 siswa@192.168.1.10

# Menyalin file dari laptop lokal ke server (SCP)
scp laporan.txt siswa@192.168.1.10:/home/siswa/

# Menyalin file dari server ke folder lokal saat ini (.)
scp siswa@192.168.1.10:/home/siswa/backup.tar.gz .
```

> **Catatan Keamanan**: Untuk server produksi, login SSH sangat disarankan menggunakan **SSH Key** (`ssh-keygen` + `ssh-copy-id`) dibandingkan password biasa agar lebih aman dari serangan *brute-force*.

---

## Mini Praktikum Terpadu (Evaluasi Modul 1)

Praktikum ini menggabungkan seluruh keterampilan dari **Bab 1.1 hingga 1.6**. Kerjakan secara berurutan di mesin Linux (VM VirtualBox atau WSL).

### Skenario
Kamu diminta membuat sebuah *mini monitoring script* sederhana untuk mengecek kondisi dasar server lab SMK Maskumambang dan menyimpan hasilnya ke dalam file log.

### Langkah Pengerjaan

1. **Siapkan Struktur Direktori**
   Buat direktori kerja `~/ujian-linux` beserta dua sub-direktori `scripts` dan `logs` dalam satu perintah.

2. **Buat Script Monitoring**
   Buat file `~/ujian-linux/scripts/cek-sistem.sh` menggunakan `nano` dengan isi berikut:
   ```bash
   #!/bin/bash

   echo "=== LAPORAN CEK SISTEM SMK MASKUMAMBANG ==="
   echo "Waktu     : $(date)"
   echo "User      : $(whoami)"
   echo "Hostname  : $(hostname)"
   echo ""
   echo "--- Penggunaan Memori ---"
   free -h
   echo ""
   echo "--- Penggunaan Disk ---"
   df -h /
   echo ""
   echo "--- Alamat IP ---"
   ip -br a
   echo ""
   echo "--- Uji Koneksi Internet (2 paket) ---"
   ping -c 2 8.8.8.8
   ```

3. **Atur Hak Akses Script**
   Ubah izin file `~/ujian-linux/scripts/cek-sistem.sh` menjadi **`750`** (pemilik bisa baca/edit/eksekusi, grup bisa baca/eksekusi, user lain tidak memiliki akses).

4. **Jalankan & Simpan Output ke Log**
   Jalankan script tersebut dan arahkan seluruh output-nya ke file `~/ujian-linux/logs/laporan.log` menggunakan *redirection* (`>`).

5. **Atur Hak Akses Log & Verifikasi**
   - Atur hak akses `~/ujian-linux/logs/laporan.log` menjadi **`640`**.
   - Verifikasi hak akses kedua file dengan `ls -la ~/ujian-linux/scripts ~/ujian-linux/logs`.
   - Tampilkan isi `~/ujian-linux/logs/laporan.log` menggunakan `cat`.

### Kriteria Penilaian (Self-Check)

- [ ] Struktur direktori `~/ujian-linux/scripts` dan `~/ujian-linux/logs` terbentuk rapi.
- [ ] File `cek-sistem.sh` memiliki izin `-rwxr-x---` (`750`) dan dapat dieksekusi langsung tanpa error.
- [ ] File `laporan.log` berisi seluruh hasil pengecekan (waktu, user, memori, disk, IP, dan ping).
- [ ] File `laporan.log` memiliki izin `-rw-r-----` (`640`).

> **Pengumpulan**: Ambil screenshot hasil perintah `ls -la` (langkah 5) dan hasil `cat ~/ujian-linux/logs/laporan.log`, lalu kumpulkan sesuai instruksi guru pengampu.
