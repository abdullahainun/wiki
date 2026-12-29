# 3.2 Hardening SSH, Web Server (Nginx/Apache), & Database

> **Target Belajar**: Mampu memperbaiki konfigurasi bawaan (*default configuration*) yang lemah pada 3 layanan paling umum di server Linux: **OpenSSH**, **Nginx/Apache**, dan **MySQL/MariaDB**.

---

## 1. Hardening OpenSSH (`/etc/ssh/sshd_config`)

SSH adalah pintu utama administrasi server. Buat file drop-in di `/etc/ssh/sshd_config.d/99-hardening.conf` (atau edit `/etc/ssh/sshd_config`):

```ini
# Larang login langsung sebagai root
PermitRootLogin no

# Larang login tanpa password
PermitEmptyPasswords no

# Gunakan SSH Key (aktifkan 'PasswordAuthentication no' HANYA jika SSH Key sudah diuji!)
PubkeyAuthentication yes
# PasswordAuthentication no

# Batasi percobaan login dan sesi idle
MaxAuthTries 3
MaxSessions 2
LoginGraceTime 30
ClientAliveInterval 300
ClientAliveCountMax 2

# Matikan fitur forwarding yang tidak dibutuhkan
X11Forwarding no
AllowTcpForwarding no
AllowAgentForwarding no

# Batasi hanya user/grup tertentu yang boleh SSH (opsional, sesuaikan kebutuhan)
# AllowUsers admin

# Catat aktivitas SSH secara rinci untuk forensik
LogLevel VERBOSE
```

**WAJIB uji sintaks sebelum restart** agar koneksi SSH tidak terputus permanen:
```bash
# Uji konfigurasi (tidak ada output = valid)
sudo sshd -t

# Terapkan konfigurasi
sudo systemctl reload ssh
```

> **Tip Keamanan:** Pastikan *permission* file konfigurasi dan kunci SSH sesuai standar (`chmod 600 /etc/ssh/sshd_config` dan `chmod 600 ~/.ssh/authorized_keys`).

---

## 2. Hardening Web Server (Nginx & Apache)

Konfigurasi bawaan web server sering membocorkan versi perangkat lunak (*server banner*), mengizinkan *directory listing*, dan tidak memasang *security headers*.

### A. Nginx (`/etc/nginx/nginx.conf` & Virtual Host)
1. **Sembunyikan versi Nginx** (di dalam blok `http { ... }`):
   ```nginx
   server_tokens off;
   ```
2. **Tambahkan Security Headers & batasi metode HTTP** (di dalam blok `server { ... }`):
   ```nginx
   add_header X-Frame-Options "SAMEORIGIN" always;
   add_header X-Content-Type-Options "nosniff" always;
   add_header Referrer-Policy "strict-origin-when-cross-origin" always;
   add_header Content-Security-Policy "default-src 'self';" always;

   # Pastikan directory listing mati
   autoindex off;

   # Tolak akses ke file tersembunyi (.git, .env, .htaccess)
   location ~ /\.(?!well-known).* {
       deny all;
   }
   ```
3. **Verifikasi & reload:**
   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

### B. Apache2 (`/etc/apache2/conf-available/security.conf`)
1. **Sembunyikan versi server & OS:**
   ```apache
   ServerTokens Prod
   ServerSignature Off
   TraceEnable Off
   ```
2. **Matikan Directory Listing (`Options -Indexes`)** pada blok `<Directory /var/www/>` di `/etc/apache2/apache2.conf` atau Virtual Host.
3. **Aktifkan modul headers & uji konfigurasi:**
   ```bash
   sudo a2enmod headers
   sudo apache2ctl configtest && sudo systemctl reload apache2
   ```

---

## 3. Hardening Database (MySQL / MariaDB)

Kesalahan default paling sering pada database adalah **bind ke `0.0.0.0`**, **user anonim**, **database `test`**, dan **root bisa login dari remote**.

1. **Jalankan skrip pengamanan bawaan:**
   ```bash
   sudo mysql_secure_installation
   ```
   *(Pastikan menjawab **Yes** untuk: hapus anonymous users, larang remote root login, hapus database `test`, dan reload privilege tables.)*

2. **Pastikan database hanya mendengarkan di `127.0.0.1`** (kecuali memang arsitektur terpisah):
   Edit `/etc/mysql/mysql.conf.d/mysqld.cnf` (MySQL) atau `/etc/mysql/mariadb.conf.d/50-server.cnf` (MariaDB):
   ```ini
   [mysqld]
   bind-address = 127.0.0.1
   local_infile = 0
   ```
   - `local_infile = 0`: Mencegah eksploitasi pembacaan file lokal server melalui query SQL `LOAD DATA LOCAL INFILE`.

3. **Restart & verifikasi binding:**
   ```bash
   sudo systemctl restart mysql   # atau mariadb
   sudo ss -tulpn | grep 3306
   ```

---

## Latihan & Evaluasi 3.2

1. Mengapa perintah `sudo sshd -t` dan `sudo nginx -t` wajib dijalankan sebelum melakukan `reload`/`restart` layanan?
2. Apa risiko jika direktori web di Nginx/Apache menyertakan file `.git` atau `.env` yang dapat diakses publik melalui browser?
3. **(Praktikum)** Terapkan konfigurasi hardening SSH di VM lab (tanpa mematikan akses login yang sedang dipakai), lalu cek header respons web server dengan `curl -I http://localhost` untuk memastikan versi Nginx/Apache tidak lagi tampil.
