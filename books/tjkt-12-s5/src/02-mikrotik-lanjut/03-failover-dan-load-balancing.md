# 2.3 Failover Dual-ISP & Load Balancing

> **Target Belajar**: Memahami konsep **Redundansi / Dual-ISP**, mampu mengonfigurasi **Auto-Failover** menggunakan `distance` dan `check-gateway=ping`, serta memahami prinsip dasar **Load Balancing PCC**.

## Mengapa Sekolah/Kantor Memakai 2 ISP?

Saat ujian berbasis komputer (ANBK / PAS) berlangsung, jika internet sekolah hanya bergantung pada 1 ISP lalu kabelnya putus, seluruh ujian langsung terhenti. Dengan **2 jalur ISP (Dual-WAN)**:
- **Failover (Active-Backup)**: ISP-1 menjadi jalur utama; jika ISP-1 putus, router otomatis memindahkan seluruh trafik ke ISP-2 dalam hitungan detik!
- **Load Balancing (Active-Active)**: Kedua ISP dipakai bersamaan (misal dengan metode **PCC — *Per Connection Classifier***) agar kapasitas total lebih besar dan beban terbagi rata.

```mermaid
flowchart TB
    ISP1(("ISP-1 Utama (Distance: 1)")) ---|"ether1"| R["MikroTik Router"]
    ISP2(("ISP-2 Cadangan (Distance: 2)")) ---|"ether2"| R
    R ---|"ether3 (LAN)"| LAB["Jaringan Sekolah"]
```

## Konfigurasi Dasar Auto-Failover di MikroTik

Pastikan kedua jalur WAN memiliki aturan **NAT Masquerade** masing-masing:
```routeros
/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade comment="NAT ISP-1"
/ip firewall nat add chain=srcnat out-interface=ether2 action=masquerade comment="NAT ISP-2"
```

Atur dua *Default Route* (`0.0.0.0/0`) dengan **`distance`** berbeda dan aktifkan **`check-gateway=ping`**:
```routeros
# Jalur Utama (ISP-1): Distance = 1 (lebih kecil = lebih diprioritaskan)
/ip route add dst-address=0.0.0.0/0 gateway=10.1.1.1 distance=1 check-gateway=ping comment="WAN Utama ISP-1"

# Jalur Cadangan (ISP-2): Distance = 2 (otomatis aktif jika ISP-1 unreachable)
/ip route add dst-address=0.0.0.0/0 gateway=10.2.2.1 distance=2 check-gateway=ping comment="WAN Cadangan ISP-2"
```

> **Uji Failover di Lab**: Jalankan `ping 8.8.8.8 -t` dari klien, lalu cabut kabel `ether1` (ISP-1). Amati bahwa ping hanya sempat RTO 1–2 kali lalu otomatis normal kembali lewat `ether2`!

---

## Latihan & Evaluasi 2.3

1. Pada konfigurasi *Failover* MikroTik, rute dengan nilai **`distance=1`** atau **`distance=2`** yang dipilih sebagai jalur utama?
2. Apa fungsi parameter **`check-gateway=ping`** pada konfigurasi `/ip route`?
3. Jelaskan perbedaan konsep antara **Failover** dan **Load Balancing** pada jaringan Dual-ISP!
