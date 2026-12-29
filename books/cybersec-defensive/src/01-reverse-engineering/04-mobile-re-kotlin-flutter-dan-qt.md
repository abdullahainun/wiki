# 1.4 Mobile Reverse Engineering & Special Frameworks (Kotlin, Flutter, Qt)

> **Target Belajar**: Memahami struktur aplikasi Android (**APK / Kotlin / Java**), cara membedah aplikasi **Flutter** (`libapp.so`), serta ciri khas aplikasi desktop berbasis **Qt**.

## 1. Mobile Reverse Engineering — Android APK (Java & Kotlin)

File **`.apk`** pada dasarnya adalah arsip **ZIP** yang berisi:
- `AndroidManifest.xml` — daftar *Activity*, *Permissions*, *Exported Services*, dan *Deep Links*.
- `classes.dex` (atau `classes2.dex`, dst.) — *Dalvik Bytecode* hasil kompilasi kode Java maupun **Kotlin**.
- `res/` & `assets/` — gambar, string (`res/values/strings.xml`), konfigurasi, atau database lokal.
- `lib/<abi>/*.so` — *Native Libraries* (C/C++/Rust/Flutter) yang dipanggil lewat JNI.

### Alur Analisis APK Cepat
```bash
# 1. Dekompilasi APK menjadi kode Java yang sangat mudah dibaca (GUI)
jadx-gui target.apk

# 2. Bongkar resource & kode Smali (jika perlu patching / rebuild APK)
apktool d target.apk -o target_unpacked
```
- **Di JADX:** Buka `AndroidManifest.xml` untuk menemukan *Launcher Activity* (`MAIN`), lalu telusuri kelas utama paket aplikasi (misal `com.example.ctf.*`) serta `res/values/strings.xml`.
- **Ciri Kode Kotlin di JADX:** Sering terlihat panggilan `Intrinsics.checkNotNullParameter(...)` dan kelas *companion object* (`Companion`), namun logika pengecekan tetap terbaca jelas seperti Java biasa.
- **Native JNI (`libnative-lib.so`):** Jika aplikasi memanggil metode `native` (seperti `external fun checkFlag(s: String): Boolean`), ekstrak file `.so` dari folder `lib/arm64-v8a/` atau `lib/x86_64/` lalu buka di **Ghidra**!

---

## 2. Reverse Engineering Aplikasi Flutter

Aplikasi **Flutter** tidak menaruh logika utamanya di `classes.dex`! Kode bahasa **Dart** dikompilasi *Ahead-of-Time (AOT)* menjadi snapshot native di dalam file **`lib/arm64-v8a/libapp.so`** (sedangkan engine-nya ada di `libflutter.so`).

- **Tantangan:** Membuka `libapp.so` langsung di Ghidra terasa sangat sulit karena struktur *Object Pool* dan konvensi panggilan fungsi Dart berbeda dengan C/C++.
- **Perkakas Khusus Flutter:**
  - **`blutter`** (*Flutter Reverse Engineering Tool*): Mengekstrak simbol fungsi Dart, *Object Pool* (seluruh konstanta string/angka), dan menghasilkan skrip untuk memperjelas dekompilasi di Ghidra/IDA!
  - **`reFlutter`**: Berguna untuk analisis dinamis (membantu mencegat traffic HTTPS Flutter yang secara default mengabaikan proxy sistem).

---

## 3. Aplikasi Desktop Berbasis Qt (C++ / PyQt)

Framework **Qt** banyak digunakan untuk aplikasi desktop lintas platform (Linux/Windows).
- **Ciri khas binary Qt (C++):**
  - Menautkan library `libQt5Core.so` / `libQt6Widgets.so`.
  - Menggunakan mekanisme **Signals & Slots** (fungsi event tombol biasanya bernama `on_pushButton_clicked()` atau tersimpan di *Qt Meta-Object* `qt_static_metacall`).
  - String antarmuka sering menggunakan kelas `QString` (UTF-16) dan resource UI tertanam di dalam binary (*Qt Resource System / `qrc`*).
- **Tips Analisis:** Cari string label tombol/pesan di Ghidra, ikuti XREF menuju fungsi *slot* (`on_*_clicked`), atau cari tabel `qt_static_metacall` untuk menemukan daftar seluruh handler tombol aplikasi.

---

## Latihan & Evaluasi 1.4

1. Di dalam struktur file `.apk`, di mana letak kode aplikasi **Kotlin** dibandingkan aplikasi **Flutter**?
2. Kapan kamu harus membuka **Ghidra** saat melakukan Reverse Engineering pada sebuah aplikasi Android `.apk`?
3. **(Praktikum)** Buka satu file APK latihan (misal dari PicoCTF kategori *Reverse Engineering / Mobile*) menggunakan `jadx-gui`, cari `AndroidManifest.xml`, lalu temukan *Activity* utama dan string konfigurasi di `strings.xml`.
