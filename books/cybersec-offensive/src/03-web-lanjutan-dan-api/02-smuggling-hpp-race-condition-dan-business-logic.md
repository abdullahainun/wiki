# 3.2 HTTP Request Smuggling, HPP, Race Condition, & Business Logic

> **Target Belajar**: Memahami celah keamanan yang muncul bukan dari satu baris kode injeksi, melainkan dari **ketidakcocokan arsitektur HTTP**, **eksekusi paralel (*concurrency*)**, dan **cacat alur logika bisnis**.

## 1. HTTP Request Smuggling

Arsitektur web modern biasanya menempatkan *Reverse Proxy / Load Balancer* (*Front-end*) di depan server aplikasi (*Back-end*) yang berbagi koneksi TCP (*HTTP Keep-Alive*).

```mermaid
flowchart LR
    U["Client"] --> FE["Front-End Proxy\n(Baca Content-Length)"]
    FE -- "Koneksi TCP Bersama" --> BE["Back-End Server\n(Baca Transfer-Encoding)"]
```

- **Akar Masalah:** Protokol HTTP/1.1 mendukung dua header penentu panjang body: `Content-Length` (CL) dan `Transfer-Encoding: chunked` (TE). Jika Front-end dan Back-end **berbeda cara** menafsirkan batas akhir sebuah request (**CL.TE** atau **TE.CL**), sebagian body dari request pertama akan "menyelundup" dan dibaca oleh Back-end sebagai awal request milik pengguna berikutnya!
- **Dampak:** Melewati aturan kontrol akses proxy (seperti blokir `/admin`), meracuni cache, atau membajak request pengguna lain.
- **Mitigasi:** Gunakan **HTTP/2 secara end-to-end**, pastikan Front-end menormalisasi request ambigu, dan tolak request yang memiliki header `Content-Length` sekaligus `Transfer-Encoding`.

---

## 2. HTTP Parameter Pollution (HPP)

Terjadi ketika sebuah request mengirimkan **parameter dengan nama yang sama lebih dari sekali**, misalnya:
```text
GET /transfer?to=alice&to=bob HTTP/1.1
```
Setiap framework/server menangani duplikasi parameter secara berbeda:
- **PHP / Apache:** Mengambil nilai **terakhir** (`bob`).
- **ASP.NET / IIS:** Menggabungkan keduanya dengan koma (`alice,bob`).
- **Python Flask / JSP:** Umumnya mengambil nilai **pertama** (`alice`).

Jika WAF atau proxy memvalidasi nilai pertama sementara server back-end mengeksekusi nilai terakhir, validasi keamanan dapat terlewati.
- **Mitigasi:** Tolak request dengan parameter duplikat yang tidak diharapkan dan pastikan validasi dilakukan di lapisan yang sama dengan pemrosesan bisnis.

---

## 3. Race Condition (TOCTOU — *Time-of-Check to Time-of-Use*)

Terjadi ketika beberapa request paralel dikirim pada milidetik yang bersamaan (misal menggunakan *Burp Repeater Group / Single-Packet Attack*) sebelum server sempat memperbarui status di database.

- **Contoh Klasik:** Sistem kupon diskon atau penarikan saldo:
  1. Request 1 & Request 2 masuk bersamaan.
  2. Keduanya mengecek saldo: *"Saldo Rp100.000 >= Rp100.000? Ya!"* (Check).
  3. Keduanya mengurangi saldo dan mengirim barang/uang **dua kali** (Use).
- **Mitigasi:** Gunakan **Database Transaction dengan Row-Level Locking** (`SELECT ... FOR UPDATE`), *atomic update* (`UPDATE wallets SET balance = balance - 100 WHERE id = ? AND balance >= 100`), atau *unique constraint* pada tabel penggunaan kupon.

---

## 4. Business Logic Errors

Celah yang timbul dari asumsi keliru pengembang terhadap alur kerja aplikasi (*workflow*) — tidak bisa dideteksi oleh scanner otomatis karena secara sintaks request-nya valid:
- **Nilai Negatif / Integer Ekstrem:** Membeli barang dengan `qty = -5` sehingga total harga menjadi negatif dan justru menambah saldo dompet.
- **Skipping Workflow Steps:** Langsung mengakses tahap `/checkout/confirm` tanpa melewati tahap pembayaran `/checkout/pay`.
- **Trusting Client-Side Price:** Mengubah parameter tersembunyi `price=1` di request POST saat menambahkan barang ke keranjang.
- **Mitigasi:** Seluruh perhitungan harga, status langkah (*state machine*), dan validasi rentang angka (`qty > 0`) wajib dihitung ulang di sisi server.

---

## Latihan & Evaluasi 3.2

1. Apa perbedaan utama antara skenario **CL.TE** dan **TE.CL** pada HTTP Request Smuggling?
2. Bagaimana *Row-Level Locking* di database mencegah celah **Race Condition** pada transaksi saldo?
3. **(Praktikum)** Kerjakan minimal 1 lab *Business Logic Vulnerabilities* dan 1 lab *Race Conditions* di **PortSwigger Web Security Academy**.
