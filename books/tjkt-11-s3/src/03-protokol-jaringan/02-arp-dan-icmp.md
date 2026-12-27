# 3.2 ARP & ICMP (Ping / Traceroute)

> **Target Belajar**: Memahami cara kerja **ARP** dalam memetakan IP Address ke MAC Address di jaringan lokal, serta peran **ICMP** dalam menguji dan mendiagnosis gangguan konektivitas jaringan.

## ARP (*Address Resolution Protocol*)

Di dalam jaringan lokal (LAN), perangkat tahu **IP Address** tujuan, tetapi pengiriman frame di Layer 2 membutuhkan **MAC Address** fisik. **ARP** bertugas mencari MAC Address tersebut!

```mermaid
sequenceDiagram
    participant A as PC-A (192.168.10.5)
    participant ALL as Semua Perangkat di LAN (Broadcast)
    participant B as PC-B (192.168.10.10)

    A->>ALL: ARP Request (Siapa pemilik IP 192.168.10.10?)
    B-->>A: ARP Reply (Saya! MAC saya AA:BB:CC:11:22:33)
```

Setelah mendapat jawaban, PC-A menyimpannya sementara di **ARP Table / ARP Cache** (bisa dilihat dengan perintah `arp -a` di Windows maupun `ip neigh` di Linux).

## ICMP (*Internet Control Message Protocol*)

**ICMP** adalah protokol di Layer 3 yang digunakan untuk mengirim pesan diagnostik dan laporan error jaringan. Dua perintah paling terkenal yang menggunakan ICMP adalah:

1. **`ping`**: Mengirim paket *ICMP Echo Request* dan menunggu *ICMP Echo Reply* untuk menguji apakah host tujuan aktif dan mengukur waktu tempuhnya (*latency* dalam milidetik/`ms`).
2. **`traceroute` (Linux) / `tracert` (Windows)**: Melacak daftar seluruh router (*hop*) yang dilewati paket dari komputermu hingga sampai ke server tujuan.

### Membaca Pesan Error Umum `ping`

| Pesan Output | Kemungkinan Penyebab |
| :--- | :--- |
| **`Reply from ... time=1ms TTL=64`** | Koneksi lancar dan sehat! |
| **`Request Timed Out (RTO)`** | Paket terkirim, tetapi tidak ada balasan (firewall tujuan memblokir ICMP, atau jalur kembali terputus) |
| **`Destination Host Unreachable`** | Router/PC tidak menemukan rute atau MAC Address tujuan (kabel putus, beda subnet tanpa gateway, atau host mati) |

---

## Latihan & Evaluasi 3.2

1. Jalankan `arp -a` (Windows) atau `ip neigh` (Linux) di komputermu—informasi apa saja yang ditampilkan?
2. Apa perbedaan arti antara **`Request Timed Out`** dan **`Destination Host Unreachable`** saat menjalankan `ping`?
3. Jalankan `tracert 8.8.8.8` (Windows) atau `traceroute 8.8.8.8` (Linux) dan hitung berapa jumlah *hop* (router) yang dilewati untuk mencapai server DNS Google.
