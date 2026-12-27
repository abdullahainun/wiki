# 3.4 Firewall Filter & Keamanan Jaringan

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami cara kerja **Chain (`input`, `forward`, `output`)** pada Firewall MikroTik, mampu melindungi router dari akses tidak sah, mengisolasi antar-jaringan (VLAN), dan memblokir akses ke layanan/port tertentu.

## Memahami 3 Chain Utama Firewall MikroTik

Firewall di MikroTik memeriksa paket secara **berurutan dari atas ke bawah** (*top-to-bottom*). Begitu paket cocok dengan satu aturan (*rule*), aksi (`accept`, `drop`, `reject`) langsung dieksekusi.

Hal terpenting sebelum menulis aturan firewall adalah memahami **Chain** (arah tujuan paket):

```text
                        ┌─────────────────────────┐
                        │     Router MikroTik     │
   Paket menuju router  │                         │  Paket berasal dari router
  ────────(INPUT)──────▶│   Winbox, SSH, Ping     │────────(OUTPUT)────────▶
                        │   ke IP Router sendiri  │
                        └─────────────────────────┘

   Paket HANYA MELEWATI router (dari Klien ──▶ Internet, atau VLAN 20 ──▶ VLAN 10)
  ──────────────────────────────(FORWARD)──────────────────────────────────▶
```

| Chain | Arah Paket | Contoh Kasus |
| :--- | :--- | :--- |
| **`input`** | **Masuk menuju router itu sendiri** | Akses Winbox (`8291`), SSH (`22`), Ping ke IP router (`192.168.10.1`) |
| **`forward`** | **Melewati router** dari satu jaringan ke jaringan lain | Klien LAN mengakses internet, VLAN Siswa mengakses VLAN Guru |
| **`output`** | **Keluar berasal dari router itu sendiri** | Router melakukan `ping 8.8.8.8` atau cek update RouterOS |

## 1. Melindungi Router (Chain `input`)

Langkah keamanan paling dasar adalah:
- Izinkan koneksi yang sudah mapan (`established, related`).
- Izinkan akses manajemen (Winbox/SSH) **hanya dari jaringan Admin/Guru**, blokir akses manajemen dari jaringan Siswa atau internet (`ether1`).

- **Winbox**: `IP → Firewall → tab Filter Rules` → klik **`+`**.
- **CLI**:
  ```routeros
  # 1. Izinkan paket balasan dari koneksi yang sudah valid
  /ip firewall filter add chain=input connection-state=established,related action=accept comment="Allow Established/Related"

  # 2. Buang paket rusak / tidak valid
  /ip firewall filter add chain=input connection-state=invalid action=drop comment="Drop Invalid"

  # 3. Tolak akses Winbox (8291) dan SSH (22) dari jaringan Siswa (VLAN 20)
  /ip firewall filter add chain=input src-address=192.168.200.0/24 protocol=tcp dst-port=8291,22 action=drop comment="Blokir Winbox/SSH dari Siswa"

  # 4. Tolak semua koneksi baru yang datang dari arah internet (ether1) menuju router
  /ip firewall filter add chain=input in-interface=ether1 action=drop comment="Drop semua akses masuk dari WAN"
  ```

> **Peringatan Penting**: Selalu perhatikan **urutan aturan** (`move` ke atas/bawah di Winbox) dan jangan pernah memblokir IP/interface yang sedang kamu pakai untuk meremote router! Fitur **Safe Mode** (tombol di pojok kiri atas Winbox atau `Ctrl+X` di CLI) sangat berguna: jika kamu salah setting hingga koneksi terputus, MikroTik otomatis membatalkan perubahan terakhir.

## 2. Mengisolasi Jaringan / Antar-VLAN (Chain `forward`)

Misalkan kita ingin **VLAN 20 (Siswa — `192.168.200.0/24`) tetap bisa mengakses internet**, tetapi **tidak boleh mengakses VLAN 10 (Guru — `192.168.100.0/24`)** maupun jaringan Server Admin:

```routeros
# Blokir seluruh lalu lintas dari VLAN Siswa menuju VLAN Guru
/ip firewall filter add chain=forward src-address=192.168.200.0/24 dst-address=192.168.100.0/24 action=drop comment="Isolasi Siswa ke Guru"
```

> **Tips**: Jika Guru (`192.168.100.0/24`) tetap boleh mengakses PC Siswa, tambahkan aturan `chain=forward connection-state=established,related action=accept` **di atas** aturan blokir tersebut agar paket balasan dari Siswa ke Guru tetap diizinkan!

## 3. Memblokir Layanan / Port Tertentu (Contoh: Ping atau Situs)

### Contoh A: Memblokir Ping (`icmp`) ke Router dari Jaringan Siswa
```routeros
/ip firewall filter add chain=input src-address=192.168.200.0/24 protocol=icmp action=drop comment="Blokir Ping ke Router dari Siswa"
```

### Contoh B: Memblokir Akses ke Alamat IP/Domain Tertentu Menggunakan Address List
```routeros
# 1. Buat daftar domain yang diblokir (MikroTik otomatis resolve IP-nya)
/ip firewall address-list add list=situs-diblokir address=example.com

# 2. Blokir lalu lintas klien menuju daftar tersebut di chain forward
/ip firewall filter add chain=forward dst-address-list=situs-diblokir action=drop comment="Blokir Situs Terlarang"
```

## Memantau Aturan Firewall yang Bekerja

```routeros
# Melihat semua rule beserta jumlah paket & byte yang terkena rule tersebut
/ip firewall filter print stats
```
Di Winbox, kamu bisa melihat kolom **Bytes** dan **Packets** yang terus bertambah setiap kali ada lalu lintas yang cocok dengan aturan tersebut.

---

## Latihan & Evaluasi 3.4

### A. Pertanyaan Pemahaman
1. Jika seorang siswa mencoba melakukan `ping 192.168.10.1` (IP router), chain mana yang memproses paket tersebut (`input`, `forward`, atau `output`)? Bagaimana jika siswa tersebut melakukan `ping 8.8.8.8`?
2. Apa fungsi fitur **Safe Mode** di MikroTik dan kapan sebaiknya diaktifkan?
3. Mengapa urutan aturan (*rule order*) di Firewall Filter sangat menentukan berhasil atau tidaknya sebuah blokir?

### B. Tugas Praktikum
1. Aktifkan aturan firewall untuk melindungi router dari akses masuk arah WAN (`ether1`).
2. Buat aturan isolasi di chain `forward` agar jaringan Siswa tidak bisa melakukan `ping` maupun mengakses komputer di jaringan Guru/Server, tetapi tetap bisa mengakses internet.
3. Buat aturan `address-list` untuk memblokir `example.com` bagi klien LAN, lalu buktikan lewat `curl`/`ping` di klien dan periksa kenaikan counter *Packets* di `/ip firewall filter print stats`.
