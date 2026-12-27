# 1.4 User, Group, & Hak Akses (Permission)

Linux adalah sistem operasi **multi-user**. Setiap file dan direktori memiliki pemilik (*owner*), grup (*group*), dan aturan hak akses agar satu pengguna tidak sembarangan mengubah atau menghapus file milik pengguna lain maupun file sistem.

## User Biasa vs Root (`sudo`)

- **User biasa**: Hanya memiliki kendali penuh di direktori `/home/<username>` miliknya.
- **`root` (Superuser)**: Memiliki kendali penuh atas seluruh sistem. Untuk keamanan, kita tidak disarankan login terus-menerus sebagai `root`; gunakan perintah **`sudo`** saat membutuhkan hak akses administrator sementara.

```bash
# Mengecek user yang sedang aktif
whoami
id

# Menambah user dan group baru (membutuhkan sudo)
sudo useradd -m budi
sudo passwd budi
sudo groupadd tkj
sudo usermod -aG tkj budi
```

## Memahami Hak Akses (`rwx`)

Saat menjalankan `ls -l`, kamu akan melihat string seperti `-rwxr-xr--`:

```text
-  rwx  r-x  r--
│   │    │    └── Others (pengguna lain): read only (4)
│   │    └─────── Group (anggota grup)  : read + execute (5)
│   └──────────── Owner (pemilik file)  : read + write + execute (7)
└──────────────── Tipe file ('-' file biasa, 'd' direktori)
```

| Simbol | Nilai Oktal | Arti pada File | Arti pada Direktori |
| :---: | :---: | :--- | :--- |
| `r` | `4` | Boleh membaca isi file | Boleh melihat daftar isi folder (`ls`) |
| `w` | `2` | Boleh mengedit/menghapus isi file | Boleh membuat/menghapus file di dalamnya |
| `x` | `1` | Boleh dijalankan sebagai program/script | Boleh dimasuki (`cd`) |

## Mengubah Hak Akses & Kepemilikan

```bash
# Mengubah hak akses dengan angka oktal
chmod 644 laporan.txt     # rw-r--r--
chmod 755 script.sh       # rwxr-xr-x

# Mengubah hak akses dengan simbol
chmod +x script.sh        # menambah izin execute

# Mengubah pemilik dan grup file
sudo chown budi:tkj laporan.txt
```

## Latihan Praktikum

1. Buat sebuah file bernama `rahasia.txt`, lalu atur izinnya agar **hanya pemilik file** yang bisa membaca dan menulis (`600`).
2. Buat file `hello.sh` berisi `#!/bin/bash` dan `echo "Halo dari script!"`, beri izin eksekusi dengan `chmod +x`, lalu jalankan dengan `./hello.sh`.
