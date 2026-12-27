# 4.2 Konsep Routing & Static Routing

> **Target Belajar**: Memahami isi **Routing Table**, perbedaan **Directly Connected**, **Static Route**, dan **Dynamic Routing**, serta cara menentukan **Next-Hop** untuk menghubungkan dua jaringan melalui 2 router.

## Apa itu Routing?

**Routing** adalah proses memilih jalur terbaik untuk mengirimkan paket data dari satu jaringan (*network*) ke jaringan lain yang berbeda menggunakan **Router**. Setiap router memiliki **Routing Table** (peta jaringan) yang berisi daftar tujuan jaringan beserta jalan keluarnya.

### 3 Jenis Rute dalam Routing Table
1. **Directly Connected (`C`)**: Jaringan yang terpasang langsung di interface router itu sendiri (otomatis dikenali tanpa konfigurasi tambahan).
2. **Static Routing (`S`)**: Rute menuju jaringan jauh yang **ditambahkan secara manual** oleh administrator jaringan. Ringan, aman, dan cocok untuk jaringan kecil–menengah (seperti lab sekolah).
3. **Dynamic Routing (RIP, OSPF, BGP)**: Router saling bertukar peta jaringan secara otomatis—cocok untuk jaringan besar dengan puluhan router.

## Memahami Static Routing Antar 2 Router

Perhatikan topologi berikut: **Router R1** hanya mengenal jaringan `192.168.10.0/24` dan `10.0.0.0/30`. Agar PC-A bisa melakukan `ping` ke PC-B (`192.168.20.0/24`), kita harus menambahkan **Static Route** dua arah (di R1 dan di R2)!

```mermaid
flowchart LR
    PCA["PC-A (192.168.10.10/24)"] --- R1["Router R1 (LAN: .10.1 | WAN: 10.0.0.1/30)"]
    R1 ---|"Link /30 (10.0.0.0/30)"| R2["Router R2 (WAN: 10.0.0.2/30 | LAN: .20.1)"]
    R2 --- PCB["PC-B (192.168.20.10/24)"]
```

### Aturan Static Route yang Harus Ditambahkan:
- **Di Router R1**:
  - Destination Network: `192.168.20.0/24`
  - **Next-Hop (Gateway)**: `10.0.0.2` *(IP interface R2 yang menghadap R1)*
- **Di Router R2** *(wajib ada agar paket balasan bisa pulang ke PC-A!)*:
  - Destination Network: `192.168.10.0/24`
  - **Next-Hop (Gateway)**: `10.0.0.1` *(IP interface R1 yang menghadap R2)*

### Contoh Sintaks Static Route (Cisco IOS vs MikroTik)
```text
# Cisco Packet Tracer (IOS) — di R1:
R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.0.2

# MikroTik RouterOS — di R1:
/ip route add dst-address=192.168.20.0/24 gateway=10.0.0.2
```

> **Kesalahan Paling Umum**: Siswa hanya memasang *static route* di R1 (berangkat), tetapi lupa memasang rute balik di R2 (pulang). Akibatnya, `ping` tetap **Request Timed Out** karena paket balasan tidak tahu jalan pulang!

---

## Latihan & Evaluasi 4.2

1. Mengapa sebuah komunikasi *static routing* antar 2 router wajib dikonfigurasi di **kedua router** (bolak-balik)?
2. Pada topologi di atas, jika di belakang R2 ditambahkan jaringan baru `192.168.30.0/24`, tuliskan aturan *static route* yang harus ditambahkan pada **R1** (Destination Network dan Next-Hop-nya)!
