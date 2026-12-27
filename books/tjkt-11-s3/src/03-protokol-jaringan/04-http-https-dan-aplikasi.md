# 3.4 HTTP, HTTPS, & Layanan Aplikasi

> **Target Belajar**: Memahami pola komunikasi *Request-Response* pada **HTTP**, pentingnya enkripsi **HTTPS (TLS/SSL)**, serta membaca kode status HTTP yang paling sering dijumpai saat mengelola web server.

## Cara Kerja HTTP (*Request* & *Response*)

Setiap kali kamu membuka alamat website di browser, terjadi komunikasi sederhana di Layer 7:
1. **Browser (Client)** mengirim **HTTP Request** (misal `GET /index.html`).
2. **Web Server** (seperti Nginx/Apache) memproses permintaan lalu mengirim balik **HTTP Response** berisi **Status Code** + isi halaman HTML.

## HTTP vs HTTPS

| Aspek | **HTTP** (Port `80`) | **HTTPS** (Port `443`) |
| :--- | :--- | :--- |
| **Keamanan Data** | **Teks biasa (*Plaintext*)** — mudah dibaca jika disadap di jaringan Wi-Fi publik | **Terenkripsi (TLS/SSL)** — data aman dari penyadapan (*sniffing*) |
| **Autentikasi Server** | Tidak ada verifikasi identitas server | Memakai **Sertifikat SSL/TLS** untuk memastikan situs asli |
| **Indikator Browser** | Peringatan *"Not Secure"* | Ikon gembok aman |

## Kode Status HTTP yang Wajib Dikenali Admin Server

| Kode | Kategori | Arti Umum |
| :---: | :--- | :--- |
| **`200 OK`** | Sukses (`2xx`) | Permintaan berhasil, halaman dikirim normal |
| **`301 / 302`** | Redirect (`3xx`) | Halaman dialihkan ke URL lain (misal HTTP → HTTPS) |
| **`403 Forbidden`** | Error Klien (`4xx`) | Akses ditolak (sering terjadi karena salah izin `chmod` atau tidak ada `index.html`) |
| **`404 Not Found`** | Error Klien (`4xx`) | Halaman atau file yang diminta tidak ditemukan di server |
| **`500 / 502`** | Error Server (`5xx`) | Terjadi kesalahan internal pada aplikasi backend atau konfigurasi server |

---

## Latihan & Evaluasi 3.4

1. Mengapa memasukkan password login di halaman web yang masih menggunakan **HTTP** (tanpa S) sangat berbahaya, terutama di jaringan Wi-Fi umum?
2. Jika nanti saat membangun Web Server Nginx di Semester 4 browser menampilkan error **`403 Forbidden`** atau **`404 Not Found`**, apa perbedaan penyebab keduanya?
