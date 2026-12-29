# Cyber Security 01: Infrastructure Hardening (Linux) & Lab Environment

Selamat datang di modul **Infrastructure Hardening (Linux)**!

Buku ini disusun sebagai panduan praktikum keamanan infrastruktur server Linux berbasis standar industri (*CIS Ubuntu Linux Benchmark*, *Securing Debian Manual*, dan *NIST SP 800-123*). Materi dirancang agar mudah dipraktikkan di lingkungan lab virtual (**Proxmox / VirtualBox**) maupun sebagai bekal kompetensi **Cyber Security**.

> **Prinsip Emas Hardening**: Mengamankan server bukan berarti mematikan semua layanan. Tujuan utama *hardening* adalah **memperkecil permukaan serangan (*attack surface*)** sambil tetap menjaga **ketersediaan layanan utama (*availability*)** yang dibutuhkan pengguna.

## Peta Modul

```mermaid
flowchart LR
    M1["Modul 1\nLab & Workstation"] --> M2["Modul 2\nPAM & Audit Akun"]
    M2 --> M3["Modul 3\nServices & Default Config"]
    M3 --> M4["Modul 4\nNetwork & Kernel"]
    M4 --> M5["Modul 5\nLogging, Auditd, & SOP"]
```

1. **Modul 1 — Persiapan Lab & Workstation**: Instalasi toolkit praktikum Cyber Security dan arsitektur lab terisolasi berbasis Proxmox + Tailscale.
2. **Modul 2 — Privileged Access Management (PAM) & Audit Akun**: Audit akun pengguna, `sudoers`, file SUID/SGID berbahaya, kebijakan kompleksitas kata sandi (`pam_pwquality`), dan proteksi *brute-force* lokal (`pam_faillock`).
3. **Modul 3 — Pengamanan Layanan & Konfigurasi Default**: Identifikasi *dangerous/exposed services*, hardening SSH, Web Server (Nginx/Apache), Database (MySQL/MariaDB), File Sharing (FTP/SMB), serta *permission* filesystem.
4. **Modul 4 — Network Service Security & Kernel Hardening**: Konfigurasi firewall host (*UFW* / `iptables`), proteksi otomatis `fail2ban`, dan penguatan parameter jaringan kernel melalui `sysctl`.
5. **Modul 5 — Logging, Auditing, & SOP Hardening**: Pengelolaan log sistem (`rsyslog`, `journald`), pemantauan aktivitas sensitif dengan `auditd`, serta **SOP Checklist Eksekusi Cepat** untuk audit & hardening berwaktu.

## Referensi Pendamping

- **CIS Ubuntu Linux 22.04 / 24.04 LTS Benchmark** — Center for Internet Security (CIS).
- **Securing Debian Manual** — Debian Documentation Project.
- **NIST SP 800-123** — *Guide to General Server Security* (tersedia di EPUB Reader lokal portal ini: `../reader.html?file=./epubs/nist-sp800-123.epub`).
- **Linux Server Profesional & DevSecOps (Onno W. Purbo, 2026)** — tersedia di koleksi PDF lokal portal ini (`../pdfs/onno-linux-server-profesional-devsecops-2026.pdf`).
- **Cheatsheet Cepat Linux Hardening (1 Halaman Siap Cetak)** — tersedia di koleksi PDF lokal (`../pdfs/cheatsheet-linux-hardening.pdf`).
