# Cyber Security 00: Pengenalan Sistem Operasi Linux

Selamat datang di **Buku 00 — Pengenalan Sistem Operasi Linux**!

Modul ini dirancang khusus untuk **siswa Kelas 10 / pemula** yang sedang mempersiapkan diri menuju kompetisi **LKS Cyber Security** (tingkat Kabupaten maupun Provinsi), namun belum pernah menerima mata pelajaran administrasi Linux secara formal di kelas.

> **Kenapa wajib mulai dari Linux?** Hampir seluruh server lomba, container CTF, layanan web/database, hingga alat forensik berjalan di atas **Linux**. Menguasai fondasi Linux membuat kamu paham *cara kerja sistem* — bukan sekadar menghafal perintah.

## Peta Belajar (5 Modul)

```mermaid
flowchart LR
    M1["Modul 1\nTerminal & FHS"] --> M2["Modul 2\nUser & Permission"]
    M2 --> M3["Modul 3\nProses, systemd, Cron"]
    M3 --> M4["Modul 4\nJaringan & UFW"]
    M4 --> M5["Modul 5\nLog & Mini-Lab"]
```

1. **Modul 1 — Mengenal Linux & Terminal Dasar**: Cara kerja kernel & shell, peta folder penting Linux (FHS), navigasi cepat, pencarian file/teks, dan *piping*.
2. **Modul 2 — User, Group, & Hak Akses**: Memahami `root` vs user biasa, `/etc/passwd`, `sudo`, membaca permission `rwx`, angka oktal (`755`, `644`, `600`), hingga pengenalan **SUID** (bekal langsung modul PAM & Hardening).
3. **Modul 3 — Proses, Layanan (`systemd`), & Cron**: Memantau program berjalan (`ps`, `top`), mengelola service (`systemctl`), dan membaca tugas terjadwal (`crontab`, `/etc/cron.d/`).
4. **Modul 4 — Jaringan Dasar di Linux**: Cek IP & routing (`ip`), membedakan port lokal `127.0.0.1` vs publik `0.0.0.0` (`ss -tulpn`), uji layanan (`curl`, `nc`, `ssh`), dan dasar firewall `ufw`.
5. **Modul 5 — Membaca Log & Mini-Lab Mandiri**: Membaca `/var/log/auth.log`, `journalctl`, menyaring ribuan baris log dengan `grep`/`awk`/`sort`/`uniq`, lalu uji kemampuan lewat 10 misi praktikum mandiri.

## Jalur Lanjutan Setelah Buku Ini

Setelah menuntaskan kelima modul di sini, kamu siap naik ke tiga buku utama LKS Cyber Security di portal ini:
- **Buku 01 — Infrastructure Hardening (Linux)**: `../cybersec-infra/`
- **Buku 02 — Offensive Security & Red Team CTF**: `../cybersec-offensive/`
- **Buku 03 — Defensive Security & Blue Team CTF**: `../cybersec-defensive/`

## Referensi Pendamping di Portal Ini

- **Server Linux untuk Pemula — Onno W. Purbo (2026)**: tersedia di koleksi PDF lokal (`../pdfs/onno-server-linux-pemula-2026.pdf`).
- **Cheatsheet Cepat Linux Hardening (1 Halaman)**: tersedia di koleksi PDF lokal (`../pdfs/cheatsheet-linux-hardening.pdf`).
