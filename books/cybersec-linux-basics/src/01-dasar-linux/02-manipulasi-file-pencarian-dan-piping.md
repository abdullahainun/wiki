# 1.2 Manipulasi File, Pencarian, & Piping

> **Target Belajar**: Mampu membuat, menyalin, memindahkan, membaca, dan mencari file/teks secara cepat di terminal, serta menggabungkan beberapa perintah dengan *piping* (`|`).

## 1. Membuat, Menyalin, Memindahkan, & Menghapus File

```bash
# Membuat folder (-p membuat folder induk sekaligus jika belum ada)
mkdir -p ~/latihan/bab1

# Membuat file kosong atau menulis teks singkat
touch ~/latihan/bab1/catatan.txt
echo "Halo LKS Jatim" > ~/latihan/bab1/catatan.txt

# Menyalin file & folder (-r wajib untuk folder)
cp ~/latihan/bab1/catatan.txt ~/latihan/bab1/salinan.txt
cp -r ~/latihan/bab1 ~/latihan/bab1-backup

# Memindahkan atau mengganti nama (rename)
mv ~/latihan/bab1/salinan.txt ~/latihan/bab1/rename.txt

# Menghapus file atau folder (HATI-HATI: tidak masuk Recycle Bin!)
rm ~/latihan/bab1/rename.txt
rm -rf ~/latihan/bab1-backup
```

> **Peringatan Keras**: Perintah `rm -rf` menghapus permanen tanpa konfirmasi. Selalu cek ulang path sebelum menekan Enter!

## 2. Membaca Isi File & Mengenali Tipe File

```bash
cat /etc/hostname             # tampilkan seluruh isi file kecil
head -n 20 /var/log/syslog    # tampilkan 20 baris pertama
tail -n 20 /var/log/syslog    # tampilkan 20 baris terakhir
tail -f /var/log/auth.log     # pantau log secara real-time (Ctrl+C untuk berhenti)
less /etc/passwd              # baca file panjang halaman per halaman (tekan q untuk keluar)

# Sangat sering dipakai di CTF Forensics & Reverse Engineering:
file /bin/ls                  # cek tipe asli file (jangan percaya ekstensi nama file!)
strings /bin/ls | grep -i elf # ekstrak teks terbaca dari file biner
```

## 3. Mencari File (`find`) & Mencari Teks (`grep`)

```bash
# Cari file berdasarkan nama (tidak peduli huruf besar/kecil)
find /etc -iname "*.conf" 2>/dev/null

# Cari file yang baru diubah dalam 24 jam terakhir
find /var/log -mtime -1 2>/dev/null

# Cari teks di dalam sebuah file
grep "root" /etc/passwd

# Cari teks secara rekursif (-r), tampilkan nomor baris (-n), abaikan huruf besar/kecil (-i)
grep -rni "LKS{" /home/ 2>/dev/null
```

## 4. Piping (`|`) & Redirection (`>`, `>>`, `2>/dev/null`)

Kekuatan utama terminal Linux adalah menggabungkan perintah kecil menjadi alur kerja yang cepat:

| Simbol | Fungsi | Contoh |
|---|---|---|
| `\|` | Mengirim output perintah kiri sebagai input perintah kanan | `cat /etc/passwd \| grep bash` |
| `>` | Menyimpan output ke file (**menimpa** isi lama) | `ls -la /etc > daftar-etc.txt` |
| `>>` | Menambahkan output ke akhir file (**tidak menimpa**) | `date >> riwayat.log` |
| `2>/dev/null` | Membuang pesan error (`Permission denied`) agar layar bersih | `find / -name "*secret*" 2>/dev/null` |

Contoh gabungan nyata (menghitung jumlah user yang punya shell `/bin/bash`):
```bash
grep "/bin/bash" /etc/passwd | wc -l
```

---

## Latihan & Evaluasi 1.2

1. Apa perbedaan antara `echo "tes" > file.txt` dan `echo "tes" >> file.txt`?
2. Mengapa kita sering menambahkan `2>/dev/null` di akhir perintah `find / ...`?
3. **(Praktikum)** Gunakan kombinasi `grep` dan `wc -l` untuk menghitung berapa baris di `/etc/passwd` yang mengandung kata `nologin`.
