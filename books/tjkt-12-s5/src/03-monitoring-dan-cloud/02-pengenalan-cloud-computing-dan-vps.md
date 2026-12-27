# 3.2 Pengenalan Cloud Computing & Deploy VPS

> **Target Belajar**: Membedakan **On-Premise vs Cloud Computing**, memahami model **IaaS, PaaS, SaaS**, serta menguasai *checklist* wajib saat pertama kali menyewa **Cloud VPS** di internet.

## On-Premise vs Cloud Computing

- **On-Premise**: Sekolah membeli server fisik sendiri, menaruhnya di ruang server ber-AC, mengurus listrik/UPS, dan mengganti hard disk sendiri jika rusak.
- **Cloud Computing**: Menyewa sumber daya komputasi (server, penyimpanan, jaringan) melalui internet sesuai pemakaian (*pay-as-you-go*) dari penyedia seperti **AWS, Google Cloud, Azure, DigitalOcean, atau penyedia VPS lokal Indonesia**.

### 3 Model Layanan Cloud

| Model | Kepanjangan | Apa yang Kamu Kelola? | Contoh |
| :--- | :--- | :--- | :--- |
| **IaaS** | *Infrastructure as a Service* | OS, aplikasi, firewall, backup (hardware dikelola penyedia) | **VPS Ubuntu**, AWS EC2, Google Compute Engine |
| **PaaS** | *Platform as a Service* | Hanya kode aplikasi & data (OS & server dikelola penyedia) | Vercel, Cloudflare Pages, Railway, **GitHub Pages** |
| **SaaS** | *Software as a Service* | Langsung pakai aplikasi jadi | Google Workspace, Microsoft 365, Notion |

## Checklist Wajib 10 Menit Pertama Saat Menyewa VPS Baru

Saat pertama kali login ke Cloud VPS (`ssh root@<IP-PUBLIC>`), lakukan 6 langkah keamanan berikut sebelum menaruh aplikasi apa pun:

1. **Update Sistem**: `apt update && apt upgrade -y`
2. **Buat User Non-Root dengan `sudo`**: Jangan bekerja sebagai `root`!
3. **Pasang SSH Key & Matikan Login Password/Root**: Edit `/etc/ssh/sshd_config` (`PermitRootLogin no`, `PasswordAuthentication no`).
4. **Aktifkan Firewall UFW**: Buka hanya port yang diperlukan (`OpenSSH`, `80`, `443`).
5. **Pasang `fail2ban`**: Tangkal bot *brute-force* dari seluruh dunia.
6. **Atur Zona Waktu & DNS Publik**: `timedatectl set-timezone Asia/Jakarta`, lalu arahkan **A Record** domainmu di panel DNS ke IP Public VPS.

---

## Latihan & Evaluasi 3.2

1. Kelompokkan layanan berikut ke dalam **IaaS**, **PaaS**, atau **SaaS**: Google Drive, Ubuntu VPS di DigitalOcean, GitHub Pages, dan Gmail.
2. Mengapa seorang siswa yang sudah menguasai **Ubuntu Server VM di VirtualBox (Modul 2 Kelas 11)** pada dasarnya sudah mampu mengelola **Cloud VPS** di AWS/Google Cloud?
