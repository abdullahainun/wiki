# 3.1 SSTI, XXE, Insecure Deserialization, & Prototype Pollution

> **Target Belajar**: Memahami mekanisme terjadinya kerentanan **SSTI**, **XXE**, **Insecure Deserialization**, dan **Prototype Pollution**, cara mengidentifikasinya pada kode sumber maupun pengujian lab, serta langkah mitigasinya.

## 1. Server-Side Template Injection (SSTI)

Terjadi ketika input pengguna digabungkan langsung ke dalam **string template** sebelum di-render oleh *template engine* (seperti Jinja2 di Python, Twig di PHP, EJS/Pug di Node.js, atau Freemarker di Java), bukan dikirim sebagai parameter data.

```python
# KODE RENTAN (Flask / Jinja2):
return render_template_string("Halo, " + request.args.get("name"))

# KODE AMAN:
return render_template_string("Halo, {{ name }}", name=request.args.get("name"))
```

- **Cara Deteksi di Lab:** Kirim ekspresi aritmetika sederhana seperti `{{7*7}}` atau `${7*7}`. Jika server merender hasil evaluasinya (`49`) alih-alih teks harfiah, berarti terdapat celah SSTI.
- **Dampak:** Karena *template engine* dapat mengakses objek internal runtime aplikasi, celah ini berisiko membocorkan konfigurasi (`config`) hingga eksekusi kode pada server.
- **Mitigasi:** Jangan pernah menggabungkan input pengguna ke teks template; selalu gunakan *context variables* dan *sandboxed template environment*.

---

## 2. XML External Entity (XXE) Injection

Parser XML mendukung fitur *Document Type Definition (DTD)* yang dapat mendefinisikan *external entity* untuk merujuk ke berkas lokal (`file://`) atau sumber jaringan (`http://`). Jika fitur DTD/External Entity tidak dimatikan pada parser XML (seperti aplikasi pengunggah SVG, DOCX, atau API berbasis SOAP/XML), penyerang dapat memaksa server membaca berkas internal atau melakukan *Server-Side Request Forgery (SSRF)*.

- **Tanda Kerentanan:** Endpoint menerima `Content-Type: application/xml` atau `text/xml` (termasuk format berbasis XML seperti `.svg`) dan memproses elemen `<!DOCTYPE ...>` tanpa penolakan.
- **Mitigasi:** Nonaktifkan pemrosesan DTD dan *External Entities* sepenuhnya pada konfigurasi parser XML (contoh di PHP: pastikan `LIBXML_NOENT` tidak dipakai; di Python: gunakan library aman **`defusedxml`**).

---

## 3. Insecure Deserialization

*Serialization* mengubah objek di memori menjadi format byte/teks (seperti Python `pickle`, PHP `serialize()`, Java `ObjectInputStream`, atau YAML `yaml.load()`) agar bisa disimpan di cookie/cache. *Deserialization* adalah proses kebalikannya.

- **Akar Masalah:** Jika aplikasi melakukan *deserialization* terhadap data yang dapat dimodifikasi pengguna (misalnya cookie Base64), mekanisme *magic methods* (`__reduce__` di Python `pickle`, `__wakeup`/`__destruct` di PHP, atau *gadget chains* di Java) akan otomatis dijalankan saat objek direkonstruksi.
- **Mitigasi:**
  - Hindari format serialisasi objek asli bahasa pemrograman untuk data dari klien; gunakan format pertukaran data murni seperti **JSON**.
  - Jika menggunakan YAML di Python, selalu pakai **`yaml.safe_load()`** (bukan `yaml.load()`).
  - Jika data ter-serialisasi wajib dikirim ke klien, lindungi integritasnya dengan **HMAC signature**.

---

## 4. Prototype Pollution (JavaScript / Node.js)

Di JavaScript, seluruh objek mewarisi properti dari `Object.prototype`. Ketika fungsi penggabungan objek rekursif (*deep merge / clone*) tidak menyaring kunci khusus seperti **`__proto__`**, **`constructor`**, atau **`prototype`**, input JSON dari pengguna dapat menyisipkan properti baru ke `Object.prototype`.

- **Dampak:** Properti yang disuntikkan otomatis "menular" ke **semua objek lain** di dalam aplikasi (misalnya membuat pengecekan `if (user.isAdmin)` bernilai benar secara global, atau memengaruhi opsi *template engine* dan *child process*).
- **Mitigasi:**
  - Blokir kunci `__proto__`, `constructor`, dan `prototype` pada fungsi *merge/assign*.
  - Gunakan objek tanpa prototipe (`Object.create(null)`) atau struktur `Map`, dan bekukan prototipe dengan `Object.freeze(Object.prototype)` bila memungkinkan.

---

## Latihan & Evaluasi 3.1

1. Apa perbedaan utama antara `render_template_string("Hi " + user)` dan `render_template_string("Hi {{ user }}", user=user)` dari sisi keamanan?
2. Mengapa format **JSON** jauh lebih aman dibandingkan Python `pickle` atau PHP `serialize()` untuk menyimpan data sesi di sisi klien?
3. **(Praktikum)** Kerjakan minimal 1 lab **SSTI** dan 1 lab **XXE** tingkat *Apprentice* di **PortSwigger Web Security Academy**.
