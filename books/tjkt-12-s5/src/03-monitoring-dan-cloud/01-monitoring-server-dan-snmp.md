# 3.1 Monitoring Server & Jaringan (SNMP & Uptime)

> **Target Belajar**: Memahami metrik vital yang wajib dipantau pada server/router, peran protokol **SNMP**, serta mampu menjalankan dashboard monitoring modern (**Uptime Kuma**) menggunakan Docker.

## Apa Saja yang Wajib Dipantau (*Key Metrics*)?

1. **Availability (Uptime)**: Apakah server/router/website merespons `ping` dan HTTP `200 OK`?
2. **Resource Server**: Penggunaan **CPU**, **RAM**, dan **Disk** (peringatan dini sebelum disk penuh 100% yang bisa mematikan database!).
3. **Traffic Jaringan**: Bandwidth *upload/download* pada interface router (`ether1`) untuk mendeteksi lonjakan trafik abnormal.
4. **Masa Berlaku SSL**: Peringatan sebelum sertifikat HTTPS kedaluwarsa.

## Mengenal SNMP (*Simple Network Management Protocol*)

**SNMP** (UDP port `161`) adalah protokol standar untuk mengambil data kesehatan (CPU, suhu, trafik tiap port) dari **Router MikroTik, Switch, dan Server** secara terpusat ke server monitoring (seperti Zabbix, LibreNMS, atau Prometheus + Grafana).

Mengaktifkan SNMP (read-only) di MikroTik:
```routeros
/snmp set enabled=yes contact="admin@smkm.sch.id" location="Ruang Server SMKM"
```

## Praktik Cepat: Dashboard Monitoring dengan Uptime Kuma (Docker)

Dengan bekal Docker dari Kelas 11 (Modul 4), kita bisa menjalankan dashboard monitoring cantik lengkap dengan notifikasi Telegram/Discord hanya dalam 1 menit:

```bash
docker run -d --restart=always \
  -p 3001:3001 \
  -v uptime-kuma:/app/data \
  --name uptime-kuma \
  louislam/uptime-kuma:1
```

Buka `http://192.168.56.10:3001` di browser, buat akun admin, lalu tambahkan monitor:
- **HTTP(s)**: `http://smkm.sch.local` (interval 60 detik)
- **Ping**: `192.168.100.1` (Router MikroTik) dan `8.8.8.8` (Internet)

---

## Latihan & Evaluasi 3.1

1. Mengapa pemantauan kapasitas **Disk** sangat krusial pada server produksi? Apa dampak yang terjadi jika partisi `/` penuh 100%?
2. **(Praktikum)** Jalankan **Uptime Kuma** via Docker pada port `3001`, tambahkan minimal 2 target monitor (Web Server Nginx dan IP Gateway/Router), lalu uji mematikan sementara Nginx (`sudo systemctl stop nginx`) untuk melihat status berubah menjadi **DOWN** di dashboard!
