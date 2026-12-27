# 2.2 IP Public vs Private & CIDR

> **Target Belajar**: Membedakan alamat IP Private (RFC 1918), IP Public, dan alamat khusus lainnya, serta memahami notasi **CIDR (`/prefix`)** dan hubungannya dengan Subnet Mask.

## IP Private vs IP Public

Karena jumlah total alamat IPv4 (~4,3 miliar) tidak cukup untuk seluruh perangkat di dunia, alamat IPv4 dibagi menjadi:
- **IP Public**: Unik secara global di seluruh internet, disewa/diberikan oleh ISP.
- **IP Private (RFC 1918)**: Bebas digunakan di jaringan lokal (LAN rumah, sekolah, kantor), **tidak bisa langsung di-routing di internet** tanpa bantuan **NAT** di Router.

### 3 Rentang Alamat IP Private (Wajib Hafal!)

| Rentang IP Private | Notasi CIDR | Jumlah IP | Penggunaan Umum |
| :--- | :--- | :--- | :--- |
| `10.0.0.0` – `10.255.255.255` | `10.0.0.0/8` | ~16,7 juta | Jaringan perusahaan besar, kampus, ISP |
| `172.16.0.0` – `172.31.255.255` | `172.16.0.0/12` | ~1 juta | Jaringan menengah, Docker internal network |
| `192.168.0.0` – `192.168.255.255` | `192.168.0.0/16` | 65.536 | Jaringan rumah, lab sekolah, UMKM |

### Alamat IPv4 Khusus Lainnya
- **`127.0.0.0/8` (terutama `127.0.0.1`)**: **Loopback / `localhost`** — menunjuk ke perangkat itu sendiri untuk pengujian internal.
- **`169.254.0.0/16`**: **APIPA** — muncul otomatis di Windows jika PC diatur DHCP tetapi gagal menemukan DHCP Server!
- **`0.0.0.0/0`**: **Default Route** — mewakili "semua jaringan tujuan lainnya" (biasanya mengarah ke internet).

## Memahami Notasi CIDR (`/prefix`)

**CIDR (*Classless Inter-Domain Routing*)** menuliskan panjang bit **Network** dengan tanda garis miring diikuti angka (misalnya `/24`, `/26`, `/30`).

Contoh:
- `/24` artinya **24 bit pertama bernilai `1`** (Network) dan **8 bit sisanya bernilai `0`** (Host):
  ```text
  11111111.11111111.11111111.00000000  =  255.255.255.0
  ```
- `/26` artinya **26 bit pertama bernilai `1`** dan **6 bit sisanya bernilai `0`**:
  ```text
  11111111.11111111.11111111.11000000  =  255.255.255.192
  ```

---

## Latihan & Evaluasi 2.2

1. Kelompokkan alamat IP berikut ke dalam **Private**, **Public**, **Loopback**, atau **APIPA**:
   - `192.168.56.10`
   - `8.8.8.8`
   - `127.0.0.1`
   - `172.20.1.5`
   - `169.254.12.88`
   - `10.10.10.1`
2. Jika sebuah komputer di lab tiba-tiba mendapatkan IP `169.254.x.x`, masalah apa yang kemungkinan besar sedang terjadi di jaringan?
