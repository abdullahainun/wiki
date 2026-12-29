# 2.3 IDOR, Directory Traversal / LFI, File Upload, & Type Juggling

> **Target Belajar**: Mengenali dan mengeksploitasi celah kontrol akses objek (**IDOR**), pembacaan file lokal (**Path Traversal/LFI**), unggah berkas tak aman (**File Upload**), dan perbandingan tipe longgar (**Type Juggling**).

## 1. Insecure Direct Object References (IDOR)

Terjadi ketika aplikasi mengakses objek (profil, invoice, tiket) berdasarkan ID yang dikendalikan pengguna (`/api/invoice?id=1042`) **tanpa memeriksa apakah user yang sedang login berhak mengakses objek tersebut**.
- **Pola Pengujian:** Ubah ID numerik (`1042` → `1041`, `1`), coba ganti metode HTTP (`GET` → `PUT`/`DELETE`), atau cek apakah UUID/ID bocor di endpoint lain.
- **Mitigasi:** Selalu lakukan pengecekan otorisasi kepemilikan di sisi server (`WHERE id = ? AND owner_id = current_user.id`).

## 2. Directory Traversal & Local File Inclusion (LFI)

- **Directory Traversal (Path Traversal):** Membaca file di luar direktori yang diizinkan dengan urutan `../` (misal `?file=../../../../etc/passwd`).
  - *Teknik bypass filter:* Double encoding (`%252e%252e%252f`), non-recursive stripping (`....//`), atau menyisipkan direktori wajib (`/var/www/images/../../../etc/passwd`).
- **LFI ke RCE (PHP):**
  - Membaca source code aplikasi menggunakan PHP Wrapper: `php://filter/convert.base64-encode/resource=index.php`.
  - **Log Poisoning:** Menyisipkan kode PHP di `User-Agent` (agar masuk ke `/var/log/nginx/access.log`), lalu meng-include file log tersebut lewat celah LFI!

## 3. Upload Insecure Files

Jika fitur unggah foto profil hanya memvalidasi ekstensi di sisi klien (JavaScript) atau hanya memeriksa header `Content-Type: image/png`, penyerang dapat mengunggah *webshell* (`.php`, `.phtml`, `.jsp`, `.aspx`).
- **Teknik Bypass Umum di CTF:**
  - Ekstensi alternatif (`.phtml`, `.php5`, `.PhP`) atau double extension (`shell.php.jpg` jika regex lemah).
  - Menyisipkan *Magic Bytes* gambar (`GIF89a; <?php system($_GET['cmd']); ?>`) agar lolos pengecekan `getimagesize()` / `file`.
  - Mengunggah `.htaccess` (di Apache) untuk memaksa file `.jpg` dieksekusi sebagai PHP.
- **Mitigasi:** Rename file secara acak (UUID), simpan di luar *webroot* (atau matikan eksekusi skrip di folder `uploads/`), dan proses ulang gambar (*re-encode*) di server.

## 4. Type Juggling (PHP & JavaScript)

Di PHP, operator perbandingan longgar (`==`) otomatis mengonversi tipe data sebelum membandingkan:
- **Magic Hashes:** Jika dua string hash diawali `0e` diikuti angka saja (misal `md5("240610708") == "0e462097431906509019562988736854"`), PHP membacanya sebagai notasi ilmiah `0 × 10^... = 0`! Sehingga `"0e123..." == "0e999..."` bernilai **`true`**!
- **Array / JSON Type Confusion:** Membandingkan `strcmp($_POST['pass'], $secret) == 0` → jika penyerang mengirim `pass[]=` (array), `strcmp()` mengembalikan `NULL`, dan di PHP `NULL == 0` bernilai **`true`**!
- **Mitigasi:** Selalu gunakan perbandingan ketat (**`===`** dan **`!==`**) serta `hash_equals()` untuk membandingkan hash/token.

---

## Latihan & Evaluasi 2.3

1. Mengapa filter `php://filter/convert.base64-encode/resource=config.php` sangat berguna pada celah LFI di aplikasi PHP?
2. Mengapa perbandingan hash di PHP wajib menggunakan `hash_equals()` dan bukan `==`?
3. **(Praktikum)** Selesaikan 1 lab *File Path Traversal* dan 1 lab *File Upload* di **PortSwigger Web Security Academy**.
