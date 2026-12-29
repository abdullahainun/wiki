# Modul 3: Pengamanan Layanan & Konfigurasi Default

Sebagian besar insiden peretasan server bukan disebabkan oleh *zero-day* yang canggih, melainkan karena **layanan berbahaya yang dibiarkan terbuka** (seperti Telnet, FTP tanpa enkripsi, Redis tanpa password) dan **konfigurasi bawaan (*default configuration*)** yang belum diamankan.

## Daftar Materi

1. **[3.1 Audit Dangerous & Exposed Services](./01-audit-dangerous-dan-exposed-services.md)** — Memetakan seluruh port terbuka dengan `ss`/`nmap`, mematikan layanan tidak perlu, serta mengaudit *scheduled tasks* (`cron` & `systemd timers`).
2. **[3.2 Hardening SSH, Web Server (Nginx/Apache), & Database](./02-hardening-ssh-web-dan-database.md)** — Penguatan konfigurasi standar layanan paling umum di server Linux.
3. **[3.3 Hardening File Sharing (FTP/SMB) & Permission Filesystem](./03-hardening-ftp-smb-dan-permission.md)** — Mengamankan `vsftpd`/Samba, menonaktifkan akses anonim, serta memperkuat *mount options* & *permission* direktori sensitif.
