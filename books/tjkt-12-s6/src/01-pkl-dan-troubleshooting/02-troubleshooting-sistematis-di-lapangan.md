# 1.2 Troubleshooting Sistematis di Lapangan

> **Target Belajar**: Menguasai alur diagnosis masalah jaringan dan server secara terstruktur menggunakan pendekatan **OSI Bottom-Up** agar tidak menebak-nebak saat menangani gangguan nyata.

## Alur Troubleshooting Cepat (OSI Bottom-Up)

```mermaid
flowchart LR
    L1["1. Fisik (L1): Kabel, LED Port, Power, Wi-Fi"] --> L2["2. Link (L2): MAC, VLAN, Switch"]
    L2 --> L3["3. IP & Route (L3): ip a, ping Gateway, ping 8.8.8.8"]
    L3 --> L4["4. Port & Firewall (L4): ss -tulnp, ufw, Firewall MikroTik"]
    L4 --> L7["5. Aplikasi & DNS (L7): nslookup, curl, journalctl / log"]
```

## 4 Studi Kasus Gangguan Paling Sering di Lapangan

| Kasus di Lapangan | Gejala | Cara Cek Cepat | Solusi Umum |
| :--- | :--- | :--- | :--- |
| **1. DNS Bermasalah** | `ping 8.8.8.8` berhasil, tapi browser tidak bisa buka situs | `nslookup google.com` / `cat /etc/resolv.conf` | Perbaiki alamat DNS (`8.8.8.8` / `1.1.1.1`) atau cek `allow-remote-requests` di router |
| **2. IP Conflict / DHCP Habis** | Klien dapat IP `169.254.x.x` atau koneksi putus-nyambung | Cek `/ip dhcp-server lease print` & pool | Perbesar range DHCP Pool, kurangi *lease time*, cek apakah ada router liar (*rogue DHCP*) |
| **3. Disk Server Penuh 100%** | Website error `500`, database mati, tidak bisa simpan file | `df -h` & `du -sh /var/log/*` | Bersihkan log lama (`journalctl --vacuum-time=7d`) atau arsip backup berlebih |
| **4. Layanan Web/SSH Mati** | `Connection Refused` saat diakses klien | `systemctl status nginx` & `sudo ufw status` | Baca error di `journalctl -u nginx -n 20`, perbaiki config, buka port di UFW |

---

## Latihan & Evaluasi 1.2

Seorang guru melapor bahwa komputernya di Ruang Guru **tidak bisa membuka situs `google.com`**, tetapi lampu indikator kabel LAN menyala hijau dan `ping 192.168.100.1` (Gateway) berhasil. Susunlah **3 langkah pengecekan berurutan** untuk menemukan akar masalahnya!
