# 3.1 SSTI & XML External Entity (XXE)

> **Target Belajar**: Memahami bagaimana *template engine* dan parser XML memproses input pengguna, cara mendeteksi celah **SSTI** dan **XXE** di lingkungan lab, serta praktik pengkodean yang aman.

## 1. Server-Side Template Injection (SSTI)

Aplikasi web modern jarang menulis HTML secara manual; mereka memakai *template engine* seperti **Jinja2** (Python/Flask), **Twig** (PHP), atau **EJS** (Node.js). Kesalahan klasik muncul saat pengembang menggabungkan input pengguna langsung ke string template, alih-alih mengirimnya sebagai variabel data:

```python
# RENTAN: input pengguna ikut dievaluasi sebagai sintaks Jinja2
@app.route("/hello")
def hello():
    name = request.args.get("name", "Tamu")
    return render_template_string("<h1>Halo, " + name + "!</h1>")

# AMAN: input diperlakukan murni sebagai data teks
@app.route("/hello")
def hello_safe():
    name = request.args.get("name", "Tamu")
    return render_template_string("<h1>Halo, {{ name }}!</h1>", name=name)
```

### Cara Menguji di Lab
Saat menemukan halaman yang memantulkan input pengguna (seperti halaman error kustom, sapaan profil, atau pratinjau email), coba kirim ekspresi matematika sederhana seperti `{{7*7}}` atau `${7*7}`.
- Jika halaman menampilkan teks mentah `{{7*7}}`, template aman.
- Jika halaman menampilkan **`49`**, artinya *template engine* mengeksekusi ekspresi input di sisi server!

```mermaid
flowchart LR
    IN["Input: {{7*7}}"] --> ENG{"Template Engine\n(Jinja2 / Twig / EJS)"}
    ENG -- "Salah (String Concat)" --> EVAL["Dievaluasi -> Output: 49\n(Rentan SSTI!)"]
    ENG -- "Benar (Context Variable)" --> SAFE["Ditampilkan apa adanya:\n{{7*7}} (Aman)"]
```

Untuk mencegahnya, jangan pernah menyusun teks template dari input pengguna, dan aktifkan mode *auto-escaping* maupun *sandboxed environment* pada *template engine*.

---

## 2. XML External Entity (XXE) Injection

Selain JSON, banyak layanan web (API SOAP, pembaca RSS, pengunggah gambar **`.svg`**, hingga dokumen `.docx`/`.xlsx`) memproses data menggunakan **parser XML**.

Di dalam spesifikasi XML terdapat fitur **DTD (*Document Type Definition*)** yang mengizinkan pendeklarasian *entity* eksternal yang menunjuk ke berkas lokal (`file://`) atau URL jaringan (`http://`). Jika fitur DTD tersebut dibiarkan aktif pada parser XML:
1. Aplikasi yang memproses berkas XML/SVG dari pengguna bisa dipaksa membaca berkas internal server.
2. Parser juga bisa dipaksa melakukan permintaan jaringan ke layanan internal (*Server-Side Request Forgery / SSRF*).

### Cara Memastikan Parser XML Aman
Selalu matikan pemrosesan DTD dan *External Entities* di konfigurasi parser:
- **Python:** Gunakan library **`defusedxml`** sebagai pengganti bawaan `xml.etree.ElementTree`.
- **PHP:** Pastikan opsi `LIBXML_NOENT` dan `LIBXML_DTDLOAD` tidak pernah diaktifkan.
- **Java (`DocumentBuilderFactory`):** Aktifkan fitur `http://apache.org/xml/features/disallow-doctype-decl` menjadi `true`.

---

## Latihan & Evaluasi 3.1

1. Mengapa mengirim `{{7*7}}` dan melihat hasil `49` di halaman web sudah cukup membuktikan adanya celah **SSTI**?
2. Selain endpoint API yang menerima `application/xml`, sebutkan 2 jenis berkas unggahan umum yang di dalamnya sebenarnya menggunakan format XML!
3. **(Praktikum)** Kerjakan minimal 1 lab **Server-Side Template Injection** dan 1 lab **XXE Injection** tingkat *Apprentice* di **PortSwigger Web Security Academy**.
