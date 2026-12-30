# 5.2 Mini-Lab Latihan Mandiri & Peta Lanjut LKS

> **Target Belajar**: Menguji seluruh keterampilan Modul 1–5 secara mandiri di terminal Linux sebelum naik ke arena **GZ::CTF**, **Lab Linux Hardening**, dan **SIEM Wazuh**.

## 1. 10 Misi Praktikum Mandiri (Cek Kesiapan)

Kerjakan 10 misi berikut di VM Linux latihanmu (tanpa menyontek catatan) lalu catat perintah yang kamu pakai:

| # | Misi | Konsep yang Diuji |
|---|---|---|
| 1 | Buat folder `~/misi-linux/rahasia` dan tulis teks `LKS{siap_provinsi}` ke dalam file tersembunyi `.flag.txt`. | `mkdir -p`, redirection `>`, hidden file |
| 2 | Tampilkan isi folder `~/misi-linux/rahasia` agar `.flag.txt` terlihat beserta permission-nya. | `ls -la` |
| 3 | Ubah permission `.flag.txt` sehingga **hanya pemilik** yang bisa membaca dan menulis. | `chmod 600` |
| 4 | Cari semua file berakhiran `.conf` di dalam `/etc/ssh/` tanpa menampilkan pesan error. | `find`, `2>/dev/null` |
| 5 | Tampilkan seluruh user di `/etc/passwd` yang memiliki shell `/bin/bash`. | `grep` |
| 6 | Cek apakah ada user selain `root` yang memiliki UID `0`. | `awk -F:` |
| 7 | Periksa daftar service yang sedang berjalan, lalu cek status layanan `ssh`. | `systemctl` |
| 8 | Cek semua port TCP/UDP yang sedang *listening* dan catat mana yang bind ke `0.0.0.0` vs `127.0.0.1`. | `sudo ss -tulpn` |
| 9 | Cek semua file cron yang ada di `/etc/cron.d/`. | `ls -la`, `cat` |
| 10 | Tampilkan 10 baris terakhir log layanan `ssh` menggunakan `journalctl`. | `journalctl -u` |

## 2. Cheatsheet Saku Pemula Linux

```bash
# Navigasi & File
pwd ; ls -la ; cd /path ; cat file ; less file ; find / -name "*.txt" 2>/dev/null
grep -rni "kata" /folder 2>/dev/null ; file target ; strings target

# User & Permission
whoami ; id ; sudo -l ; chmod 600 file ; chown root:root file
sudo find / -xdev -perm -4000 -type f 2>/dev/null

# Proses, Service, & Cron
ps aux ; sudo systemctl status|start|stop|disable <svc>
crontab -l ; ls -la /etc/cron.d/

# Jaringan & Firewall
ip -br a ; ip route ; sudo ss -tulpn ; curl -I http://127.0.0.1/
sudo ufw status verbose

# Log
sudo tail -n 30 /var/log/auth.log ; sudo journalctl -u ssh -n 30 --no-pager
```

## 3. Siap Naik Tingkat! Peta Lanjut LKS Cyber Security

Jika 10 misi di atas sudah lancar kamu kerjakan dalam waktu < 15 menit, kamu sudah siap lanjut ke tiga pilar utama kompetisi **LKS Cyber Security**:

```mermaid
flowchart LR
    B0["Buku 00\nLinux Basics (Selesai!)"] --> B1["Buku 01\nInfrastructure Hardening"]
    B0 --> B2["Buku 02\nRed Team CTF (Web/Crypto/Pwn)"]
    B0 --> B3["Buku 03\nBlue Team CTF (RE/Forensics/SOC)"]
```

- **Langkah 1**: Praktik langsung **Lab 01 Linux Hardening** bersama pembimbing sambil membuka [Buku 01 — Infrastructure Hardening](../cybersec-infra/).
- **Langkah 2**: Mulai kerjakan soal pemanasan di arena **GZ::CTF** sambil mempelajari [Buku 02 — Offensive Security](../cybersec-offensive/) dan [Buku 03 — Defensive Security](../cybersec-defensive/).
- **Langkah 3**: Eksplorasi dashboard **Wazuh SIEM** untuk membiasakan investigasi log dan alert SOC.
