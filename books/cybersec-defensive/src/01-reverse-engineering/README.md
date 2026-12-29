# Modul 1: Reverse Engineering

**Reverse Engineering (RE)** adalah seni membedah program yang sudah dikompilasi (tanpa source code asli) untuk memahami logika, algoritma validasi, atau perilaku tersembunyinya. Dalam konteks Blue Team, RE digunakan untuk membedah sampel malware maupun memecahkan tantangan binary CTF.

## Daftar Materi

1. **[1.1 Static Analysis (Ghidra), Z3 Solver, & Dynamic Analysis (GDB/Tracing)](./01-static-z3-dan-dynamic-analysis.md)** — Alur triage binary, dekompilasi dengan Ghidra, pemecahan kendala matematis dengan Z3, dan debugging dinamis dengan GDB/`ltrace`/`strace`.
2. **[1.2 Low-Level Formats, Arsitektur (x86_64/ARM), & Pola Bahasa (C/C++/Go/Rust)](./02-arsitektur-bytecode-dan-bahasa-kompilasi.md)** — Membaca struktur ELF/PE/Bytecode, mengenal instruksi x86_64 vs ARM, serta ciri khas binary hasil kompilasi C, C++, Golang, dan Rust.
3. **[1.3 Anti-RE (`ptrace`/Anti-Disasm), Obfuscation, & Binary Patching](./03-anti-re-obfuscation-dan-binary-patching.md)** — Mengenali dan melewati proteksi *anti-debug*, *anti-disassembly*, dekripsi string terobfuskasi, serta modifikasi instruksi binary (*patching*).
4. **[1.4 Mobile Reverse Engineering & Special Frameworks (Kotlin, Flutter, Qt)](./04-mobile-re-kotlin-flutter-dan-qt.md)** — Membedah aplikasi Android APK (JADX/apktool), snapshot Dart pada Flutter, dan binary desktop berbasis Qt.
