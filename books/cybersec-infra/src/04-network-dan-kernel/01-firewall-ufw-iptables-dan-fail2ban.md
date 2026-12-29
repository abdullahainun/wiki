# 4.1 Firewall Host-Based (UFW & iptables) + Fail2ban

> **Target Belajar**: Menerapkan kebijakan firewall **default-deny** (*allowlist*) menggunakan **UFW** atau **iptables**, serta memasang **Fail2ban** untuk memblokir otomatis IP pelaku *brute-force*.

## Prinsip Dasar Firewall Host: *Default Deny*

Alih-alih memblokir port berbahaya satu per satu (*denylist*), standar keamanan mewajibkan kebijakan **Default Deny Incoming**: tolak seluruh koneksi masuk secara default, lalu buka **hanya** port layanan yang benar-benar dibutuhkan!

```mermaid
flowchart LR
    NET["Traffic Masuk\n(LAN / Internet)"] --> FW{"Host Firewall\n(UFW / iptables)"}
    FW -- "Port 22/tcp (SSH - Rate Limited)" --> OK1["ALLOW"]
    FW -- "Port 80, 443/tcp (Web)" --> OK2["ALLOW"]
    FW -- "Port Lain (Telnet, DB, dll.)" --> DROP["DENY / DROP"]
```

---

## 1. Konfigurasi UFW (*Uncomplicated Firewall*) di Ubuntu

> **Aturan Keselamatan SSH:** Selalu izinkan port SSH (`22/tcp`) **sebelum** menjalankan `ufw enable` agar kamu tidak terkunci di luar server!

```bash
# 1. Pasang UFW jika belum ada
sudo apt update && sudo apt install -y ufw

# 2. Terapkan kebijakan default (tolak masuk, izinkan keluar)
sudo ufw default deny incoming
sudo ufw default allow outgoing

# 3. Izinkan SSH dengan rate-limiting (blokir otomatis jika >6 koneksi dalam 30 detik)
sudo ufw limit 22/tcp comment 'SSH rate-limited'

# 4. Izinkan HANYA layanan yang memang wajib berjalan (contoh: HTTP & HTTPS)
sudo ufw allow 80/tcp comment 'HTTP'
sudo ufw allow 443/tcp comment 'HTTPS'

# 5. Aktifkan logging UFW & nyalakan firewall
sudo ufw logging on
sudo ufw --force enable

# 6. Verifikasi aturan aktif dengan nomor urut
sudo ufw status numbered
```

### Menghapus Aturan yang Salah
```bash
# Hapus aturan berdasarkan nomor urut dari 'ufw status numbered'
sudo ufw delete <NOMOR_ATURAN>
```

---

## 2. Alternatif Langsung dengan `iptables` (Jika UFW Tidak Dipakai)

Beberapa sistem atau skenario audit menggunakan `iptables` secara langsung:

```bash
# Izinkan loopback & koneksi yang sudah terbentuk (ESTABLISHED, RELATED)
sudo iptables -A INPUT -i lo -j ACCEPT
sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

# Izinkan SSH dan HTTP/HTTPS
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT

# Set kebijakan default INPUT menjadi DROP
sudo iptables -P INPUT DROP
sudo iptables -P FORWARD DROP
sudo iptables -P OUTPUT ACCEPT

# Cek aturan aktif
sudo iptables -L -n -v
```

Agar aturan `iptables` tetap bertahan setelah reboot, pasang paket `iptables-persistent` lalu jalankan `sudo netfilter-persistent save`.

---

## 3. Proteksi Brute-Force Otomatis dengan `fail2ban`

`fail2ban` membaca log autentikasi (seperti `/var/log/auth.log`) dan otomatis menambahkan aturan pemblokiran firewall terhadap IP yang gagal login berulang kali.

```bash
sudo apt install -y fail2ban

# Buat konfigurasi lokal (jangan ubah /etc/fail2ban/jail.conf langsung)
sudo tee /etc/fail2ban/jail.local > /dev/null << 'EOF'
[DEFAULT]
bantime  = 1h
findtime = 10m
maxretry = 3
backend  = systemd

[sshd]
enabled  = true
port     = ssh
EOF

sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
```

---

## Latihan & Evaluasi 4.1

1. Mengapa perintah `sudo ufw limit 22/tcp` harus dijalankan **sebelum** `sudo ufw enable`?
2. Apa perbedaan antara `ufw allow 22/tcp` dan `ufw limit 22/tcp`?
3. **(Praktikum)** Aktifkan UFW dengan kebijakan *default deny incoming*, buka hanya port SSH dan web server, lalu uji dari mesin lain menggunakan `nmap -sT <IP-TARGET>` untuk memastikan port selain yang diizinkan tidak lagi merespons.
