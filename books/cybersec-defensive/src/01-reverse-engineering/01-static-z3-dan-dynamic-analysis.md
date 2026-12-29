# 1.1 Static Analysis (Ghidra), Z3 Solver, & Dynamic Analysis (GDB/Tracing)

> **Target Belajar**: Menguasai alur standar Reverse Engineering — mulai dari *triage* cepat, analisis statis dengan **Ghidra**, rekonstruksi algoritma & pemecahan kendala dengan **Z3**, hingga analisis dinamis menggunakan **GDB**, `ltrace`, dan `strace`.

## 1. Triage Awal (5 Menit Pertama)

Sebelum membuka decompiler, selalu lakukan pengintaian cepat di terminal:

```bash
# 1. Identifikasi tipe file, arsitektur, dan apakah binary di-strip (tanpa nama fungsi)
file ./target

# 2. Cari string terbaca (sering langsung membocorkan pesan error, format flag, atau library)
strings -n 5 ./target | grep -iE 'flag|pass|correct|wrong|key'

# 3. Lihat daftar library dinamis dan simbol yang diimpor
ldd ./target
nm -C ./target 2>/dev/null | head -n 30
```

## 2. Static Analysis & Rekonstruksi Algoritma (Ghidra)

Pada **Static Analysis**, kita membaca kode tanpa menjalankannya menggunakan decompiler seperti **Ghidra** (gratis & open-source):
1. Impor binary ke Ghidra → jalankan *Auto Analyze*.
2. Cari fungsi `main` (di *Symbol Tree*) atau cari string seperti `"Correct!"` / `"Wrong!"` melalui *Search → For Strings*, lalu lihat **XREF (*Cross-References*)** untuk menemukan fungsi pengeceknya.
3. Ganti nama variabel (`L`) dan tipe data (`Ctrl+L`) agar hasil pseudocode C menjadi mudah dibaca.
4. **Rekonstruksi Algoritma:** Jika program memvalidasi input dengan operasi reversibel (misal `input[i] ^ 0x42 == target[i]`), cukup balikkan operasinya di Python!

## 3. Memecahkan Kendala Kompleks dengan Z3 Solver

Jika validasi flag melibatkan puluhan persamaan aritmetika atau bitwise yang rumit (sulit dibalik manual), gunakan **SMT Solver** seperti **`z3-solver`** di Python:

```python
from z3 import *

# Misal flag terdiri dari 8 karakter ASCII printable
s = Solver()
flag = [BitVec(f'c{i}', 8) for i in range(8)]

for c in flag:
    s.add(c >= 0x20, c <= 0x7e)

# Tambahkan kendala hasil pembacaan dari Ghidra
s.add((flag[0] ^ 0x13) == 0x5f)
s.add(flag[1] + flag[2] == 0x9e)
s.add(flag[1] - flag[2] == 0x06)
# ... (kendala lainnya)

if s.check() == sat:
    m = s.model()
    print("Solusi:", "".join(chr(m[c].as_long()) for c in flag))
```

## 4. Dynamic Analysis (Tracing & GDB)

Pada **Dynamic Analysis**, kita menjalankan program sambil mengamati perilaku dan isi memorinya secara langsung:

```bash
# ltrace: melihat panggilan fungsi library C (strcmp, strncmp, strlen, memcmp!)
ltrace ./target

# strace: melihat panggilan sistem kernel (open, read, write, ptrace, connect)
strace -f ./target
```

### Perintah Dasar GDB (`pwndbg`) untuk Reverse Engineering
```text
b main                 # Pasang breakpoint di fungsi main
b *0x401234            # Pasang breakpoint di alamat instruksi tertentu
r                      # Jalankan program (run)
ni / si                # Next Instruction (step over) / Step Instruction (step into)
c                      # Lanjutkan eksekusi sampai breakpoint berikutnya
x/s $rdi               # Baca string yang ditunjuk register RDI
x/16gx $rsp            # Baca 16 nilai 64-bit hex di atas Stack
set $rax = 0           # Ubah nilai register saat runtime (bypass pengecekan!)
```

---

## Latihan & Evaluasi 1.1

1. Apa perbedaan informasi yang ditampilkan oleh **`ltrace`** dibandingkan **`strace`**?
2. Kapan penggunaan **Z3 Solver** jauh lebih efisien dibandingkan membalik algoritma secara manual?
3. **(Praktikum)** Ambil 1 binary *crackme* sederhana (C) dari `crackmes.one` atau PicoCTF, temukan fungsi pengecek password dengan Ghidra, lalu verifikasi nilai variabel pembandingnya di GDB.
