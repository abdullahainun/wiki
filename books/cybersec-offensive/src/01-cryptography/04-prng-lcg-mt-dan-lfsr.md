# 1.4 Attack on PRNG (LCG, Mersenne Twister, & LFSR)

> **Target Belajar**: Memahami mengapa pembangkit bilangan acak standar (*non-cryptographic PRNG*) seperti **LCG**, **Mersenne Twister (`random` Python)**, dan **LFSR** tidak aman untuk kriptografi serta cara memulihkan *state* internalnya.

## 1. Linear Congruential Generator (LCG)

LCG membangkitkan angka berikutnya menggunakan rumus linear sederhana:
```text
X_{n+1} = (a * X_n + c) mod m
```
- Jika parameter `(a, c, m)` diketahui, cukup **1 output `X_n`** untuk memprediksi seluruh angka masa depan (dan masa lalu jika `gcd(a, m) = 1`).
- Jika `(a, c, m)` **tidak diketahui**, cukup **4–6 output berurutan** (`X0, X1, X2, X3, ...`):
  1. Hitung selisih `t_i = X_{i+1} - X_i`.
  2. Nilai `U_i = t_{i+2} * t_i - t_{i+1}^2` adalah kelipatan dari `m`. Ambil **`m = gcd(U_0, U_1, U_2, ...)`**.
  3. Cari pengali **`a = (t_1 * pow(t_0, -1, m)) % m`**.
  4. Cari konstanta **`c = (X_1 - a * X_0) % m`**.

## 2. Mersenne Twister (MT19937 — `random` di Python)

Modul bawaan `random` di Python menggunakan **MT19937** yang memiliki state internal terdiri dari **624 integer 32-bit**.
- **Kelemahan:** Proses *tempering* (transformasi dari state internal ke output 32-bit) bersifat **100% dapat dibalik (*invertible*)**!
- **Dampak:** Begitu penyerang mengamati **624 output 32-bit berurutan** (misalnya dari `random.getrandbits(32)`), penyerang dapat membalik proses *tempering*, mengkloning seluruh *state* MT19937, dan **memprediksi 100% angka acak berikutnya** (bahkan mundur ke belakang)!
- **Perkakas Praktis:** Di Python CTF, library `randcrack` atau solver `z3` sering dipakai untuk mengkloning state MT19937 dalam hitungan detik.

> **Mitigasi di Python:** Jangan pernah memakai modul `random` untuk token reset password, session ID, atau kunci enkripsi! Selalu gunakan modul **`secrets`** atau `os.urandom()`.

## 3. Linear Feedback Shift Register (LFSR)

LFSR bekerja pada tingkat bit: setiap langkah, satu bit output keluar dan bit baru dimasukkan di ujung lain berdasarkan hasil **XOR** dari beberapa posisi bit (*tap / feedback polynomial*).
- **Kelemahan:** Karena seluruh operasinya **linear di atas `GF(2)`**:
  - Jika panjang register adalah `L` bit dan output diketahui sebanyak **`2L` bit berurutan**, seluruh *feedback polynomial* (posisi tap) dan *initial state* dapat dipulihkan secara deterministik menggunakan **Algoritma Berlekamp–Massey** atau sistem persamaan linear (eliminasi Gauss di `GF(2)` / Z3).

---

## Latihan & Evaluasi 1.4

1. Berapa banyak output 32-bit berurutan yang dibutuhkan untuk mengkloning *state* internal **MT19937 (`random` Python)**?
2. Modul Python apa yang wajib dipakai pengganti `random` saat membuat token autentikasi atau kunci enkripsi?
3. **(Praktikum)** Buat skrip Python kecil yang membangkitkan 6 angka dari sebuah LCG (`a=1103515245, c=12345, m=2**31`), lalu tulis fungsi solver yang menemukan kembali `m`, `a`, dan `c` hanya dari deretan angka tersebut!
