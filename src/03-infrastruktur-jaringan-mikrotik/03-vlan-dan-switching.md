# 3.3 Segmentasi Jaringan dengan VLAN

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami konsep **VLAN (IEEE 802.1Q)**, perbedaan **Trunk Port** dan **Access Port**, serta mampu mengonfigurasi multi-VLAN beserta DHCP terpisah pada MikroTik RouterOS.

## Mengapa Jaringan Sekolah Perlu VLAN?

Bayangkan satu gedung sekolah memiliki 200 perangkat (PC Lab Siswa, Laptop Guru, Server Dapodik, dan CCTV) yang semuanya terhubung ke satu jaringan LAN datar tanpa pemisah:
1. **Broadcast Storm**: Lalu lintas *broadcast* dari semua perangkat memenuhi seluruh jaringan sehingga koneksi melambat.
2. **Risiko Keamanan**: Siswa di lab bisa langsung memindai (*scan*) atau mengakses IP server sekolah dan komputer ruang guru.
3. **Boros Kabel**: Tanpa VLAN, memisahkan jaringan guru dan siswa berarti harus menarik kabel dan membeli switch fisik terpisah.

**VLAN (*Virtual Local Area Network*)** memecah **satu jaringan fisik** menjadi beberapa **jaringan logis (virtual)** yang terisolasi di Layer 2 menggunakan standar **IEEE 802.1Q (VLAN Tagging)**.

```text
+-------------------------------+
|    MikroTik Router (R1-SMKM)  |
|  ether2 (Trunk: VLAN 10 & 20) |
+---------------+---------------+
                │  1 Kabel Fisik (Tagged / Trunk)
                ▼
+-------------------------------+
|    Managed Switch / Bridge    |
+-------+---------------+-------+
        │               │
  Port Access       Port Access
   (VLAN 10)         (VLAN 20)
        │               │
  [ Ruang Guru ]    [ Lab Siswa ]
 192.168.100.0/24  192.168.200.0/24
```

## Trunk Port vs Access Port

| Jenis Port | Sifat Paket (Frame) | Digunakan Untuk |
| :--- | :--- | :--- |
| **Trunk Port (Tagged)** | Membawa lalu lintas **banyak VLAN sekaligus** (tiap paket diberi label *VLAN ID*) | Koneksi antar perangkat jaringan (Router ↔ Switch, Switch ↔ Switch, Switch ↔ Access Point Multi-SSID) |
| **Access Port (Untagged)** | Hanya membawa **1 VLAN saja** (label VLAN dilepas sebelum dikirim ke perangkat) | Koneksi ke perangkat akhir (*end-device*: PC, laptop, printer, IP Camera) |

## Konfigurasi VLAN di MikroTik RouterOS

Misalkan pada port `ether2` (sebagai **Trunk**), kita akan membuat dua VLAN:
- **VLAN 10 (`vlan10-guru`)** → Subnet `192.168.100.0/24`, Gateway `192.168.100.1`
- **VLAN 20 (`vlan20-siswa`)** → Subnet `192.168.200.0/24`, Gateway `192.168.200.1`

### Langkah 1: Buat Interface VLAN di `ether2`
- **Winbox**: `Interfaces → tab VLAN` → klik **`+`** → isi Name, VLAN ID, dan Interface (`ether2`).
- **CLI**:
  ```routeros
  /interface vlan add name=vlan10-guru vlan-id=10 interface=ether2
  /interface vlan add name=vlan20-siswa vlan-id=20 interface=ether2
  ```

### Langkah 2: Berikan IP Address pada Masing-Masing Interface VLAN
- **Winbox**: `IP → Addresses` → klik **`+`**.
- **CLI**:
  ```routeros
  /ip address add address=192.168.100.1/24 interface=vlan10-guru comment="Gateway VLAN Guru"
  /ip address add address=192.168.200.1/24 interface=vlan20-siswa comment="Gateway VLAN Siswa"
  ```

### Langkah 3: Buat DHCP Server Terpisah untuk Tiap VLAN
- **Winbox**: `IP → DHCP Server → DHCP Setup` (jalankan sekali untuk `vlan10-guru` dan sekali untuk `vlan20-siswa`).
- **CLI**:
  ```routeros
  # DHCP untuk VLAN 10 (Guru)
  /ip pool add name=pool-guru ranges=192.168.100.10-192.168.100.50
  /ip dhcp-server add name=dhcp-guru interface=vlan10-guru address-pool=pool-guru disabled=no
  /ip dhcp-server network add address=192.168.100.0/24 gateway=192.168.100.1 dns-server=192.168.100.1,8.8.8.8

  # DHCP untuk VLAN 20 (Siswa)
  /ip pool add name=pool-siswa-vlan ranges=192.168.200.10-192.168.200.100
  /ip dhcp-server add name=dhcp-siswa-vlan interface=vlan20-siswa address-pool=pool-siswa-vlan disabled=no
  /ip dhcp-server network add address=192.168.200.0/24 gateway=192.168.200.1 dns-server=192.168.200.1,8.8.8.8
  ```

### Verifikasi Interface VLAN
```routeros
/interface vlan print
/ip address print
/ip dhcp-server lease print
```

> **Catatan Penting (Inter-VLAN Routing)**: Secara default di MikroTik, router **otomatis meneruskan (routing)** lalu lintas antar-VLAN karena kedua subnet terhubung langsung (*connected routes*) di router yang sama. Jika kita ingin **memblokir akses dari VLAN Siswa ke VLAN Guru**, kita akan mengaturnya menggunakan **Firewall Filter** di Bab 3.4!

---

## Latihan & Evaluasi 3.3

### A. Pertanyaan Pemahaman
1. Jelaskan perbedaan fungsi antara **Trunk Port** dan **Access Port** pada implementasi VLAN.
2. Mengapa secara default perangkat di VLAN 10 masih bisa melakukan `ping` ke perangkat di VLAN 20 jika keduanya berada pada router MikroTik yang sama?
3. Apa keuntungan menggunakan VLAN dibandingkan membeli 3 switch fisik terpisah untuk Ruang Guru, Lab TJKT, dan Ruang TU?

### B. Tugas Praktikum
1. Buat 2 interface VLAN pada `ether2`: `vlan10-guru` (VLAN ID `10`) dan `vlan20-siswa` (VLAN ID `20`).
2. Pasang IP Gateway dan DHCP Server terpisah untuk masing-masing VLAN sesuai contoh di atas.
3. Jika memiliki Managed Switch (atau MikroTik kedua sebagai switch), hubungkan `ether2` ke port trunk switch, buat port access untuk VLAN 10 dan VLAN 20, lalu buktikan PC yang dicolok ke port berbeda menerima subnet IP yang berbeda!
