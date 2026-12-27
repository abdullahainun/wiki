# 1.1 Desimal, Biner, Oktal, & Heksadesimal

> **Target Belajar**: Memahami 4 sistem bilangan dalam dunia komputer, mengonversi antar-basis bilangan dengan mudah, dan melihat penerapannya di bidang jaringan komputer.

## 4 Sistem Bilangan di Dunia Komputer

| Sistem Bilangan | Basis | Digit yang Dipakai | Contoh Penggunaan di TJKT |
| :--- | :---: | :--- | :--- |
| **Desimal** | `10` | `0–9` | Manusia membaca IPv4 (`192.168.1.1`), nomor port (`80`) |
| **Biner** | `2` | `0, 1` | Cara komputer & router memproses data dan Subnetting |
| **Oktal** | `8` | `0–7` | Kode hak akses file Linux (`chmod 755`, `chmod 644`) |
| **Heksadesimal** | `16` | `0–9` dan **`A–F`** (`A=10` ... `F=15`) | **MAC Address** (`AA:BB:CC:12:34:FF`), **IPv6**, & kode warna CSS |

## Teknik Konversi Cepat

### 1. Desimal → Biner (Dibagi 2 Berulang)
Contoh: Ubah **`25`** (Desimal) ke Biner:
- `25 ÷ 2 = 12` sisa **1**
- `12 ÷ 2 = 6` sisa **0**
- `6 ÷ 2 = 3` sisa **0**
- `3 ÷ 2 = 1` sisa **1**
- `1 ÷ 2 = 0` sisa **1**
- Baca sisa dari **bawah ke atas** → **`11001`** (atau 8-bit: `00011001`).

### 2. Biner ↔ Heksadesimal (Kelompokkan per 4 Bit!)
Setiap **1 digit Heksadesimal = tepat 4 bit Biner**:

| Heksa | Biner | Heksa | Biner | Heksa | Biner | Heksa | Biner |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | `0000` | `4` | `0100` | `8` | `1000` | **`C` (12)** | `1100` |
| `1` | `0001` | `5` | `0101` | `9` | `1001` | **`D` (13)** | `1101` |
| `2` | `0010` | `6` | `0110` | **`A` (10)** | `1010` | **`E` (14)** | `1110` |
| `3` | `0011` | `7` | `0111` | **`B` (11)** | `1011` | **`F` (15)** | `1111` |

Contoh: Ubah Biner `1100 1010` ke Heksadesimal:
- `1100` = **`C`**, `1010` = **`A`** → Hasil: **`CA`**!

---

## Latihan & Evaluasi 1.1

1. Ubah bilangan desimal berikut menjadi biner: `10`, `42`, dan `192`.
2. Ubah bilangan biner `10101111` menjadi **Heksadesimal**!
3. Mengapa **MAC Address** (`00:1A:2B:3C:4D:5E`) ditulis menggunakan bilangan **Heksadesimal** dan bukan 48 angka biner langsung?
