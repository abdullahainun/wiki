# 1.3 Struktur Direktori & Dasar CLI

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami struktur direktori standar Linux (FHS), perbedaan *absolute* dan *relative path*, serta mampu menavigasi, mengelola file, mencari teks, dan menggabungkan perintah memakai *pipe* & *redirection*.

## Struktur Direktori Linux (FHS)

Berbeda dengan Windows yang membagi penyimpanan per huruf drive (`C:\`, `D:\`), Linux mengikuti standar **FHS (*Filesystem Hierarchy Standard*)**. Seluruh file, folder, flashdisk, hingga perangkat keras diletakkan dalam satu pohon tunggal yang berakar di **`/` (root)**.

```text
/
├── bin -> /usr/bin   (perintah dasar: ls, cp, mv, cat)
├── boot              (kernel Linux & bootloader GRUB)
├── dev               (file perangkat keras: disk, USB, terminal)
├── etc               (file konfigurasi sistem & aplikasi)
├── home              (folder pribadi user biasa)
│   └── siswa
├── root              (folder pribadi superuser/root)
├── tmp               (file sementara, bersih saat restart)
├── usr               (program, library, dokumentasi user)
└── var               (data berubah-ubah: log, database, web)
    ├── log
    └── www
```

| Direktori | Fungsi Utama | Contoh Isi |
| :--- | :--- | :--- |
| `/` | Puncak dari seluruh sistem file (*root directory*) | Semua direktori lain |
| `/home` | Tempat menyimpan dokumen dan pengaturan masing-masing pengguna | `/home/budi`, `/home/siti` |
| `/root` | Direktori pribadi khusus administrator (`root`) | Konfigurasi & script admin |
| `/etc` | Semua file konfigurasi sistem dan service | `/etc/hostname`, `/etc/ssh/sshd_config` |
| `/var` | Data yang ukurannya terus berubah (*variable*) | `/var/log/syslog`, `/var/www/html` |
| `/tmp` | File sementara yang boleh ditulis semua user | Cache proses, file ekstrak sementara |
| `/dev` | Representasi perangkat keras sebagai file | `/dev/sda` (hard disk), `/dev/null` |

## Memahami Path: Absolute vs Relative

Setiap lokasi file di Linux disebut **path**. Ada dua cara menuliskannya:

1. **Absolute Path**: Selalu dimulai dari `/` (root), berlaku dari mana pun posisi direktori kamu saat ini.
   - Contoh: `/home/siswa/dokumen/catatan.txt`
2. **Relative Path**: Ditulis relatif terhadap direktori tempat kamu berada sekarang.
   - `.` berarti **direktori saat ini**
   - `..` berarti **satu tingkat di atasnya (parent)**
   - `~` adalah jalan pintas menuju **home directory** milikmu (misal `/home/siswa`)

> **Tip Terminal**: Biasakan menekan tombol **`Tab`** untuk *auto-complete* nama file/folder, dan tombol panah **Atas/Bawah** untuk memanggil ulang riwayat perintah sebelumnya.

## Anatomi Perintah Linux

Sebagian besar perintah di Linux mengikuti pola yang konsisten:

```text
perintah  [opsi / flag]  [argumen]
   │           │             │
   ▼           ▼             ▼
  ls          -la          /etc
```

Jika lupa opsi sebuah perintah, gunakan halaman manual bawaan:
```bash
man ls          # membuka dokumentasi lengkap (tekan 'q' untuk keluar)
ls --help       # menampilkan ringkasan opsi secara cepat
```

## Perintah Dasar Navigasi & Manipulasi File

### 1. Navigasi Direktori
```bash
pwd                 # print working directory (cek posisi saat ini)
ls                  # daftar file & folder
ls -l               # daftar lengkap (hak akses, ukuran, tanggal)
ls -la              # daftar lengkap termasuk file tersembunyi (diawali titik '.')
ls -lh              # ukuran file ramah manusia (KB, MB, GB)

cd /etc             # pindah ke /etc (absolute path)
cd ..               # naik satu direktori
cd ~                # kembali ke home directory
cd -                # kembali ke direktori sebelumnya
```

### 2. Membuat, Menyalin, Memindahkan, & Menghapus
```bash
# Membuat direktori (gunakan -p untuk membuat bertingkat sekaligus)
mkdir latihan
mkdir -p proyek/web/assets

# Membuat file kosong
touch proyek/index.html

# Menyalin file & direktori (-r = recursive untuk folder)
cp proyek/index.html proyek/index.bak
cp -r proyek proyek-backup

# Memindahkan atau mengganti nama (rename)
mv proyek/index.bak proyek/beranda.html
mv proyek/beranda.html proyek-backup/

# Menghapus file dan direktori
rm proyek-backup/beranda.html
rm -r proyek-backup
```

> **Peringatan Penting**: Perintah `rm` di terminal **tidak memindahkan file ke Recycle Bin/Trash**—file langsung terhapus permanen. Sangat berhati-hati saat memakai `rm -rf`, dan **jangan pernah** mengetik `rm -rf /` atau `rm -rf *` tanpa memastikan lokasi `pwd` terlebih dahulu!

## Membaca, Mengedit, & Mencari File

```bash
# Membaca isi file
cat /etc/hostname          # tampilkan seluruh isi file sekaligus
less /etc/passwd           # baca file panjang per halaman (tekan 'q' untuk keluar)
head -n 5 /etc/passwd      # tampilkan 5 baris pertama
tail -n 5 /etc/passwd      # tampilkan 5 baris terakhir
tail -f /var/log/syslog    # pantau log secara real-time (Ctrl+C untuk berhenti)

# Mengedit file teks sederhana di terminal
nano catatan.txt           # Ctrl+O untuk simpan, Ctrl+X untuk keluar

# Mencari teks di dalam file
grep "root" /etc/passwd
grep -i "error" /var/log/syslog    # -i = tidak peduli huruf besar/kecil

# Mencari file berdasarkan nama
find /home -name "*.txt"
```

## Redirection & Pipe

Kekuatan utama CLI Linux terletak pada kemampuannya mengarahkan input/output dan merangkai perintah kecil menjadi alur kerja yang kuat.

### Redirection (`>`, `>>`, `2>`)
- `>` : Mengarahkan output ke file (**menimpa** isi lama jika file sudah ada).
- `>>` : Mengarahkan output ke file (**menambahkan** di baris paling bawah).
- `2>` : Mengarahkan pesan error (*stderr*) ke file.

```bash
echo "SMK Maskumambang" > sekolah.txt
echo "Jurusan TJKT & PPLG" >> sekolah.txt
cat sekolah.txt
```

Contoh output:
```text
SMK Maskumambang
Jurusan TJKT & PPLG
```

### Pipe (`|`)
Operator `|` mengalirkan hasil output perintah sebelah kiri menjadi input bagi perintah sebelah kanan.

```bash
# Menampilkan hanya user yang memiliki shell /bin/bash
cat /etc/passwd | grep "/bin/bash"

# Menghitung jumlah file/folder di dalam /etc
ls -1 /etc | wc -l

# Menampilkan 5 file/folder terbesar di direktori saat ini
du -sh * | sort -hr | head -n 5
```

---

## Latihan & Evaluasi 1.3

### A. Kesalahan Umum yang Perlu Dihindari
- **Case-sensitive**: Di Linux, `Laporan.txt`, `laporan.txt`, dan `LAPORAN.TXT` adalah **3 file yang berbeda**.
- **Spasi di nama file**: Hindari spasi pada nama file/folder di Linux; gunakan tanda hubung (`tugas-linux.txt`) atau underscore (`tugas_linux.txt`). Jika terpaksa ada spasi, bungkus dengan tanda kutip (`"tugas linux.txt"`).

### B. Tugas Praktikum
1. Buat struktur folder berikut hanya dengan satu perintah `mkdir -p`:
   ```text
   ~/praktik-cli/
   ├── dokumen/
   ├── gambar/
   └── backup/
   ```
2. Masuk ke `~/praktik-cli/dokumen/`, lalu buat file `biodata.txt` berisi Nama, Kelas, dan Jurusanmu menggunakan `echo` dengan `>` dan `>>`.
3. Salin `biodata.txt` ke `~/praktik-cli/backup/biodata-cadangan.txt`.
4. Gunakan gabungan `cat`, `|`, dan `grep` untuk mencari username milikmu di file `/etc/passwd`.
5. Hitung berapa total baris yang ada pada file `/etc/passwd` menggunakan `wc -l`.
