# 1.3 Serangan pada RSA, ECC (Smart's Attack), & Signatures (DSA/ECDSA)

> **Target Belajar**: Menguasai serangan matematis klasik pada **RSA**, kurva eliptik anomali (**ECC Smart's Attack**), serta kelemahan tanda tangan digital (**DSA/ECDSA Nonce Reuse** & **RSA Signature Forgery**).

## 1. Serangan pada RSA

Pada RSA standar: `N = p * q`, `phi(N) = (p-1)(q-1)`, `e * d ≡ 1 (mod phi(N))`, enkripsi `c = m^e mod N`, dekripsi `m = c^d mod N`.

| Jenis Serangan | Ciri / Kondisi Rentan | Cara Memecahkan |
| :--- | :--- | :--- |
| **Small `e` (No Padding)** | `e = 3` dan `m^3 < N` | Langsung ambil akar pangkat-3 integer dari `c` (`iroot(c, 3)`) |
| **Hastad's Broadcast Attack** | Pesan `m` yang sama dienkripsi ke `e` penerima berbeda (`N1, N2, ..., Ne`) dengan `e` kecil (misal `e=3`) | Gabungkan `(c_i, N_i)` dengan **Chinese Remainder Theorem (CRT)** untuk dapat `m^e`, lalu ambil akar pangkat-`e` |
| **Common Modulus Attack** | Pesan `m` sama dienkripsi dengan `N` sama, tetapi `e1` dan `e2` berbeda (`gcd(e1, e2) = 1`) | Cari `s1, s2` via Extended GCD (`e1*s1 + e2*s2 = 1`), lalu hitung `m = (c1^s1 * c2^s2) mod N` |
| **Twin Prime / Close Primes** | `p` dan `q` terlalu berdekatan (`|p - q|` kecil, misal `q = p + 2`) | **Fermat Factorization**: mulai `a = isqrt(N) + 1`, cari hingga `a^2 - N = b^2`, maka `p = a - b`, `q = a + b` |
| **Multi-Prime RSA** | `N = p1 * p2 * ... * pk` dengan faktor prima kecil | Faktorisasi `N` (Pollard's `p-1`, ECM, atau FactorDB), lalu `phi(N) = Π(p_i - 1)` |
| **Common Factor (`gcd`)** | Dua modulus `N1` dan `N2` berbagi 1 prima yang sama | Hitung `p = math.gcd(N1, N2)`, langsung dapat `q1 = N1 // p` |

### Template Cepat Fermat Factorization (Twin / Close Primes)
```python
import math

def fermat_factor(n):
    a = math.isqrt(n) + 1
    b2 = a * a - n
    while math.isqrt(b2) ** 2 != b2:
        a += 1
        b2 = a * a - n
    b = math.isqrt(b2)
    return a - b, a + b
```

## 2. Serangan pada ECC — Smart's Attack (Anomalous Curve)

Pada *Elliptic Curve Cryptography* (ECC) di atas finite field `F_p`, masalah *Discrete Logarithm* (`Q = d * G`, cari `d`) umumnya sangat sulit. Namun jika jumlah titik pada kurva persis sama dengan modulus prima field-nya:
```text
#E(F_p) == p   (disebut Anomalous Curve)
```
maka kurva tersebut dapat dipetakan (*p-adic lifting* ke `Q_p`) menjadi grup aditif biasa sehingga kunci privat `d` dapat ditemukan dalam **waktu linear (hitungan milidetik)** menggunakan **Smart's Attack** (umumnya dieksekusi dengan SageMath).

## 3. Serangan pada Digital Signatures (ECDSA / DSA & RSA Signature)

### A. ECDSA / DSA: Nonce Reuse (`k` yang Sama)
Pada ECDSA, tanda tangan `(r, s)` dihitung dari nonce acak rahasia `k`:
`s = k^-1 * (z + r * d) mod n` (dengan `z` = hash pesan, `d` = private key).

Jika penanda tangan memakai **nonce `k` yang sama** untuk dua pesan berbeda `z1` dan `z2` (ciri khasnya: **nilai `r` pada kedua signature sama persis!**), maka kunci privat `d` langsung bocor secara matematis:
```python
# Jika r1 == r2 == r:
k = ((z1 - z2) * pow(s1 - s2, -1, n)) % n
d = ((s1 * k - z1) * pow(r, -1, n)) % n
```

### B. RSA Signature Forgery (Tanpa Padding / Bleichenbacher `e=3`)
- **Multiplicative Property (Textbook RSA):** Karena `Sign(m1) * Sign(m2) ≡ Sign(m1 * m2) (mod N)`, jika server menolak menandatangani pesan `M` tetapi mau menandatangani faktornya (`m1` dan `m2` dengan `m1 * m2 = M`), penyerang cukup mengalikan kedua tanda tangan tersebut!
- **Bleichenbacher's `e=3` Forgery:** Jika verifikasi padding PKCS#1 v1.5 kurang ketat (tidak memeriksa seluruh byte `0xFF` hingga akhir), penyerang bisa membuat kubik sempurna (*cube root*) yang diawali header valid dan diikuti *garbage bytes*.

---

## Latihan & Evaluasi 1.3

1. Bagaimana ciri paling cepat untuk mendeteksi bahwa dua tanda tangan **ECDSA** menggunakan nonce `k` yang sama?
2. Kapan teknik **Fermat Factorization** berhasil memecahkan modulus RSA `N = p * q` dengan sangat cepat?
3. **(Praktikum)** Implementasikan fungsi Python untuk **Common Modulus Attack** menggunakan `pow(a, -1, n)` dan uji pada pasangan `(N, e1=17, e2=65537)`.
