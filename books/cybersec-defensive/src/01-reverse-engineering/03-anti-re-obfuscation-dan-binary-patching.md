# 1.3 Anti-RE (`ptrace`/Anti-Disasm), Obfuscation, & Binary Patching

> **Target Belajar**: Mengenali teknik **Anti-Debugging (`ptrace`)**, **Anti-Disassembly / Anti-Decompiler**, membongkar **obfuskasi/enkripsi string**, serta memodifikasi alur binary secara langsung melalui **Binary Patching**.

## 1. Anti-Debugging: `ptrace(PTRACE_TRACEME)`

Di Linux, satu proses hanya bisa di-trace oleh **satu debugger** pada satu waktu. Program sering mengecek apakah dirinya sedang di-debug dengan memanggil:
```c
if (ptrace(PTRACE_TRACEME, 0, 1, 0) == -1) {
    puts("Debugger terdeteksi! Keluar...");
    exit(1);
}
```
Jika dijalankan normal, `ptrace` mengembalikan `0`. Jika dijalankan di dalam GDB, `ptrace` mengembalikan `-1`!

### Cara Melewati `ptrace` Anti-Debug
1. **Bypass di GDB (Saat Runtime):**
   ```text
   catch syscall ptrace
   r
   # Saat berhenti di ptrace, lewati / ubah return value RAX menjadi 0
   finish
   set $rax = 0
   c
   ```
2. **Bypass dengan `LD_PRELOAD`:** Kompilasi library kecil (`.so`) yang menimpa fungsi `long ptrace() { return 0; }`, lalu jalankan `LD_PRELOAD=./fake_ptrace.so ./target` (berlaku untuk binary *dynamically linked*).
3. **Bypass Permanen via Binary Patching:** Ubah instruksi lompatan kondisional (`je` / `jne` / `jz`) setelah `call ptrace` menjadi `NOP` (`0x90`)!

---

## 2. Simple Anti-Disassembly & Anti-Decompiler

- **Opaque Predicates & Junk Bytes:** Penyisipan lompatan yang selalu bernilai benar (`xor eax, eax; jz target`) diikuti 1–2 byte "sampah" (`0xE8` / `0xEB`) tepat di antara instruksi, sehingga disassembler linear salah membaca batas instruksi berikutnya (*desynchronization*).
  - **Solusi di Ghidra:** Tandai byte sampah tersebut sebagai data (`C` / Clear) lalu lakukan disassemble ulang (`D`) mulai dari alamat target lompatan yang valid.
- **Anti-Decompiler (Control Flow Flattening / Stack Misalignment):** Memaksa fungsi masuk ke satu `switch-case` raksasa atau mengacaukan pointer stack agar decompiler gagal menampilkan pseudocode C yang rapi. Solusinya adalah membaca langsung *assembly* pada blok kunci atau memakai *dynamic tracing* di GDB.

---

## 3. Obfuscation (Known / Custom Encryption)

Agar flag atau string penting tidak muncul saat menjalankan `strings`, pembuat soal/malware menyembunyikannya dengan:
- **Packer (UPX):** Cek dengan `strings ./target | grep UPX`. Jika ter-pack UPX, cukup unpack dengan `upx -d ./target`.
- **XOR / RC4 / Custom Cipher saat Runtime:** String didekripsi tepat sebelum dipakai (`decrypt_str()`). Daripada selalu membalik algoritmanya secara statis, kamu bisa memasang **breakpoint tepat setelah fungsi `decrypt_str()` selesai di GDB** lalu langsung membaca hasil plaintext-nya di memori!

---

## 4. Binary Patching

**Binary Patching** adalah mengubah langsung byte instruksi di file executable — misalnya mengubah pengecekan `JNE` (*Jump if Not Equal*, opcode `0x75`) menjadi `JE` (`0x74`), atau mengganti pemanggilan fungsi `anti_debug()` dengan instruksi kosong **`NOP` (`0x90`)**.

- **Di Ghidra:** Klik kanan instruksi di jendela *Listing* → **Patch Instruction** (`Ctrl+Shift+G`) → ubah instruksi (misal `JNZ` jadi `JZ` atau `NOP`) → ekspor binary hasil patch lewat **File → Export Program → Original File**.
- **Di Python (`pwntools`):**
  ```python
  from pwn import ELF
  elf = ELF("./target")
  elf.asm(0x4011a5, "nop; nop; nop; nop; nop") # Timpa 5-byte call ptrace
  elf.save("./target_patched")
  ```

---

## Latihan & Evaluasi 1.3

1. Mengapa pemanggilan `ptrace(PTRACE_TRACEME, 0, 1, 0)` mengembalikan `-1` ketika program dijalankan di dalam GDB?
2. Kapan strategi memasang breakpoint setelah fungsi dekripsi di GDB lebih cepat dibandingkan merekonstruksi algoritma dekripsi secara statis?
3. **(Praktikum)** Buat program C kecil yang memiliki pengecekan `if (strcmp(input, "rahasia") == 0)`, kompilasi, lalu lakukan **Binary Patching** di Ghidra (ubah `JNZ` menjadi `JZ` atau `NOP`) sehingga password apa pun diterima.
