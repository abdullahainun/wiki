# Modul 1: Keamanan Jaringan & Server Hardening

Server yang hanya "bisa menyala" belum siap dipasang di dunia nyata. Pada modul ini siswa Kelas 12 belajar mengamankan infrastruktur secara berlapis (*Defense in Depth*): memahami ancaman keamanan, mengaktifkan **HTTPS/TLS & Reverse Proxy**, membangun **VPN WireGuard**, serta memasang proteksi otomatis **`fail2ban`**.

## Tujuan Pembelajaran

1. Menjelaskan prinsip **CIA Triad** dan jenis ancaman jaringan umum (Brute-Force, MITM, DDoS, Ransomware) serta cara audit port lokal menggunakan `nmap`.
2. Mengonfigurasi **Nginx Reverse Proxy** dan enkripsi **HTTPS/TLS** (Self-Signed di lab & Let's Encrypt di produksi).
3. Membangun koneksi terenkripsi **VPN WireGuard** dan memasang **`fail2ban`** untuk memblokir penyerang SSH secara otomatis.

## Peta Materi

| Bab | Topik | Fokus Utama |
| :--- | :--- | :--- |
| 1.1 | [Ancaman Keamanan & Prinsip CIA Triad](./01-ancaman-keamanan-dan-prinsip-cia.md) | CIA Triad, jenis serangan, audit port lokal dengan `nmap` |
| 1.2 | [HTTPS/TLS & Reverse Proxy Nginx](./02-https-tls-dan-reverse-proxy.md) | Reverse proxy, OpenSSL self-signed, Certbot/Let's Encrypt |
| 1.3 | [VPN WireGuard & Proteksi Fail2ban](./03-vpn-wireguard-dan-hardening-ssh.md) | Tunnel VPN modern WireGuard & auto-ban SSH brute-force |
