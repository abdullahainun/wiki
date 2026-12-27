# 1.4 User, Group, & Hak Akses (Permission)

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu membedakan akun user biasa dan `root`, mengelola user & group, membaca string hak akses `rwx`, serta mengubah hak akses dan kepemilikan file secara aman.

## Konsep Multi-User di Linux

Linux sejak awal dirancang sebagai sistem operasi **multi-user**. Artinya, satu komputer atau server Linux dapat digunakan oleh puluhan hingga ratusan pengguna secara bersamaan tanpa saling merusak data satu sama lain.

Untuk mewujudkan hal tersebut, Linux mengenal tiga jenis akun:
1. **Superuser (`root`)**: Memiliki UID `0` dan kendali mutlak atas seluruh sistem. Bisa membaca, mengubah, dan menghapus file apa saja.
2. **User Biasa (*Regular User*)**: Pengguna harian (misal `siswa`, `guru`, `budi`). Hanya memiliki kendali penuh di direktori `/home/<username>` miliknya sendiri.
3. **System User**: Akun khusus untuk menjalankan layanan di latar belakang (misal `www-data` untuk web server, `mysql` untuk database) demi keamanan.

> **Praktik Terbaik Keamanan**: Jangan biasakan login terus-menerus sebagai `root`. Bekerjalah sebagai user biasa, lalu awali perintah administratif dengan **`sudo`** (*Superuser Do*) hanya ketika dibutuhkan.

## Mengelola User & Group

Informasi akun disimpan di file sistem berikut:
- `/etc/passwd` — daftar semua user beserta UID, home directory, dan shell-nya.
- `/etc/group` — daftar semua group beserta anggotanya.
- `/etc/shadow` — menyimpan hash password yang terenkripsi (hanya bisa dibaca oleh `root`).

### Perintah Manajemen User & Group
```bash
# Mengecek user, UID, dan daftar group saat ini
whoami
id

# Membuat user baru lengkap dengan folder home (-m) dan shell bash (-s)
sudo useradd -m -s /bin/bash budi

# Memberi atau mengganti password untuk user budi
sudo passwd budi

# Membuat group baru
sudo groupadd tkj

# Menambahkan user budi ke group tkj (-aG = append ke group tambahan)
sudo usermod -aG tkj budi

# Memberikan hak sudo kepada user budi (di Ubuntu/Debian)
sudo usermod -aG sudo budi

# Berpindah sesi ke user budi
su - budi

# Menghapus user beserta folder home-nya (-r)
sudo userdel -r budi
```

> **Perhatian**: Saat memakai `usermod`, **selalu gunakan `-aG`** (jangan hanya `-G`). Tanpa opsi `-a` (*append*), user akan dikeluarkan dari seluruh group lama yang pernah diikutinya!

## Memahami Hak Akses (`rwx`)

Setiap file dan direktori di Linux memiliki tiga kategori hak akses:
- **Owner (`u`)**: Pemilik file tersebut.
- **Group (`g`)**: Anggota grup yang memiliki file tersebut.
- **Others (`o`)**: Semua pengguna lain di sistem.

Ketika menjalankan `ls -l`, perhatikan 10 karakter pertama di sisi kiri:

```text
-rwxr-xr-- 1 budi tkj 2048 Des 27 19:00 script.sh
│└┬┘└┬┘└┬┘   └──┘ └─┘
│ │  │  │     │    └── Group pemilik (tkj)
│ │  │  │     └─────── User pemilik (budi)
│ │  │  └───────────── Others : r-- (hanya boleh baca)
│ │  └──────────────── Group  : r-x (baca & jalankan)
│ └─────────────────── Owner  : rwx (baca, tulis, jalankan)
└───────────────────── Tipe   : '-' file biasa, 'd' direktori, 'l' symlink
```

### Makna `r`, `w`, `x` dan Nilai Oktalnya

| Simbol | Nilai Oktal | Arti pada File | Arti pada Direktori |
| :---: | :---: | :--- | :--- |
| `r` | `4` | Boleh membaca isi file (`cat`, `less`) | Boleh melihat daftar isi folder (`ls`) |
| `w` | `2` | Boleh mengedit/menimpa isi file | Boleh membuat, mengganti nama, & menghapus file di dalamnya |
| `x` | `1` | Boleh dijalankan sebagai program/script | Boleh dimasuki dengan `cd` |
| `-` | `0` | Tidak memiliki izin | Tidak memiliki izin |

### Menghitung Kode Oktal (Angka)

Cukup jumlahkan nilai `r (4) + w (2) + x (1)` untuk masing-masing kelompok:

| Kombinasi | Perhitungan | Angka | Arti |
| :---: | :---: | :---: | :--- |
| `rwx` | `4 + 2 + 1` | `7` | Akses penuh |
| `rw-` | `4 + 2 + 0` | `6` | Baca & tulis |
| `r-x` | `4 + 0 + 1` | `5` | Baca & eksekusi |
| `r--` | `4 + 0 + 0` | `4` | Hanya baca (*read-only*) |
| `---` | `0 + 0 + 0` | `0` | Tidak ada akses sama sekali |

### Kombinasi Permission yang Paling Sering Dipakai

| Kode | Simbol | Penggunaan Umum |
| :---: | :---: | :--- |
| `644` | `rw-r--r--` | File dokumen/konfigurasi biasa (pemilik bisa edit, lainnya hanya baca) |
| `600` | `rw-------` | File rahasia seperti kunci SSH pribadi (`~/.ssh/id_ed25519`) |
| `755` | `rwxr-xr-x` | Direktori umum dan script/program yang boleh dijalankan semua user |
| `750` | `rwxr-x---` | Direktori/script tim (pemilik & grup bisa akses, orang luar dilarang) |
| `700` | `rwx------` | Direktori pribadi yang hanya boleh dibuka pemiliknya |

## Mengubah Hak Akses (`chmod`) & Kepemilikan (`chown`)

```bash
# Mode Oktal (angka)
chmod 644 laporan.txt       # rw-r--r--
chmod 600 rahasia.txt       # rw-------
chmod 755 backup.sh         # rwxr-xr-x

# Mode Simbolik (huruf)
chmod +x backup.sh          # tambah izin execute untuk semua
chmod u+x,g-w,o-rwx data.txt
chmod -R 755 proyek/        # -R = recursive (terapkan ke folder dan seluruh isinya)

# Mengubah pemilik (owner) dan grup (group)
sudo chown budi laporan.txt         # ubah owner saja
sudo chown budi:tkj laporan.txt     # ubah owner sekaligus group
sudo chown -R budi:tkj proyek/      # ubah secara recursive untuk seluruh isi folder
```

> **Kesalahan Umum (Anti-Pattern)**: Jangan pernah menyelesaikan masalah *Permission Denied* dengan langsung mengetik `chmod 777`! Memberi akses `777` berarti mengizinkan **siapa saja** di sistem untuk mengubah atau menyisipkan kode berbahaya ke file tersebut. Selalu berikan hak akses seminimal mungkin (*Principle of Least Privilege*).

---

## Latihan & Evaluasi 1.4

### A. Kuis Singkat Konversi Permission
1. Ubahlah simbol `-rw-r-----` menjadi kode oktal 3 digit!
2. Ubahlah kode oktal `750` menjadi string simbolik (`rwx...`) dan jelaskan siapa saja yang boleh membaca, mengubah, dan mengeksekusi file tersebut!
3. Mengapa `chmod 777` dianggap berbahaya di server produksi?

### B. Tugas Praktikum
1. Buat file `catatan-pribadi.txt` lalu atur izinnya menjadi `600`. Cek hasilnya dengan `ls -l catatan-pribadi.txt`.
2. Buat file script sederhana bernama `salam.sh`:
   ```bash
   cat << 'EOF' > salam.sh
   #!/bin/bash
   echo "Halo, saya $(whoami) sedang belajar hak akses Linux!"
   EOF
   ```
3. Coba jalankan `./salam.sh` sebelum memberi izin eksekusi—amati pesan error yang muncul.
4. Berikan izin eksekusi menggunakan `chmod +x salam.sh`, lalu jalankan kembali `./salam.sh`.
5. *(Opsional jika punya akses `sudo`)* Buat user baru bernama `praktikan` dan group `smkm`, masukkan `praktikan` ke group `smkm`, lalu verifikasi dengan `id praktikan`.
