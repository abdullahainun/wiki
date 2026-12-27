# 1.2 Gerbang Logika & Alur Data Digital

> **Target Belajar**: Memahami cara kerja gerbang logika dasar (**`AND`, `OR`, `NOT`, `XOR`**), menyusun tabel kebenarannya, serta memahami bagaimana router menggunakan operasi **`AND`** untuk menghitung Network ID.

## Mengenal 4 Gerbang Logika Dasar

Di dalam prosesor (CPU) terdapat miliaran saklar mikro (*transistor*) yang membentuk **Gerbang Logika (*Logic Gates*)** dengan input `0` (False/OFF) dan `1` (True/ON):

| Input A | Input B | **`AND`** *(Keduanya harus 1)* | **`OR`** *(Salah satu 1)* | **`XOR`** *(Harus berbeda)* | **`NOT A`** *(Kebalikan A)* |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | **`0`** | **`0`** | **`0`** | `1` |
| `0` | `1` | **`0`** | **`1`** | **`1`** | `1` |
| `1` | `0` | **`0`** | **`1`** | **`1`** | `0` |
| `1` | `1` | **`1`** | **`1`** | **`0`** | `0` |

## Penerapan Nyata Operasi `AND` di Jaringan Komputer

Saat sebuah komputer atau router ingin mengetahui **Network ID** dari sebuah alamat IP, ia melakukan operasi **`AND`** bit demi bit antara **IP Address** dan **Subnet Mask**!

```text
IP Address   : 192.168.10.25   → 11000000.10101000.00001010.00011001
Subnet Mask  : 255.255.255.0   → 11111111.11111111.11111111.00000000
---------------------------------------------------------------------- (AND)
Network ID   : 192.168.10.0    → 11000000.10101000.00001010.00000000
```

Karena semua bit `0` di Subnet Mask jika di-`AND`-kan dengan angka apa pun selalu menghasilkan `0`, otomatis porsi Host langsung menjadi `.0`!

---

## Latihan & Evaluasi 1.2

1. Tentukan hasil dari:
   - `1 AND 0`
   - `1 OR 0`
   - `1 XOR 1`
   - `NOT (0 OR 1)`
2. Lakukan operasi **`AND`** bit demi bit antara biner `10101100` dan `11110000`, lalu ubah hasilnya ke bilangan desimal!
