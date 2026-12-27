# 2.1 Routing Dinamis dengan OSPF

> **Target Belajar**: Memahami kapan harus beralih dari Static Routing ke **Dynamic Routing (OSPF)**, konsep *Backbone Area 0*, dan mengonfigurasi OSPF antar Router MikroTik.

## Mengapa Butuh Routing Dinamis (OSPF)?

Jika jaringan hanya punya 2 router, *Static Routing* masih mudah. Namun jika sekolah atau ISP memiliki **5 hingga 20 router** dengan jalur cadangan, menambah rute manual satu per satu sangat rumit dan **tidak otomatis berpindah jalur** saat salah satu kabel antar-router putus.

**OSPF (*Open Shortest Path First*)** adalah protokol *Dynamic Routing* (*link-state*) standar industri yang memungkinkan router saling bertukar daftar subnet secara otomatis dan memilih jalur tercepat berdasarkan **Cost (bandwidth)**.

```mermaid
flowchart LR
    L1["LAN 1 (192.168.10.0/24)"] --- R1["R1 (Router-ID: 1.1.1.1)"]
    R1 ---|"10.0.12.0/30 (OSPF Area 0)"| R2["R2 (Router-ID: 2.2.2.2)"]
    R2 ---|"10.0.23.0/30 (OSPF Area 0)"| R3["R3 (Router-ID: 3.3.3.3)"]
    R3 --- L3["LAN 3 (192.168.30.0/24)"]
```

## Konfigurasi Dasar OSPF di MikroTik (RouterOS v7)

**Pada Router R1**:
```routeros
# 1. Buat OSPF Instance dengan Router-ID unik
/routing ospf instance add name=ospf-v2 version=2 router-id=1.1.1.1

# 2. Buat Area Backbone (Area ID 0.0.0.0)
/routing ospf area add name=backbone area-id=0.0.0.0 instance=ospf-v2

# 3. Daftarkan subnet yang ikut diiklankan ke OSPF
/routing ospf interface-template add area=backbone networks=10.0.12.0/30,192.168.10.0/24
```

**Pada Router R2** *(lakukan pola yang sama dengan `router-id=2.2.2.2`)*:
```routeros
/routing ospf instance add name=ospf-v2 version=2 router-id=2.2.2.2
/routing ospf area add name=backbone area-id=0.0.0.0 instance=ospf-v2
/routing ospf interface-template add area=backbone networks=10.0.12.0/30,10.0.23.0/30
```

### Verifikasi Tetangga (*Neighbor*) & Tabel Routing OSPF
```routeros
# Pastikan status neighbor sudah 'Full'
/routing ospf neighbor print

# Cek rute dinamis berlabel 'DAo' (Dynamic Active OSPF)
/ip route print where ospf
```

---

## Latihan & Evaluasi 2.1

1. Apa kelebihan utama **OSPF** dibandingkan **Static Routing** ketika jaringan memiliki jalur cadangan (*redundant link*)?
2. Apa arti status **`Full`** pada output `/routing ospf neighbor print` dan label **`DAo`** pada `/ip route print`?
3. **(Praktikum GNS3/CHR)** Hubungkan 3 router MikroTik (`R1 — R2 — R3`) menggunakan OSPF Area 0, lalu uji `ping` dari PC di belakang `R1` ke PC di belakang `R3` tanpa menulis satu pun *static route* manual!
