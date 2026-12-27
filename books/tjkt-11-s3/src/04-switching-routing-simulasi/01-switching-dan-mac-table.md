# 4.1 Cara Kerja Switch & MAC Address Table

> **Target Belajar**: Memahami bagaimana Switch di Layer 2 bekerja mempelajari alamat MAC setiap port (*Learning*, *Forwarding*, *Flooding*) serta memahami konsep *Collision Domain* dan *Broadcast Domain*.

## Bagaimana Switch Bekerja?

Saat baru dinyalakan, **MAC Address Table** (*CAM Table*) di dalam Switch masih kosong. Switch mempelajari perangkat yang terhubung secara otomatis lewat 3 mekanisme:

1. **Learning**: Setiap kali frame masuk dari sebuah port (misal `Fa0/1`), Switch mencatat **MAC Address asal** tersebut ke dalam MAC Table (`Fa0/1 → AA:BB:CC:01`).
2. **Flooding**: Jika MAC Address tujuan **belum ada** di tabel (atau berupa alamat broadcast `FF:FF:FF:FF:FF:FF`), Switch meneruskan frame ke **semua port kecuali port pengirim**.
3. **Forwarding (Unicast)**: Jika MAC Address tujuan **sudah dikenal** di tabel (misal `Fa0/2`), Switch langsung mengirim frame **hanya ke port `Fa0/2`**—cepat, efisien, dan tidak mengganggu port lain!

```mermaid
flowchart LR
    PC1["PC-1 (MAC: ...01)"] ---|"Port Fa0/1"| SW["Switch Layer 2 (MAC Table: Fa0/1=..01, Fa0/2=..02)"]
    SW ---|"Port Fa0/2"| PC2["PC-2 (MAC: ...02)"]
    SW ---|"Port Fa0/3"| PC3["PC-3 (MAC: ...03)"]
```

## Collision Domain vs Broadcast Domain

- **Collision Domain**: Area tempat dua paket data bisa saling bertabrakan jika dikirim bersamaan.
  - Pada **Hub**: Semua port adalah **1 Collision Domain** (sering tabrakan).
  - Pada **Switch**: **Setiap 1 port = 1 Collision Domain terpisah** (tidak ada tabrakan berkat *full-duplex*).
- **Broadcast Domain**: Area jangkauan paket broadcast (seperti *ARP Request* dan *DHCP Discover*).
  - **Switch** secara default meneruskan broadcast ke seluruh port (1 Broadcast Domain, kecuali dipecah dengan **VLAN** di Semester 4!).
  - **Router** **memecah Broadcast Domain**—paket broadcast tidak pernah diteruskan melewati interface Router.

---

## Latihan & Evaluasi 4.1

1. Jelaskan perbedaan antara proses **Flooding** dan **Forwarding** pada Switch Layer 2!
2. Jika sebuah Switch 24-port terhubung ke 24 komputer tanpa VLAN, ada berapa **Collision Domain** dan berapa **Broadcast Domain**?
3. Perangkat apakah yang mampu memecah **Broadcast Domain** secara alami?
