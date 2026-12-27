# 1.3 VPN WireGuard & Proteksi Fail2ban

> **Target Belajar**: Memahami konsep **VPN (*Virtual Private Network*)** dengan protokol modern **WireGuard**, serta memasang **`fail2ban`** untuk memblokir otomatis IP penyerang *brute-force* SSH.

## Mengenal VPN & WireGuard

**VPN** membentuk "terowongan" (*tunnel*) terenkripsi di atas jaringan publik (internet) sehingga administrator dari rumah dapat mengakses jaringan internal/server sekolah seolah-olah sedang mencolokkan kabel LAN langsung di ruang server!

```mermaid
flowchart LR
    ADM["Laptop Admin (Di Rumah / 4G)"] -->|"WireGuard Tunnel (UDP 51820 — Terenkripsi)"| SRV["VPN Server Sekolah (10.100.0.1)"]
    SRV --- LAN["Jaringan Internal Server (192.168.56.0/24)"]
```

Dibandingkan VPN lama (PPTP/OpenVPN), **WireGuard** jauh lebih cepat, konfigurasi sangat singkat, dan sudah tertanam langsung di kernel Linux modern maupun **MikroTik RouterOS v7**.

### Konsep Dasar Konfigurasi WireGuard (Ubuntu)
```bash
# 1. Pasang WireGuard
sudo apt update && sudo apt install -y wireguard

# 2. Buat pasangan kunci (Private & Public Key) untuk Server
wg genkey | tee server_private.key | wg pubkey > server_public.key
chmod 600 server_private.key
```

Contoh file `/etc/wireguard/wg0.conf` di Server:
```ini
[Interface]
Address = 10.100.0.1/24
ListenPort = 51820
PrivateKey = <ISI_SERVER_PRIVATE_KEY>

[Peer]
# Laptop Admin
PublicKey = <ISI_CLIENT_PUBLIC_KEY>
AllowedIPs = 10.100.0.2/32
```

Aktifkan interface VPN dan buka port UDP `51820` di UFW:
```bash
sudo ufw allow 51820/udp
sudo systemctl enable --now wg-quick@wg0
sudo wg show
```

## Proteksi Brute-Force Otomatis dengan `fail2ban`

**Fail2ban** memantau file log (`/var/log/auth.log`) secara real-time. Jika sebuah IP gagal login SSH beberapa kali berturut-turut, `fail2ban` otomatis memblokir IP tersebut di firewall selama jangka waktu tertentu!

```bash
# 1. Pasang fail2ban
sudo apt install -y fail2ban

# 2. Buat file konfigurasi lokal (jangan edit jail.conf langsung)
sudo tee /etc/fail2ban/jail.local > /dev/null << 'EOF'
[sshd]
enabled  = true
port     = ssh
maxretry = 3
findtime = 10m
bantime  = 1h
EOF

# 3. Restart & cek status jail sshd
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
```

---

## Latihan & Evaluasi 1.3

1. Mengapa **WireGuard** kini lebih direkomendasikan dibandingkan protokol VPN lama seperti PPTP?
2. Pada konfigurasi `fail2ban` di atas, apa yang terjadi jika seseorang salah memasukkan password SSH sebanyak **3 kali dalam 10 menit**?
3. **(Praktikum)** Pasang `fail2ban` di VM Ubuntu Server-mu, aktifkan jail `[sshd]`, lalu verifikasi dengan `sudo fail2ban-client status sshd`.
