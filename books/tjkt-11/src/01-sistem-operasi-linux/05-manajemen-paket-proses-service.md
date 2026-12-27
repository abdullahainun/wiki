# 1.5 Manajemen Paket, Proses, & Service

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu memasang dan mengelola aplikasi lewat `apt`, memantau penggunaan resource serta menghentikan proses yang bermasalah, dan mengendalikan layanan sistem menggunakan `systemctl` & `journalctl`.

## Manajemen Paket dengan `apt`

Di Linux, aplikasi tidak dipasang dengan mengunduh file `.exe` dari situs sembarangan. Linux menggunakan **Package Manager** yang mengambil perangkat lunak langsung dari **repositori resmi**—lengkap dengan verifikasi keamanan dan penanganan dependensi otomatis.

Pada Ubuntu & Debian, package manager yang digunakan adalah **`apt`** (*Advanced Package Tool*).

### Perbedaan `apt update` vs `apt upgrade`

Ini adalah hal yang paling sering tertukar bagi pemula:
- **`sudo apt update`**: Hanya memperbarui **daftar katalog/indeks paket** terbaru dari server repositori (belum menginstal atau mengubah aplikasi apa pun).
- **`sudo apt upgrade`**: Mengunduh dan **memperbarui aplikasi** yang sudah terpasang ke versi terbaru berdasarkan daftar dari `apt update`.

### Perintah `apt` yang Wajib Dikuasai

```bash
# 1. Selalu jalankan update sebelum install/upgrade
sudo apt update

# 2. Perbarui semua paket terpasang
sudo apt upgrade -y

# 3. Mencari nama paket di repositori
apt search nginx

# 4. Memasang satu atau beberapa paket sekaligus
sudo apt install -y htop tree curl git

# 5. Menghapus paket (konfigurasi tetap disimpan)
sudo apt remove tree

# 6. Menghapus paket beserta seluruh file konfigurasinya
sudo apt purge tree

# 7. Membersihkan paket dependensi sisa yang tidak lagi terpakai
sudo apt autoremove -y
```

## Memantau Resource & Mengelola Proses

Setiap program yang sedang berjalan di Linux disebut **proses**. Setiap proses memiliki nomor identitas unik bernama **PID (*Process ID*)** dan proses induk bernama **PPID (*Parent PID*)**.

### Memantau Sistem (CPU, RAM, Disk)
```bash
# Melihat semua proses yang sedang berjalan beserta PID dan pemiliknya
ps aux

# Mencari proses tertentu (contoh: ssh atau nginx)
ps aux | grep ssh

# Memantau CPU, RAM, dan proses secara real-time (tekan 'q' untuk keluar)
top
htop          # versi interaktif & berwarna (jika sudah terpasang)

# Mengecek sisa RAM & Swap dalam format mudah dibaca
free -h

# Mengecek kapasitas dan sisa ruang penyimpanan (disk)
df -h
```

### Foreground vs Background Job
Secara default, perintah berjalan di *foreground* (terminal menunggu hingga selesai). Tambahkan tanda `&` di akhir perintah agar berjalan di *background*.

```bash
sleep 60 &       # jalankan di background
jobs             # lihat daftar job background di terminal saat ini
fg %1            # tarik job nomor 1 kembali ke foreground
```

> **Shortcut Penting di Terminal**:
> - `Ctrl + C` : Menghentikan paksa proses yang sedang berjalan di foreground (*interrupt*).
> - `Ctrl + Z` : Menjeda (*suspend*) proses foreground sementara.

### Menghentikan Proses (`kill` & `pkill`)

Saat sebuah program macet (*hang*), kita bisa mengirim sinyal untuk menghentikannya:

```bash
# Menghentikan proses secara sopan (sinyal SIGTERM / 15 — default)
kill <PID>

# Menghentikan proses secara paksa (sinyal SIGKILL / 9 — jika SIGTERM gagal)
kill -9 <PID>

# Menghentikan proses berdasarkan namanya
pkill sleep
```

> **Tips**: Selalu coba `kill <PID>` terlebih dahulu agar aplikasi sempat menyimpan data dengan rapi sebelum berhenti. Gunakan `kill -9` hanya sebagai pilihan terakhir.

## Mengelola Service dengan `systemd` (`systemctl`)

Layanan yang berjalan terus-menerus di latar belakang tanpa jendela aplikasi—seperti web server (`nginx`/`apache2`), database (`mysql`/`postgresql`), dan `ssh`—disebut **service** atau **daemon**. Di sebagian besar Linux modern, seluruh service dikelola oleh **`systemd`** melalui perintah **`systemctl`**.

```bash
# Mengecek status suatu service (aktif/mati, PID, dan potongan log terakhir)
systemctl status ssh

# Menjalankan, menghentikan, dan me-restart service
sudo systemctl start nginx
sudo systemctl stop nginx
sudo systemctl restart nginx

# Memuat ulang konfigurasi tanpa memutus koneksi aktif (jika didukung service)
sudo systemctl reload nginx

# Mengatur apakah service otomatis menyala saat komputer booting
sudo systemctl enable nginx       # aktifkan saat boot
sudo systemctl disable nginx      # matikan auto-start saat boot
sudo systemctl enable --now nginx # aktifkan saat boot sekaligus jalankan sekarang

# Melihat semua service yang sedang berjalan
systemctl list-units --type=service --state=running
```

### Membaca Log Service dengan `journalctl`

Saat sebuah service gagal berjalan (*failed*), langkah pertama *troubleshooting* adalah membaca log-nya:

```bash
# Melihat 20 baris log terakhir dari service ssh
sudo journalctl -u ssh -n 20

# Memantau log service secara live (real-time)
sudo journalctl -u nginx -f
```

---

## Latihan & Evaluasi 1.5

### A. Pertanyaan Pemahaman
1. Apa yang terjadi jika kita langsung menjalankan `sudo apt install` pada server Ubuntu yang baru selesai diinstal tanpa menjalankan `sudo apt update` terlebih dahulu?
2. Jelaskan perbedaan antara `sudo apt remove` dan `sudo apt purge`.
3. Apa perbedaan antara `systemctl start nginx` dan `systemctl enable nginx`?
4. Kapan sebaiknya menggunakan `kill <PID>` dan kapan harus menggunakan `kill -9 <PID>`?

### B. Tugas Praktikum
1. Jalankan `sudo apt update`, lalu pasang paket `tree` dan `htop`.
2. Cek kapasitas RAM (`free -h`) dan kapasitas disk (`df -h`) pada mesin Linux-mu, lalu catat berapa persen disk utama (`/`) yang sedang terpakai.
3. Jalankan perintah `sleep 300 &`, temukan nomor PID-nya menggunakan `ps aux | grep sleep`, lalu hentikan proses tersebut menggunakan `kill <PID>`.
4. Cek daftar service yang sedang berjalan dengan `systemctl list-units --type=service --state=running`.
