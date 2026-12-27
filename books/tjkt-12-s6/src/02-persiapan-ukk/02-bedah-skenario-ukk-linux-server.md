# 2.2 Bedah Skenario UKK: Linux Server Terpadu

> **Target Belajar**: Menguasai urutan pengerjaan tercepat dan checklist validasi untuk paket soal **UKK Administrasi Server Linux** (Ubuntu/Debian).

## Urutan Eksekusi Emas UKK Linux Server

1. **Hostname & IP Statis (`netplan`)**
   - `sudo hostnamectl set-hostname srv-ukk`
   - Konfigurasi `/etc/netplan/*.yaml` dengan indentasi 2 spasi, `sudo chmod 600 /etc/netplan/*.yaml`, lalu `sudo netplan apply`.
   - Verifikasi `ip -br a` dan `ping 8.8.8.8` (jika ada adapter NAT untuk `apt install`).
2. **Remote Access & Firewall Dasar**
   - Pasang `openssh-server`, set `PermitRootLogin no`, validasi `sudo sshd -t`, restart `ssh`.
   - Buka port SSH di `ufw` sebelum `sudo ufw enable`.
3. **DNS Server (`Bind9`)**
   - Pasang `bind9 bind9utils dnsutils`.
   - Atur `named.conf.options` (forwarders), `named.conf.local` (zona forward & reverse), buat file `db.<domain>` dan `db.<reverse>`.
   - **Wajib validasi** dengan `sudo named-checkconf` dan `sudo named-checkzone` sebelum restart!
   - Uji `nslookup <domain> <IP-server>` dan `nslookup <IP-server> <IP-server>`.
4. **Web Server (`Nginx`) + Virtual Host + HTTPS**
   - Pasang `nginx`, buat folder `/var/www/<domain>/html`, tulis `index.html`.
   - Buat Server Block di `/etc/nginx/sites-available/`, symlink ke `sites-enabled/`.
   - Jika soal meminta HTTPS: buat sertifikat self-signed `openssl` dan aktifkan `listen 443 ssl`.
   - **Wajib validasi** dengan `sudo nginx -t` sebelum `sudo systemctl reload nginx`!
5. **File Server (`Samba`) & Otomasi Backup**
   - Pasang `samba`, buat folder `/srv/samba/<share>`, tambahkan user `smbpasswd -a`, edit `/etc/samba/smb.conf`, validasi dengan `testparm`, restart `smbd`.
   - Pastikan seluruh port layanan (`Nginx Full`, `Bind9`, `Samba`) sudah diizinkan di `ufw`.
