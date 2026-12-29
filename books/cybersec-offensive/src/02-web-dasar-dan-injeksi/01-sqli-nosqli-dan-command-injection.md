# 2.1 SQL Injection, NoSQL Injection, & Command Injection

> **Target Belajar**: Memahami akar masalah kerentanan injeksi (tercampurnya **data** dengan **perintah**), mengenali pola SQLi, NoSQLi, dan OS Command Injection di lingkungan lab, serta cara menutupnya.

## 1. SQL Injection (SQLi)

Terjadi ketika input pengguna digabungkan langsung ke dalam string query SQL tanpa *parameterized query*:
```sql
-- Kode rentan:
SELECT * FROM users WHERE username = '$input' AND password = '$pass';
```

### Jenis-Jenis SQLi yang Wajib Dikenali
1. **Authentication Bypass:** Memasukkan `' OR 1=1-- -` agar kondisi `WHERE` selalu bernilai benar.
2. **UNION-Based SQLi:** Menggabungkan hasil query asli dengan query buatan (`UNION SELECT 1,table_name,3 FROM information_schema.tables-- -`). Syarat: jumlah kolom dan tipe data harus cocok (cek dulu dengan `ORDER BY 1, 2, 3...`).
3. **Error-Based SQLi:** Memanfaatkan pesan error database (`EXTRACTVALUE`, `CAST`) untuk menampilkan data rahasia.
4. **Blind SQLi (Boolean-Based & Time-Based):** Output query tidak tampil di layar; penyerang menebak isi data karakter demi karakter berdasarkan perbedaan halaman (*Boolean*) atau jeda waktu respons seperti `SLEEP(5)` (*Time-Based*).

> **Mitigasi:** Selalu gunakan **Prepared Statements / Parameterized Queries** (`?` atau `:param`), bukan concatenasi string.

---

## 2. NoSQL Injection (MongoDB)

Database NoSQL seperti MongoDB menerima objek JSON yang berisi operator query (`$ne`, `$gt`, `$regex`, `$where`).

Jika aplikasi Express/Node.js langsung meneruskan `req.body` ke `db.users.findOne({ username: req.body.username, password: req.body.password })`:
```json
{
  "username": "admin",
  "password": { "$ne": "" }
}
```
Query tersebut berarti: *"cari user `admin` yang password-nya TIDAK SAMA DENGAN string kosong"* → login berhasil tanpa mengetahui password! Untuk mengekstrak password secara *blind*, operator `$regex` (`{"$regex": "^flag{"}`) sering digunakan.

> **Mitigasi:** Validasi tipe data input secara ketat (pastikan `typeof username === 'string'`) dan sanitasi kunci objek yang diawali karakter `$`.

---

## 3. OS Command Injection

Terjadi ketika input pengguna dimasukkan ke fungsi eksekusi shell sistem operasi (`os.system()`, `exec()`, `shell_exec()`, `child_process.exec()`):
```python
# Contoh rentan pada fitur ping diagnostic:
os.system("ping -c 1 " + user_host)
```

Penyerang dapat menyambung perintah baru menggunakan pemisah perintah shell (*command separators*):
- `;` (jalankan berurutan): `127.0.0.1; id`
- `&&` (jalankan jika perintah kiri sukses) atau `||` (jalankan jika gagal)
- `|` (pipe) atau subshell `` `id` `` / `$(id)`
- **Bypass filter spasi:** Gunakan `${IFS}` (`cat${IFS}/etc/passwd`) atau tab (`%09`).

> **Mitigasi:** Hindari memanggil shell secara langsung; gunakan API daftar argumen tanpa shell seperti `subprocess.run(["ping", "-c", "1", host], shell=False)` dan terapkan *allowlist* karakter.

---

## Latihan & Evaluasi 2.1

1. Mengapa *Prepared Statements* efektif mencegah SQL Injection meskipun input mengandung tanda kutip tunggal (`'`)?
2. Bagaimana cara kerja payload `{"$ne": ""}` dalam melewati form login berbasis MongoDB?
3. **(Praktikum)** Kerjakan minimal 2 lab *SQL Injection* (UNION & Blind) dan 1 lab *OS Command Injection* di **PortSwigger Web Security Academy**.
