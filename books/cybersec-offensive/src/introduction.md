# Cyber Security 02: Offensive Security & Red Team CTF

Selamat datang di modul **Offensive Security & Red Team (Jeopardy CTF)**!

Buku ini membahas pola kerentanan, teknik analisis, dan metode mitigasi untuk tiga bidang utama Red Team dalam kompetisi CTF maupun pengujian keamanan aplikasi (*penetration testing*): **Cryptography**, **Web Exploitation**, dan **Binary Exploitation (Pwn)**.

> **Etika & Batasan Praktikum**: Seluruh teknik dalam buku ini **hanya boleh dipraktikkan** pada lingkungan lab virtual milik sendiri, platform latihan resmi (PortSwigger, CryptoHack, pwn.college, PicoCTF), atau kompetisi resmi yang memberikan izin tertulis.

## Peta Modul

```mermaid
flowchart LR
    M1["Modul 1\nCryptography\n(XOR, AES, RSA, ECC, PRNG)"] --> M2["Modul 2\nWeb Exploitation Dasar\n(SQLi, XSS, JWT, IDOR, LFI)"]
    M2 --> M3["Modul 3\nWeb Lanjutan & API\n(SSTI, XXE, Smuggling, API Top 10)"]
    M3 --> M4["Modul 4\nBinary Exploitation\n(BOF, FmtStr, ROP, Bypass)"]
```

1. **Modul 1 — Cryptography Attacks**: Kriptanalisis klasik, XOR, *length extension attack*, kelemahan mode operasi AES, serangan matematis RSA/ECC/ECDSA, serta prediksi PRNG (LCG, Mersenne Twister, LFSR).
2. **Modul 2 — Web Exploitation (Injeksi & Autentikasi)**: SQLi, NoSQLi, Command Injection, XSS, CSRF, Account Takeover, JWT, IDOR, LFI/Path Traversal, File Upload, dan Type Juggling.
3. **Modul 3 — Web Exploitation (Lanjutan & OWASP API Top 10)**: SSTI, XXE, Insecure Deserialization, Prototype Pollution, Request Smuggling, HPP, Race Condition, Business Logic, GraphQL, WebSockets, Dependency Confusion, dan analisis CVE.
4. **Modul 4 — Binary Exploitation (Pwn)**: Layout memori x86_64, Buffer Overflow, Integer Overflow, Shellcode, Format String, Type Confusion, Uninitialized Memory, ROP chain (`ret2win`, `ret2libc`), serta teknik melewati proteksi PIE, Canary, NX, dan RELRO.

## Referensi Pendamping

- **OWASP Web Security Testing Guide (WSTG)** & **OWASP API Security Top 10**.
- **PortSwigger Web Security Academy** — lab interaktif Web Exploitation.
- **CryptoHack** & *A Graduate Course in Applied Cryptography* (Boneh & Shoup).
- **pwn.college** & *CTF Field Guide* (Trail of Bits).
