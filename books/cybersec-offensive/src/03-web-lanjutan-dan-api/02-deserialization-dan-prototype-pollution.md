# 3.2 Insecure Deserialization & Prototype Pollution

> **Target Belajar**: Memahami bahaya merekonstruksi objek mentah dari input pengguna (**Insecure Deserialization**) serta bagaimana properti tersembunyi `__proto__` dapat memengaruhi seluruh objek di aplikasi JavaScript (**Prototype Pollution**).

## 1. Insecure Deserialization

Ketika aplikasi ingin menyimpan objek rumit (misalnya data sesi pengguna atau keranjang belanja) ke dalam cookie atau cache, objek tersebut diubah menjadi deretan byte/teks (*serialization*) lalu dibentuk kembali menjadi objek saat dibaca (*deserialization*).

Masalah besar muncul ketika aplikasi melakukan *deserialization* terhadap data yang **bisa diubah pengguna** menggunakan format serialisasi asli bahasa pemrograman:
- **Python:** `pickle.loads()` atau `yaml.load()` (tanpa `SafeLoader`)
- **PHP:** `unserialize()`
- **Java:** `ObjectInputStream.readObject()`

Saat objek direkonstruksi, bahasa pemrograman otomatis memanggil metode khusus (*magic methods* seperti `__reduce__` di Python atau `__wakeup`/`__destruct` di PHP). Jika data serialisasi sudah dimodifikasi di cookie (biasanya dibungkus Base64), alur eksekusi aplikasi dapat dibelokkan sesuai *gadget* yang tersedia di kode aplikasi.

### Prinsip Pengamanan
1. **Gunakan JSON:** Untuk bertukar data antara browser dan server, selalu gunakan format data murni seperti **JSON**, bukan objek serialisasi *pickle/serialize*.
2. **Gunakan Parser Aman:** Di Python, ganti `yaml.load(data)` menjadi **`yaml.safe_load(data)`**.
3. **Verifikasi Integritas:** Jika state terpaksa disimpan di klien, wajib lindungi dengan tanda tangan digital (**HMAC-SHA256**) yang dicek sebelum data diproses.

---

## 2. Prototype Pollution (JavaScript / Node.js)

Berbeda dengan bahasa berbasis kelas klasik, JavaScript menggunakan pewarisan berbasis **prototipe**. Hampir setiap objek kosong `{}` di JavaScript otomatis mewarisi properti dari induk global bernama **`Object.prototype`**.

```mermaid
flowchart TD
    PROTO["Object.prototype\n(Induk Global semua objek JS)"]
    PROTO --> U1["userA = { name: 'Budi' }"]
    PROTO --> U2["config = { theme: 'light' }"]
    POLL["Input JSON mengandung '__proto__'\ndigabung lewat fungsi deepMerge() rentan"] -. "Menyuntikkan isAdmin: true" .-> PROTO
```

Perhatikan fungsi penggabungan objek (*merge*) sederhana yang rentan di Node.js:
```javascript
// RENTAN: tidak menyaring kunci '__proto__'
function merge(target, source) {
  for (let key in source) {
    if (typeof target[key] === "object" && typeof source[key] === "object") {
      merge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
}
```
Jika `source` berasal dari `JSON.parse()` input pengguna yang memuat kunci `"__proto__"`, properti di dalamnya akan tertulis langsung ke `Object.prototype`! Akibatnya, pengecekan sederhana seperti `if (user.isAdmin)` pada objek lain yang bahkan tidak punya properti `isAdmin` akan ikut mewarisi nilai `true`.

### Cara Mencegah Prototype Pollution
- Saring dan tolak kunci **`__proto__`**, **`constructor`**, dan **`prototype`** di dalam setiap fungsi *merge/clone* rekursif.
- Gunakan `Object.create(null)` atau struktur `Map` untuk menyimpan pasangan *key-value* dinamis dari pengguna.
- Bekukan prototipe global dengan `Object.freeze(Object.prototype)` bila kompatibel dengan library proyek.

---

## Latihan & Evaluasi 3.2

1. Mengapa cookie sesi yang disimpan dengan `pickle` (Python) atau `serialize()` (PHP) jauh lebih berisiko dibandingkan cookie berformat JSON yang ditandatangani HMAC?
2. Jelaskan singkat apa yang terjadi pada objek JavaScript lain apabila sebuah fungsi `merge()` tanpa sengaja menulis properti baru ke `Object.prototype`!
3. **(Praktikum)** Kerjakan minimal 1 lab **Insecure Deserialization** atau **Prototype Pollution** di **PortSwigger Web Security Academy**.
