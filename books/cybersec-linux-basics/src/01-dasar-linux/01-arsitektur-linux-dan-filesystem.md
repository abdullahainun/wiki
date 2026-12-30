# 1.1 Arsitektur Linux, Shell, & Struktur Direktori (FHS)

> **Target Belajar**: Memahami perbedaan kernel, shell, dan distribusi Linux; mengenal peta direktori utama Linux (FHS); serta lancar bernavigasi di terminal tanpa GUI.

## 1. Apa Itu Linux, Kernel, & Shell?

Saat membuka terminal di Ubuntu atau Debian, kamu sedang berinteraksi dengan sistem berlapis:

```mermaid
flowchart TB
    U["Pengguna (Kamu)"] --> S["Shell (Bash / Zsh)\nPenerjemah perintah teks"]
    S --> K["Kernel Linux\nPengatur CPU, RAM, Disk, Jaringan"]
    K --> H["Hardware / Virtual Machine"]
```

- **Kernel**: Inti sistem operasi yang langsung berbicara dengan perangkat keras (CPU, memori, disk, kartu jaringan).
- **Shell (`bash`)**: Program yang menerima perintah ketikanmu (misal `ls`, `cat`, `ip a`), lalu meneruskannya ke kernel.
- **Distro (Distribusi)**: Paket lengkap berisi Kernel + Shell + aplikasi/manajer paket (contoh: **Debian**, **Ubuntu**, **Kali Linux**).

> **Penting di Linux**: Huruf besar dan huruf kecil **dibedakan** (*case-sensitive*). File `Flag.txt`, `flag.txt`, dan `FLAG.TXT` adalah **tiga file yang berbeda**!

## 2. Peta Direktori Penting Linux (FHS)

Berbeda dengan Windows yang memakai drive `C:\` dan `D:\`, seluruh file di Linux bernaung di bawah satu akar tunggal bernama **`/`** (*root directory*).

| Direktori | Fungsi Utama | Kenapa Penting di LKS? |
|---|---|---|
| `/` | Akar dari seluruh sistem file | Titik awal semua path absolut |
| `/home/<user>` | Folder pribadi tiap pengguna biasa (disingkat `~`) | Tempat kerja harian & file latihan |
| `/root` | Folder pribadi khusus administrator (`root`) | Target akhir *privilege escalation* |
| `/etc` | Seluruh file konfigurasi sistem & layanan | Audit SSH (`/etc/ssh`), Nginx, `sudoers`, `passwd` |
| `/var/log` | Tempat seluruh log sistem & aplikasi disimpan | Sumber utama **Forensics** & **SOC** |
| `/tmp` | Folder sementara (semua user boleh menulis) | Sering dipakai attacker menyimpan script/payload |
| `/opt` | Tempat aplikasi pihak ketiga / custom diinstal | Lokasi stack seperti `/opt/gzctf` atau `/opt/lks-app` |
| `/usr/bin`, `/usr/sbin` | Program/perintah standar pengguna & admin | Tempat binary sistem berada |
| `/proc` | Direktori virtual berisi info proses & kernel hidup | Cek proses & `/proc/sys/net/ipv4/ip_forward` |

## 3. Navigasi Dasar & Path Absolut vs Relatif

```bash
# Cek di direktori mana kamu sedang berada
pwd

# Lihat isi direktori sekarang
ls
ls -l       # format detail (permission, pemilik, ukuran, tanggal)
ls -la      # tampilkan juga file tersembunyi (yang diawali titik ".")
ls -lah     # ukuran file mudah dibaca (KB, MB, GB)

# Berpindah direktori
cd /var/log     # path absolut (selalu mulai dari "/")
cd ..           # naik 1 tingkat ke folder induk
cd ~            # pulang ke home directory sendiri
cd -            # kembali ke direktori sebelumnya
```

> **Tips Cepat**: Tekan tombol **`Tab`** saat mengetik nama folder atau file agar terminal melengkapinya otomatis (*autocomplete*). Tekan panah **Atas (`↑`)** untuk memanggil kembali perintah sebelumnya.

---

## Latihan & Evaluasi 1.1

1. Jelaskan perbedaan antara `/root` dan `/` di Linux!
2. Mengapa flag `-a` pada `ls -la` sangat penting saat melakukan audit sistem atau mengerjakan soal CTF?
3. **(Praktikum)** Masuk ke `/var/log`, tampilkan seluruh file termasuk ukuran yang mudah dibaca, lalu kembali ke home directory menggunakan 1 perintah singkat.
