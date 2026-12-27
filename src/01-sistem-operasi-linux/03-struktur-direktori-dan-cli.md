# 1.3 Struktur Direktori & Dasar CLI

## Struktur Direktori Linux (FHS)

Berbeda dengan Windows yang menggunakan drive (`C:\`, `D:\`), Linux menyusun seluruh file dan perangkat dalam satu pohon direktori tunggal yang berakar di **`/` (root)**.

| Direktori | Fungsi Utama |
| :--- | :--- |
| `/` | Root — puncak dari seluruh struktur direktori |
| `/home` | Direktori pribadi milik masing-masing pengguna biasa (misal `/home/siswa`) |
| `/root` | Direktori pribadi khusus administrator (`root`) |
| `/etc` | File konfigurasi sistem dan layanan |
| `/var` | Data yang sering berubah, seperti log (`/var/log`) dan file web (`/var/www`) |
| `/bin` & `/usr/bin` | Program/perintah standar yang bisa dijalankan pengguna |
| `/tmp` | File sementara (biasanya terhapus saat reboot) |
| `/dev` | Representasi perangkat keras sebagai file |

## Perintah Dasar Navigasi & Manipulasi File

```bash
# Melihat lokasi direktori saat ini
pwd

# Menampilkan isi direktori (-l detail, -a tampilkan file tersembunyi)
ls -la

# Berpindah direktori
cd /home
cd ~        # kembali ke home user
cd ..       # naik satu tingkat

# Membuat direktori dan file kosong
mkdir latihan-linux
touch latihan-linux/catatan.txt

# Menyalin, memindahkan/mengganti nama, dan menghapus
cp latihan-linux/catatan.txt latihan-linux/salinan.txt
mv latihan-linux/salinan.txt latihan-linux/arsip.txt
rm latihan-linux/arsip.txt
rm -r latihan-linux
```

## Membaca File, Redirection, & Pipe

```bash
# Membaca isi file
cat /etc/hostname
head -n 5 /etc/passwd
tail -n 5 /etc/passwd

# Redirection: menulis output ke file
echo "Halo SMK Maskumambang" > salam.txt      # menimpa isi file
echo "Belajar Linux itu seru" >> salam.txt    # menambah baris baru

# Pipe (|): meneruskan output satu perintah ke perintah lain
cat /etc/passwd | grep "/bin/bash"
ls -la /etc | wc -l
```

## Latihan Praktikum

1. Buat struktur folder `~/praktik-cli/kelas-x/linux` hanya dengan satu perintah `mkdir -p`.
2. Buat file `biodata.txt` di dalam folder tersebut yang berisi nama, kelas, dan jurusanmu menggunakan `echo` dan *redirection*.
3. Cari baris yang mengandung kata `root` pada file `/etc/passwd` menggunakan `grep`.
