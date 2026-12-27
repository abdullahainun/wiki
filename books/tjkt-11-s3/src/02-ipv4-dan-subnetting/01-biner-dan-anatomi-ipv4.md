# 2.1 Bilangan Biner & Anatomi IPv4

> **Target Belajar**: Memahami struktur 32-bit alamat IPv4 (4 oktet), cara cepat mengubah biner 8-bit ke desimal dan sebaliknya, serta memahami porsi **Network ID** dan **Host ID**.

## Anatomi Alamat IPv4

**IPv4** adalah alamat logis sepanjang **32-bit** yang dibagi menjadi **4 bagian (oktet)**, masing-masing terdiri dari **8-bit** (bernilai `0` sampai `255`), dipisahkan oleh tanda titik (`.`):

```text
Desimal :    192      .     168      .      10      .      25
Biner   :  11000000   .   10101000   .   00001010   .   00011001
           └─Oktet 1─┘   └─Oktet 2─┘    └─Oktet 3─┘    └─Oktet 4─┘
```

## Cara Cepat Konversi Biner ↔ Desimal (Tabel 8-Bit)

Hafalkan bobot nilai pangkat 2 dari kiri ke kanan untuk 8 bit:

| Posisi Bit | $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Nilai Desimal** | **128** | **64** | **32** | **16** | **8** | **4** | **2** | **1** |

### Contoh 1: Biner → Desimal (`11000000`)
Jumlahkan bobot pada posisi yang bernilai `1`:
- `128 + 64 = 192`

### Contoh 2: Desimal → Biner (`168`)
Kurangi dari nilai terbesar yang muat:
- `168 - 128 = 40` (bit 128 = **1**)
- `40` tidak muat `64` (bit 64 = **0**)
- `40 - 32 = 8` (bit 32 = **1**)
- `8` tidak muat `16` (bit 16 = **0**)
- `8 - 8 = 0` (bit 8 = **1**), sisanya **0**
- Hasil: **`10101000`**

## Network ID vs Host ID

Setiap alamat IPv4 terdiri dari dua bagian yang dipisahkan oleh **Subnet Mask**:
- **Network ID**: Identitas "nama jalan / komplek" jaringan. Semua perangkat dalam satu LAN wajib punya Network ID yang sama.
- **Host ID**: Identitas "nomor rumah" perangkat. Harus **unik** di dalam satu jaringan.

```mermaid
flowchart LR
    subgraph IP["Contoh: 192.168.10.25 / 24 (Mask: 255.255.255.0)"]
        direction LR
        NET["Network ID: 192.168.10 (24 bit pertama)"]
        HOST["Host ID: .25 (8 bit terakhir)"]
    end
```

---

## Latihan & Evaluasi 2.1

1. Ubah bilangan desimal berikut menjadi biner 8-bit: `192`, `224`, `240`, dan `255`.
2. Ubah bilangan biner berikut menjadi desimal: `11111100` dan `00001010`.
3. Jika PC-A memiliki IP `192.168.10.5/24` dan PC-B memiliki IP `192.168.11.5/24`, apakah keduanya berada di **Network ID** yang sama? Jelaskan!
