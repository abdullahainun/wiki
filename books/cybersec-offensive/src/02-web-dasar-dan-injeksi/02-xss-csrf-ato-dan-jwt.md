# 2.2 XSS, CSRF, Account Takeover, & JSON Web Token (JWT)

> **Target Belajar**: Memahami serangan sisi klien (**XSS** & **CSRF**), alur **Account Takeover (ATO)**, serta kelemahan implementasi **JSON Web Token (JWT)** yang sering muncul di CTF.

## 1. Cross-Site Scripting (XSS)

XSS terjadi ketika aplikasi menampilkan input pengguna ke halaman HTML/JavaScript tanpa *encoding/escaping* yang tepat, sehingga skrip penyerang dieksekusi di browser korban.
- **Reflected XSS:** Payload berasal dari parameter URL/form dan langsung dipantulkan ke respons.
- **Stored XSS:** Payload tersimpan di database (misal kolom komentar/profil) dan otomatis tereksekusi setiap kali korban (seperti admin bot) membuka halaman tersebut.
- **DOM-Based XSS:** Skrip JavaScript di sisi klien membaca sumber tak tepercaya (`location.hash`, `location.search`) dan memasukkannya ke *sink* berbahaya (`innerHTML`, `eval()`, `document.write()`).

**Dampak umum di CTF:** Mencuri cookie sesi (`document.cookie`, jika tidak punya flag `HttpOnly`) atau memicu aksi sebagai admin via `fetch()`.
**Mitigasi:** Lakukan *context-aware output encoding*, aktifkan cookie `HttpOnly`, dan terapkan **Content Security Policy (CSP)**.

## 2. Cross-Site Request Forgery (CSRF)

CSRF memaksa browser korban yang **sedang login** untuk mengirim request yang mengubah status (seperti ganti email, ganti password, transfer saldo) ke situs target tanpa sepengetahuan korban, karena browser otomatis menyertakan cookie sesi.
- **Mitigasi:** Gunakan **Anti-CSRF Token** acak yang diverifikasi server + atur atribut cookie `SameSite=Lax` atau `SameSite=Strict`.

## 3. Account Takeover (ATO)

ATO adalah kategori dampak (mengambil alih akun korban/admin) yang sering dihasilkan dari kombinasi celah pada alur autentikasi:
- **Password Reset Flaw:** Token reset mudah ditebak (PRNG lemah), bocor via header `Referer`, atau *Host Header Poisoning* (mengubah header `Host:` agar link reset dikirim ke server penyerang).
- **OAuth / Email Verification Bypass:** Tidak memvalidasi `state`, *redirect_uri* lemah, atau mengubah parameter email setelah verifikasi.
- **Credential Stuffing / Missing Rate Limit:** Tidak ada batasan percobaan OTP 4–6 digit.

## 4. JSON Web Token (JWT) Attacks

JWT terdiri dari 3 bagian yang di-encode Base64URL dipisahkan titik: `Header.Payload.Signature`.

```mermaid
flowchart LR
    H["Header\n{alg: HS256, typ: JWT}"] --- P["Payload\n{user: guest, role: user}"] --- S["Signature\nHMAC/RSA(Header.Payload, Secret)"]
```

**Kelemahan JWT paling sering di CTF:**
1. **`alg: "none"` Attack:** Mengubah header menjadi `{"alg":"none"}`, memodifikasi payload (`role: "admin"`), dan mengosongkan signature (`Header.Payload.`). Berhasil jika server tidak memvalidasi algoritma yang diizinkan.
2. **Weak Secret Brute-Force (HS256):** Jika secret HMAC lemah (misal `"secret123"`), dapat dipecahkan offline dengan `hashcat -m 16500` atau `jwt_tool`.
3. **Algorithm Confusion (`RS256` → `HS256`):** Server awalnya memverifikasi token menggunakan *Public Key RSA* (`RS256`). Penyerang mengubah header menjadi `HS256` dan menandatangani token menggunakan **Public Key** tersebut sebagai kunci HMAC!
4. **Header Injection (`kid`):** Parameter `kid` (*Key ID*) di header JWT sering disalahgunakan untuk *Path Traversal* (`"kid": "../../dev/null"` agar kunci bernilai kosong) atau *SQL Injection*.

---

## Latihan & Evaluasi 2.2

1. Apa perbedaan mendasar antara serangan **XSS** dan **CSRF**?
2. Mengapa serangan **Algorithm Confusion (`RS256` → `HS256`)** bisa berhasil jika server tidak mengunci algoritma verifikasi JWT?
3. **(Praktikum)** Kerjakan minimal 2 lab *JWT Authentication* di **PortSwigger Web Security Academy** (`alg: none` dan *weak signing key*).
