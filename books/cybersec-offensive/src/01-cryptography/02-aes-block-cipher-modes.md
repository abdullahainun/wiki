# 1.2 Serangan pada AES Modes (ECB, CBC, CTR, GCM, OFB/CFB)

> **Target Belajar**: Memahami perbedaan mode operasi *block cipher* **AES** (ukuran blok 16 byte) serta pola serangan klasik pada **ECB, CBC, CTR, OFB, CFB, dan GCM**.

AES sendiri adalah algoritma yang sangat kuat. Namun karena AES hanya mengenkripsi **16 byte** per blok, cara menggabungkan blok (*Mode of Operation*) menentukan aman atau tidaknya sistem.

```mermaid
flowchart TD
    AES["AES (Blok 16 Byte)"]
    AES --> ECB["ECB\nBlok identik -> Cipher identik\n(Cut & Paste, Byte-at-a-time)"]
    AES --> CBC["CBC\nChaining pakai IV\n(Bit-Flipping, Padding Oracle)"]
    AES --> STREAM["CTR / OFB / CFB\nBerperilaku seperti Stream Cipher\n(Nonce Reuse -> Keystream Leak)"]
    AES --> GCM["GCM (Authenticated)\nCTR + GHASH Tag\n(Nonce Reuse -> Forbidden Attack)"]
```

## 1. Mode ECB (*Electronic Codebook*)
- **Kelemahan:** Setiap blok 16 byte dienkripsi terpisah tanpa IV. Plaintext yang sama selalu menghasilkan ciphertext yang persis sama.
- **Serangan 1 — ECB Cut-and-Paste:** Penyerang memotong blok ciphertext (misal blok berisi `admin\x0b...`) dari satu pesan lalu menempelkannya ke posisi peran (*role*) di pesan lain.
- **Serangan 2 — Byte-at-a-Time Oracle:** Jika server mengenkripsi `AES_ECB(user_input + secret_flag)`, penyerang mengirim input 15 byte (`"A"*15`) sehingga byte pertama `secret_flag` masuk di posisi ke-16, lalu menebak 256 kemungkinan byte terakhir hingga blok ciphertext cocok!

## 2. Mode CBC (*Cipher Block Chaining*)
Pada dekripsi CBC: `P[i] = Dec(C[i]) ^ C[i-1]` (dengan `C[0] = IV`).

- **CBC Bit-Flipping Attack:** Mengubah 1 bit pada `C[i-1]` (atau `IV`) akan membalik bit yang persis sama pada plaintext blok berikutnya `P[i]`!
  ```python
  # Contoh: mengubah byte ke-0 plaintext blok 1 dari '0' menjadi '1' lewat IV
  new_iv = bytearray(iv)
  new_iv[0] = iv[0] ^ ord('0') ^ ord('1')
  ```
- **CBC Padding Oracle Attack:** Jika server memberikan respons berbeda antara *"padding PKCS#7 tidak valid"* vs *"padding valid tapi data salah"*, penyerang dapat mendekripsi seluruh ciphertext **tanpa mengetahui kunci AES** hanya dengan memodifikasi `C[i-1]` byte demi byte (maksimal 256 percobaan per byte).

## 3. Mode Stream: CTR, OFB, & CFB
Ketiga mode ini menghasilkan *keystream* yang di-XOR dengan plaintext (`C = P ^ Keystream`).
- **Serangan Utama — Nonce / IV Reuse:** Jika kunci dan `nonce/IV` yang sama dipakai dua kali:
  `C1 ^ C2 = P1 ^ P2`.
  Jika salah satu plaintext diketahui (*known plaintext*), seluruh keystream bocor dan pesan lain langsung terbaca.
- **Bit-Flipping tanpa Integritas:** Karena CTR/OFB tidak memiliki verifikasi integritas (*MAC*), mengubah 1 byte ciphertext langsung mengubah 1 byte plaintext di posisi yang sama (`C_new = C ^ P_old ^ P_new`).

## 4. Mode GCM (*Galois/Counter Mode*)
GCM menggabungkan enkripsi CTR dengan autentikasi **GHASH** (menghasilkan *Authentication Tag*).
- **Serangan Utama — Forbidden Attack (Nonce Reuse pada GCM):** Jika `nonce` yang sama dipakai dua kali dengan kunci yang sama di AES-GCM, penyerang tidak hanya mendapatkan `P1 ^ P2`, tetapi juga dapat menyelesaikan persamaan polinomial di Galois Field `GF(2^128)` untuk memulihkan kunci autentikasi `H` dan **memalsukan tag autentikasi** untuk pesan sewenang-wenang!

---

## Latihan & Evaluasi 1.2

1. Mengapa mode **ECB** tidak pernah direkomendasikan untuk mengenkripsi data terstruktur atau gambar?
2. Kondisi apa yang harus ada pada respons server agar **CBC Padding Oracle Attack** bisa berhasil dijalankan?
3. **(Praktikum)** Selesaikan tantangan *ECB Oracle* dan *Flipping Cookie* (CBC Bit-Flipping) di platform **CryptoHack** kategori *Symmetric Ciphers*.
