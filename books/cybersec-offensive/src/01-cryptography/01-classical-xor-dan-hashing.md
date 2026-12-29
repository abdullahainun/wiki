# 1.1 Classical Ciphers, XOR, & Length Extension Attack

> **Target Belajar**: Mengenali dan memecahkan sandi klasik (*Classical Ciphers*), memanfaatkan sifat aljabar **XOR**, serta memahami **Length Extension Attack** pada fungsi hash berbasis konstruksi Merkle–Damgård (MD5, SHA-1, SHA-256).

## 1. Peta Cepat Classical Ciphers

| Cipher | Ciri / Rumus | Teknik Pemecahan Cepat |
| :--- | :--- | :--- |
| **Caesar / ROT-N** | Pergeseran huruf `C = (P + k) mod 26` | Brute-force 26 kemungkinan (CyberChef / Python) |
| **Atbash** | Cermin alfabet (`A↔Z`, `B↔Y`, `C↔X`) | Langsung dibalik (`25 - index`) |
| **Affine** | `C = (a*P + b) mod 26` (`gcd(a,26)=1`) | Brute-force 12 nilai `a` × 26 nilai `b` (312 kombinasi) |
| **Substitution** | Pemetaan 1-ke-1 acak per huruf | Analisis frekuensi huruf (*frequency analysis*, `quipqiup.com`) |
| **Vigenere** | Pergeseran berulang mengikuti kata kunci | Kasiski / Index of Coincidence (IoC) untuk cari panjang kunci, lalu pecahkan per kolom |

## 2. Sifat Kritis Operasi XOR (`^`)

Operasi **XOR** adalah fondasi banyak cipher modern sekaligus celah paling sering di CTF:
- **Reversibel:** `A ^ B = C` maka `C ^ B = A` dan `C ^ A = B`.
- **Known-Plaintext Attack (KPA):** Jika kamu tahu sebagian plaintext (misalnya format flag `LKS{` atau header file PNG `\x89PNG`), kamu bisa langsung memperoleh kunci: `Key = Ciphertext ^ Known_Plaintext`.
- **Many-Time Pad (Key Reuse):** Jika dua pesan `P1` dan `P2` di-XOR dengan kunci `K` yang sama, maka `C1 ^ C2 = P1 ^ P2` (kunci `K` hilang sepenuhnya!).

```python
from pwn import xor

ct = bytes.fromhex("1f0810383a2b20253e")
known_prefix = b"LKS{"

# Dapatkan 4 byte pertama kunci
key_part = xor(ct[:4], known_prefix)
print("Key prefix:", key_part)

# Jika kunci berulang (repeating-key XOR), langsung dekripsi seluruh ciphertext
print("Plaintext:", xor(ct, key_part))
```

## 3. Hashing: Length Extension Attack

Fungsi hash klasik (**MD5, SHA-1, SHA-256, SHA-512**) menggunakan konstruksi **Merkle–Damgård**. Jika aplikasi membuat tanda tangan autentikasi dengan cara keliru:
```text
signature = SHA256(secret_key + message)
```
Penyerang yang mengetahui `message`, panjang `secret_key`, dan nilai `signature` **tanpa mengetahui isi `secret_key`** dapat menghitung nilai valid dari:
```text
SHA256(secret_key + message + padding + extra_data)
```
karena output hash sebelumnya merupakan *internal state* yang dapat langsung dilanjutkan ke blok berikutnya!

### Contoh Skenario & Mitigasi
- **Skenario CTF:** Cookie berisi `user=guest` dengan signature `SHA256(secret + "user=guest")`. Penyerang memperpanjang pesan menjadi `user=guest\x80...\x00&role=admin` dan menghasilkan signature yang 100% valid menggunakan tool seperti `hash_extender` atau library Python `hashpumpy`.
- **Cara Memperbaiki (Mitigasi):** Jangan pernah membuat MAC dengan `H(key || msg)`. Selalu gunakan **HMAC** (`HMAC-SHA256`) atau fungsi hash berbasis *sponge* seperti **SHA-3 / BLAKE2**.

---

## Latihan & Evaluasi 1.1

1. Mengapa memakai kunci yang sama untuk mengenkripsi dua pesan berbeda pada *stream cipher* berbasis XOR (`C1 = P1 ^ K`, `C2 = P2 ^ K`) sangat berbahaya?
2. Mengapa **HMAC-SHA256** kebal terhadap *Length Extension Attack* sementara `SHA256(secret + msg)` rentan?
3. **(Praktikum)** Kerjakan minimal 3 tantangan di **CryptoHack** kategori *General → XOR* untuk membiasakan manipulasi byte di Python.
