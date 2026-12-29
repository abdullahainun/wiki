# 3.3 OWASP API Top 10, GraphQL, WebSockets, Dependency Confusion, & CVE

> **Target Belajar**: Mengenal standar **OWASP API Security Top 10**, teknik pengujian **GraphQL** & **WebSockets**, konsep serangan rantai pasok **Dependency Confusion**, serta alur analisis **CVE** di lab.

## 1. Ringkasan OWASP API Security Top 10 (2023)

Aplikasi modern (SPA, Mobile App) berkomunikasi lewat REST/GraphQL API. Sepuluh risiko utamanya:

| Kode | Kategori | Inti Masalah & Contoh Ringkas |
| :--- | :--- | :--- |
| **API1** | **BOLA** (*Broken Object Level Auth*) | IDOR pada API (`GET /api/orders/999` milik user lain) |
| **API2** | **Broken Authentication** | Token lemah, tidak ada rate limit OTP/login, kelemahan JWT |
| **API3** | **BOPLA** (*Broken Object Property Level Auth*) | *Excessive Data Exposure* (API mengembalikan kolom `password_hash`) & *Mass Assignment* (user mengirim `"is_admin": true` di body JSON) |
| **API4** | **Unrestricted Resource Consumption** | Tidak ada batas pagination (`?limit=999999`), ukuran upload, atau rate limit |
| **API5** | **BFLA** (*Broken Function Level Auth*) | User biasa bisa memanggil endpoint admin (`DELETE /api/admin/users/5`) |
| **API6** | **Unrestricted Access to Sensitive Business Flows** | Bot memborong stok/kupon secara otomatis tanpa proteksi alur bisnis |
| **API7** | **SSRF** (*Server-Side Request Forgery*) | API mengambil URL dari user tanpa filter, sehingga bisa mengakses metadata cloud (`169.254.169.254`) atau layanan internal |
| **API8** | **Security Misconfiguration** | CORS terlalu longgar (`*` dengan credentials), stack trace bocor, metode HTTP berlebih |
| **API9** | **Improper Inventory Management** | Endpoint versi lama (`/api/v1/`) yang rentan lupa dimatikan meski `/api/v2/` sudah aman |
| **API10** | **Unsafe Consumption of APIs** | Memercayai data dari API pihak ketiga tanpa sanitasi ulang |

---

## 2. GraphQL Security

Berbeda dengan REST yang memiliki banyak endpoint, GraphQL biasanya memakai satu endpoint (`/graphql`).
- **Introspection Query:** Jika fitur *introspection* dibiarkan aktif di produksi, klien dapat meminta seluruh skema (`__schema`), tipe data, *queries*, dan *mutations* rahasia secara otomatis.
- **Authorization & Batching Flaws:** Pengembang sering hanya melindungi endpoint `/graphql` secara global tetapi lupa memeriksa otorisasi di tiap *resolver* spesifik; atau mengizinkan *query aliasing/batching* untuk melewati rate limit login.
- **Mitigasi:** Nonaktifkan *introspection* di produksi, terapkan *query depth/complexity limit*, dan wajibkan cek otorisasi di setiap *resolver*.

---

## 3. WebSockets Security

WebSockets (`ws://` / `wss://`) menyediakan komunikasi dua arah *full-duplex* (umum pada aplikasi chat, trading, atau notifikasi real-time).
- **Cross-Site WebSocket Hijacking (CSWSH):** Karena *handshake* WebSocket tidak memiliki proteksi *Same-Origin Policy* bawaan seperti AJAX, jika server hanya mengandalkan cookie tanpa memvalidasi header **`Origin:`**, situs berbahaya dapat membuka koneksi WebSocket atas nama korban!
- **Injeksi Pesan:** Pesan JSON yang dikirim lewat WebSocket tetap rentan terhadap XSS, SQLi, maupun IDOR jika tidak disanitasi di sisi server.
- **Mitigasi:** Wajib gunakan `wss://` (TLS), validasi header `Origin` secara ketat, gunakan token sesi khusus (bukan cookie saja), dan sanitasi setiap pesan masuk.

---

## 4. Dependency Confusion (*Supply Chain Attack*)

Terjadi ketika proyek internal (npm, PyPI, Maven) memakai nama paket privat (misal `corp-auth-utils`) yang **tidak terdaftar** di registry publik (`npmjs.org` / `pypi.org`). Jika *package manager* dikonfigurasi mencari ke registry publik terlebih dahulu (atau memilih versi tertinggi), penyerang dapat mendaftarkan paket dengan nama sama dan versi lebih tinggi (`99.0.0`) di registry publik agar otomatis terunduh saat proses *build/install*!
- **Mitigasi:** Gunakan *scoped packages* (`@org/nama-paket`), kunci versi dengan *lockfile* + *integrity hash* (`package-lock.json`), dan arahkan *package manager* ke private registry terlebih dahulu.

---

## 5. Metodologi Analisis CVE di Lab / CTF

Ketika menemukan komponen perangkat lunak versi lama di server lab (misal dari banner versi, `package.json`, atau `requirements.txt`):
1. **Identifikasi versi pasti** perangkat lunak dan sistem operasinya.
2. **Cek basis data kerentanan resmi** (NVD NIST, GitHub Security Advisories, Changelog vendor) untuk memahami akar masalah (*root cause*) dan versi perbaikan (*patched version*).
3. **Verifikasi kondisi pemicu** di lingkungan lab terisolasi dan pastikan patching/upgrade benar-benar menutup celah tersebut.

---

## Latihan & Evaluasi 3.3

1. Apa perbedaan antara **API1 (BOLA)** dan **API5 (BFLA)** pada OWASP API Security Top 10?
2. Mengapa validasi header `Origin` sangat penting pada proses *handshake* **WebSockets**?
3. **(Praktikum)** Kerjakan minimal 1 lab **GraphQL API Vulnerabilities** dan 1 lab **WebSockets** di **PortSwigger Web Security Academy**.
