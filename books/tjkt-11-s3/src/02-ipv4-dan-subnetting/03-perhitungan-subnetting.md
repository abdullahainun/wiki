# 2.3 Perhitungan Subnetting IPv4

> **Target Belajar**: Menguasai teknik hitung cepat **Subnetting IPv4** untuk menentukan Subnet Mask, Blok Subnet, Network ID, Broadcast ID, dan Range IP Host yang dapat dipakai (*usable*).

## Mengapa Kita Melakukan Subnetting?

Jika sebuah ruangan hanya memiliki **25 komputer**, menggunakan subnet `/24` (254 host) menyisakan lebih dari 220 IP yang terbuang percuma. Dengan **Subnetting**, satu blok jaringan besar dipecah menjadi beberapa subnet kecil yang sesuai kebutuhan—lebih hemat IP, lebih rapi, dan membatasi *broadcast domain*.

## Tabel Cheatsheet Subnetting `/24` – `/30` (Wajib Kuasai!)

| Prefix | Subnet Mask | Total IP (Blok) | Host Usable ($2^h - 2$) | Cocok Untuk |
| :---: | :--- | :---: | :---: | :--- |
| **`/24`** | `255.255.255.0` | `256` | **254** | 1 gedung / jaringan besar |
| **`/25`** | `255.255.255.128` | `128` | **126** | 1–2 lab besar |
| **`/26`** | `255.255.255.192` | `64` | **62** | 1 lab komputer (~40–60 PC) |
| **`/27`** | `255.255.255.224` | `32` | **30** | Ruang Guru / Ruang TU |
| **`/28`** | `255.255.255.240` | `16` | **14** | Ruang Server / CCTV |
| **`/29`** | `255.255.255.248` | `8` | **6** | Link kecil / DMZ |
| **`/30`** | `255.255.255.252` | `4` | **2** | **Point-to-Point (Router ↔ Router)** |

> **Kenapa dikurangi 2 (`- 2`)?** Karena di setiap subnet, **IP paling pertama** wajib dipakai sebagai **Network ID** dan **IP paling terakhir** wajib dipakai sebagai **Broadcast ID**—keduanya tidak boleh dipasang ke PC/server.

## Rumus Cepat Menghitung Subnetting

1. **Jumlah bit host ($h$)**: $h = 32 - \text{prefix}$
2. **Ukuran Blok (Total IP)**: $\text{Blok} = 2^h$
3. **Host Usable**: $\text{Blok} - 2$
4. **Oktet Terakhir Subnet Mask**: $256 - \text{Blok}$

### Contoh Soal Lengkap
**Soal**: Tentukan Subnet Mask, Network ID, Broadcast ID, dan Range IP Usable dari alamat **`192.168.10.75/26`**!

**Penyelesaian**:
1. Prefix `/26` → bit host $h = 32 - 26 = 6$.
2. Ukuran Blok = $2^6 = \mathbf{64}$ → Host Usable = $64 - 2 = \mathbf{62}$.
3. Subnet Mask = `255.255.255.`$(256 - 64)$ = **`255.255.255.192`**.
4. Daftar kelipatan Blok 64: `0`, **`64`**, `128`, `192`.
5. Angka `75` jatuh di blok antara `64` dan `127`:
   - **Network ID**: `192.168.10.64`
   - **IP Usable Pertama**: `192.168.10.65`
   - **IP Usable Terakhir**: `192.168.10.126`
   - **Broadcast ID**: `192.168.10.127`

---

## Latihan & Evaluasi 2.3

Hitung **Subnet Mask, Network ID, Range IP Usable, dan Broadcast ID** untuk masing-masing soal berikut:
1. `192.168.20.15/27`
2. `192.168.50.140/25`
3. `10.10.10.5/30`
4. Sebuah lab memiliki 45 komputer dan 1 router gateway (total 46 host). Prefix CIDR paling efisien apakah yang harus dipilih?
