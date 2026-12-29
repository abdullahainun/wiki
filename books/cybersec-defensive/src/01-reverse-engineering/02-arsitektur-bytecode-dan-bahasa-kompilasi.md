# 1.2 Low-Level Formats, Arsitektur (x86_64/ARM), & Pola Bahasa (C/C++/Go/Rust)

> **Target Belajar**: Memahami struktur format executable & bytecode (**ELF, PE, Python `.pyc`, JVM `.class`/DEX**), perbedaan dasar arsitektur **x86_64 vs ARM**, serta mengenali ciri khas hasil kompilasi **C, C++, Golang, dan Rust**.

## 1. Low-Level File Formats & Bytecode Translation

| Format | Sistem / Runtime | Perkakas Analisis Utama |
| :--- | :--- | :--- |
| **ELF** (Magic: `7F 45 4C 46`) | Linux / Android Native (`.so`) | `readelf`, `objdump`, Ghidra, GDB |
| **PE** (Magic: `4D 5A` / `MZ`) | Windows (`.exe`, `.dll`) | `pefile`, Ghidra, x64dbg |
| **Python Bytecode (`.pyc`)** | Python VM (`marshal` / `dis`) | `pycdc`, `uncompyle6`, modul `dis` Python |
| **Java / Android (`.jar`, `.dex`)** | JVM / ART | `jadx-gui`, `javap -c`, `apktool` (Smali) |
| **WebAssembly (`.wasm`)** | Browser / WASI | `wasm2wat`, `wasm-decompile` (WABT) |

## 2. Perbedaan Cepat Arsitektur x86_64 vs ARM (AArch64)

| Aspek | x86_64 (Intel/AMD 64-bit) | ARM64 / AArch64 (Mobile / Embedded) |
| :--- | :--- | :--- |
| **Jenis ISA** | CISC (panjang instruksi bervariasi) | RISC (panjang instruksi tetap 4 byte) |
| **Argumen Fungsi (Linux)** | `RDI, RSI, RDX, RCX, R8, R9` | `X0, X1, X2, X3, X4, X5, X6, X7` |
| **Nilai Kembalian (*Return*)** | `RAX` | `X0` |
| **Instruksi Panggil & Kembali** | `call func` / `ret` | `bl func` (*Branch with Link*, simpan return ke `X30/LR`) / `ret` |
| **Menjalankan Binary ARM di Linux x64** | Langsung | Pakai emulator user-mode: `qemu-aarch64-static ./arm_bin` |

## 3. Mengenali Pola Bahasa Kompilasi (C, C++, Golang, Rust)

Tidak semua binary ELF berasal dari bahasa C. Mengenali bahasa asalnya sejak awal sangat menghemat waktu analisis:

### A. C vs C++
- **C:** Fungsi standar (`printf`, `scanf`, `strcmp`), ukuran binary kecil, dekompilasi Ghidra sangat bersih.
- **C++:** Nama simbol mengalami ***name mangling*** (diawali `_Z`, contoh `_ZNSt7__cxx1112basic_string...`), gunakan `c++filt` untuk membacanya. Memakai objek `std::string`, `std::vector`, dan *virtual table (`vtable`)* untuk metode kelas.

### B. Golang (Go)
- **Ciri khas:** Ukuran binary besar (statically linked dengan runtime Go), terdapat section `.gopclntab` yang menyimpan nama fungsi dan struktur meski binary di-strip!
- **String Go:** Tidak diakhiri null-byte (`\0`), melainkan disimpan sebagai pasangan **`(pointer, length)`** — hati-hati saat membaca string di Ghidra!
- **Tips Analisis:** Cari fungsi yang diawali **`main.main`** atau **`main.<NamaFungsi>`**; abaikan ribuan fungsi `runtime.*`.

### C. Rust
- **Ciri khas:** Terdapat string panic seperti `core::panicking`, `alloc::`, dan `.rustc` di section `.comment`.
- **String Rust:** Sama seperti Go, `str`/`String` menggunakan panjang eksplisit (*fat pointer*), bukan null-terminated.
- **Tips Analisis:** Cari fungsi dengan nama crate proyek (misal `nama_soal::main`) dan manfaatkan *demangler* (`rustfilt`) agar simbol mudah dibaca.

---

## Latihan & Evaluasi 1.2

1. Mengapa string pada binary **Golang** dan **Rust** sering tampak "menyatu panjang tanpa henti" ketika dilihat di decompiler standar?
2. Bagaimana cara menjalankan dan men-debug binary Linux arsitektur **ARM64** pada laptop Linux **x86_64**?
3. **(Praktikum)** Kompilasi program `"Hello World"` dalam bahasa C dan Python (`.pyc`), lalu amati perbedaannya menggunakan `file`, `readelf -S`, dan modul `python3 -m dis`.
