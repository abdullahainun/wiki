# 2.3 Memory Forensic dengan Volatility 3

> **Target Belajar**: Memahami nilai bukti volatil pada **RAM (*Memory Dump*)** dan menguasai alur investigasi menggunakan **Volatility 3** untuk menemukan proses mencurigakan, koneksi jaringan, argumen perintah, serta mengekstrak file dari memori.

## Mengapa Memory Forensic Sangat Penting?

Banyak serangan modern (*fileless malware*, skrip PowerShell di memori, kunci enkripsi sementara, atau *reverse shell*) **tidak pernah menulis file ke hard disk**, namun semuanya **wajib berada di RAM** agar bisa dieksekusi oleh CPU!

File memory dump biasanya berformat `.raw`, `.mem`, `.dmp`, atau `.vmem`.

## Alur Investigasi Standar dengan Volatility 3

```mermaid
flowchart LR
    A["1. Identifikasi OS\n(windows.info)"] --> B["2. Pohon Proses\n(pstree / pslist / cmdline)"]
    B --> C["3. Koneksi Jaringan\n(netscan)"]
    C --> D["4. Deteksi Anomali\n(malfind / dlllist)"]
    D --> E["5. Ekstrak Bukti\n(filescan / dumpfiles)"]
```

### Tabel Plugin Wajib Volatility 3 (Windows Memory Dump)

| Tahap | Perintah Volatility 3 (`vol -f memory.raw ...`) | Informasi yang Didapat |
| :--- | :--- | :--- |
| **Info OS** | `windows.info` | Versi Windows, arsitektur, dan waktu pengambilan dump |
| **Daftar Proses** | `windows.pslist` & `windows.pstree` | Daftar proses aktif & hubungan *Parent–Child* (cek proses aneh di bawah `cmd.exe` / `winword.exe`) |
| **Proses Tersembunyi** | `windows.psscan` | Menemukan proses yang sudah selesai atau disembunyikan (*unlinked*) |
| **Argumen Perintah** | `windows.cmdline` | Argumen lengkap saat proses dijalankan (sering langsung menampilkan flag/URL/skrip!) |
| **Koneksi Jaringan** | `windows.netscan` | Socket TCP/UDP aktif, alamat IP C2 (*Command & Control*), dan PID pemiliknya |
| **Injeksi Memori** | `windows.malfind` | Mendeteksi area memori `PAGE_EXECUTE_READWRITE` (*RWX*) mencurigakan hasil *process injection* |
| **Daftar File di RAM** | `windows.filescan` | Seluruh objek file yang ada di cache memori (filter dengan `grep -iE 'flag|txt|zip|exe'`) |
| **Ekstrak File** | `windows.dumpfiles --virtaddr <OFFSET>` | Mengunduh file tertentu dari RAM ke disk lokal untuk dianalisis lebih lanjut |
| **Registry & Hash** | `windows.registry.hivelist` & `windows.hashdump` | Lokasi hive Registry di RAM & ekstraksi hash NTLM akun Windows |
| **Environment Vars** | `windows.envars` | Variabel lingkungan tiap proses (kadang menyimpan API key / rahasia) |

### Contoh Eksekusi Praktis
```bash
# Aktifkan venv tempat volatility3 terpasang
source ~/cyber-venv/bin/activate

# 1. Cek info OS & pohon proses
vol -f memdump.raw windows.info
vol -f memdump.raw windows.pstree

# 2. Cari argumen perintah & koneksi jaringan
vol -f memdump.raw windows.cmdline
vol -f memdump.raw windows.netscan

# 3. Cari file menarik di memori lalu dump ke folder ./extracted
vol -f memdump.raw windows.filescan | grep -iE "flag|secret|Desktop|Documents"
mkdir -p extracted
vol -f memdump.raw -o ./extracted windows.dumpfiles --virtaddr 0x<OFFSET_FILE>
```

> **Catatan untuk Linux Memory Dump:** Volatility 3 juga mendukung dump RAM Linux (`linux.pslist`, `linux.bash`, `linux.lsof`, `linux.netstat`), namun membutuhkan file **ISF Symbol Table** yang sesuai dengan versi kernel Linux target.

---

## Latihan & Evaluasi 2.3

1. Apa perbedaan antara plugin `windows.pslist` dan `windows.psscan` pada Volatility 3?
2. Mengapa melihat hubungan *Parent–Child Process* lewat `windows.pstree` sangat efektif untuk mendeteksi serangan (misalnya `WINWORD.EXE` melahirkan `powershell.exe`)?
3. **(Praktikum)** Unduh tantangan **MemLabs Lab 1** (gratis di GitHub) dan praktikkan plugin `windows.pstree`, `windows.cmdline`, `windows.filescan`, serta `windows.dumpfiles`.
