# 1.4 Model Referensi OSI & TCP/IP

> **Target Belajar**: Memahami fungsi 7 lapisan **Model OSI**, pemetaannya ke **4 lapisan Model TCP/IP**, serta proses **Enkapsulasi** saat data dikirim melalui jaringan.

## Mengapa Perlu Model Referensi?

Agar perangkat dari berbagai vendor berbeda (laptop Windows, server Linux, router MikroTik, switch Cisco, HP Android) bisa saling berkomunikasi tanpa hambatan, komunikasi jaringan dibagi menjadi lapisan-lapisan standar (*layer*).

## Perbandingan 7 Layer OSI vs 4 Layer TCP/IP

```mermaid
flowchart LR
    subgraph OSI["Model OSI (7 Layer)"]
        direction TB
        O7["7. Application"]
        O6["6. Presentation"]
        O5["5. Session"]
        O4["4. Transport"]
        O3["3. Network"]
        O2["2. Data Link"]
        O1["1. Physical"]
    end

    subgraph TCPIP["Model TCP/IP (4 Layer)"]
        direction TB
        T4["4. Application (HTTP, DNS, SSH, DHCP)"]
        T3["3. Transport (TCP, UDP)"]
        T2["2. Internet (IP, ICMP)"]
        T1["1. Network Access (Ethernet, Wi-Fi)"]
    end

    O7 --- T4
    O6 --- T4
    O5 --- T4
    O4 --- T3
    O3 --- T2
    O2 --- T1
    O1 --- T1
```

## Ringkasan 7 Layer OSI (Dari Atas ke Bawah)

| No | Nama Layer | Satuan Data (PDU) | Peran Utama | Contoh Protokol / Perangkat |
| :---: | :--- | :--- | :--- | :--- |
| **7** | **Application** | Data | Antarmuka layanan jaringan bagi aplikasi pengguna | HTTP, HTTPS, DNS, DHCP, SSH, FTP |
| **6** | **Presentation** | Data | Format data, kompresi, dan enkripsi/dekripsi | TLS/SSL, JPEG, JSON, UTF-8 |
| **5** | **Session** | Data | Membuka, menjaga, dan menutup sesi komunikasi | NetBIOS, RPC, Session API |
| **4** | **Transport** | **Segment** / Datagram | Pengiriman *end-to-end*, nomor **Port**, keandalan data | **TCP**, **UDP** |
| **3** | **Network** | **Packet** | Pengalamatan logis (**IP Address**) dan penentuan jalur (**Routing**) | **IPv4/IPv6**, ICMP, Router |
| **2** | **Data Link** | **Frame** | Pengalamatan fisik (**MAC Address**) dan deteksi error lokal | Ethernet, Wi-Fi, **Switch**, VLAN |
| **1** | **Physical** | **Bits** (`0` dan `1`) | Sinyal listrik, cahaya, atau gelombang radio di media transmisi | Kabel UTP, Fiber Optik, Hub |

> **Jembatan Keledai Menghafal 7 Layer OSI (Bawah ke Atas: 1 → 7)**:
> **P**ak **D**odi **N**aik **T**aksi **S**ampai **P**asar **A**las → *Physical, Data Link, Network, Transport, Session, Presentation, Application*.

## Enkapsulasi & Dekapsulasi

Saat kamu membuka website di browser, data dibungkus lapisan demi lapisan (*header*) dari Layer 7 turun ke Layer 1 (**Enkapsulasi**):
1. Data web (HTTP) diberi *header* **Port** (TCP) → menjadi **Segment**.
2. Diberi *header* **IP Asal & Tujuan** → menjadi **Packet**.
3. Diberi *header* **MAC Address** → menjadi **Frame**.
4. Diubah menjadi sinyal **Bits (`0` dan `1`)** lalu dikirim lewat kabel/Wi-Fi.

Di sisi penerima (Server), proses sebaliknya (**Dekapsulasi**) dilakukan dari Layer 1 naik ke Layer 7 hingga data asli diterima oleh Web Server.

---

## Latihan & Evaluasi 1.4

1. Jika kabel LAN di komputer siswa terlepas sehingga lampu indikator NIC mati, masalah tersebut berada pada **OSI Layer** nomor berapa?
2. Jika siswa salah memasukkan alamat IP (subnet berbeda) sehingga tidak bisa ping ke gateway, masalah tersebut berada pada **OSI Layer** nomor berapa?
3. Sebutkan nama satuan data (**PDU**) pada Layer 4, Layer 3, Layer 2, dan Layer 1!
