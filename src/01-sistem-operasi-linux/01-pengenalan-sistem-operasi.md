# 1.1 Pengenalan Sistem Operasi

## Apa itu Sistem Operasi?

**Sistem Operasi (*Operating System* / OS)** adalah perangkat lunak utama yang menjadi penghubung antara **perangkat keras (*hardware*)** komputer dengan **pengguna (*user*)** serta **aplikasi**.

Tanpa sistem operasi, perangkat keras seperti CPU, RAM, hard disk, keyboard, dan layar hanyalah sekumpulan komponen elektronik yang tidak tahu bagaimana cara bekerja sama.

```text
+-----------------------------------+
|         Pengguna (User)           |
+-----------------------------------+
|    Aplikasi (Browser, Editor)     |
+-----------------------------------+
|      Sistem Operasi (OS)          |
|    [ User Space  |  Kernel ]      |
+-----------------------------------+
|   Hardware (CPU, RAM, Disk, NIC)  |
+-----------------------------------+
```

## Fungsi Utama Sistem Operasi

1. **Manajemen Proses**: Mengatur program mana yang sedang dieksekusi oleh CPU dan membagi waktu prosesnya (*scheduling*) sehingga komputer bisa menjalankan banyak aplikasi sekaligus (*multitasking*).
2. **Manajemen Memori (RAM)**: Mengalokasikan dan membebaskan ruang RAM untuk setiap program yang berjalan agar tidak saling bertabrakan.
3. **Manajemen Penyimpanan & File**: Mengatur bagaimana data disimpan, dibaca, dan diorganisasi ke dalam folder dan file pada SSD/HDD (*filesystem*).
4. **Manajemen Perangkat I/O**: Berkomunikasi dengan perangkat keras (keyboard, mouse, printer, kartu jaringan) melalui **driver**.
5. **Keamanan & Hak Akses**: Mengatur autentikasi pengguna (*login*) dan membatasi siapa yang boleh mengakses data atau sumber daya tertentu.

## Kernel vs User Space

Secara garis besar, sistem operasi terbagi menjadi dua lapisan utama:

- **Kernel**: Inti dari sistem operasi yang berjalan dengan hak akses penuh terhadap hardware. Kernel mengatur CPU, memori, proses, dan *device driver*.
- **User Space**: Area tempat aplikasi pengguna berjalan (misalnya browser, text editor, terminal/shell). Aplikasi di *user space* tidak boleh menyentuh hardware secara langsung; ia harus meminta bantuan kernel melalui *system call*.

## Jenis-Jenis Sistem Operasi

| Kategori | Contoh | Penggunaan Umum |
| :--- | :--- | :--- |
| Desktop / Laptop | Windows, macOS, Linux (Ubuntu, Fedora) | Pekerjaan harian, pengembangan aplikasi, desain |
| Server | Ubuntu Server, Debian, RHEL, Rocky Linux | Web server, database, cloud computing |
| Mobile | Android (berbasis kernel Linux), iOS | Smartphone dan tablet |
| Embedded / IoT | Raspberry Pi OS, OpenWrt, RTOS | Router, mesin ATM, perangkat IoT |

## Latihan Singkat

1. Mengapa aplikasi seperti browser tidak diizinkan mengakses RAM atau hard disk secara langsung tanpa melewati kernel?
2. Sebutkan minimal 3 sistem operasi yang pernah kamu gunakan dan kelompokkan berdasarkan kategorinya.
3. Jika sebuah komputer memiliki 1 prosesor (CPU) tetapi bisa memutar musik sambil mengetik dokumen, fungsi OS apakah yang sedang bekerja?
