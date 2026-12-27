# 3.1 Partisi Disk & Bootable USB

> **Target Belajar**: Memahami perbedaan skema partisi **MBR vs GPT**, jenis **Filesystem**, serta langkah membuat **Bootable USB** menggunakan Rufus atau Ventoy.

## MBR vs GPT (Skema Partisi Disk)

Sebelum media penyimpanan (SSD/HDD) bisa diinstal Sistem Operasi, disk harus memiliki tabel partisi:

| Aspek | **MBR** (*Master Boot Record*) | **GPT** (*GUID Partition Table*) *(Standar Modern)* |
| :--- | :--- | :--- |
| **Pasangan Firmware** | Legacy BIOS | **UEFI** (wajib untuk Windows 11) |
| **Kapasitas Maksimal Disk** | Maksimal **2 TB** | Sangat besar (hingga jutaan TB / 9.4 ZB) |
| **Jumlah Partisi Primary** | Maksimal **4 partisi** | Hingga **128 partisi** (di Windows) |
| **Keamanan Tabel Partisi** | Disimpan di 1 lokasi saja | Memiliki cadangan (*backup header*) di akhir disk |

## Jenis Sistem File (*Filesystem*) Umum

| Filesystem | Sistem Operasi | Karakteristik |
| :--- | :--- | :--- |
| **NTFS** | Windows | Mendukung file > 4 GB, hak akses, dan *journaling* |
| **ext4** | Linux (Ubuntu, Debian) | Cepat, stabil, standar utama server & desktop Linux |
| **exFAT** | Windows, macOS, Linux | Paling cocok untuk **Flashdisk / HDD Eksternal** lintas OS (dukung file > 4 GB) |
| **FAT32** | Semua OS & EFI | Kompatibel di mana saja, tetapi batas maksimal 1 file hanya **4 GB** |

## Membuat Bootable USB (Rufus vs Ventoy)

Untuk menginstal OS dari file **ISO** ke PC fisik, kita membuat **Bootable USB** (minimal flashdisk 8 GB):

1. **Rufus** *(1 USB = 1 ISO)*:
   - Pilih flashdisk → pilih file `.iso` (Windows / Ubuntu) → pilih **Partition Scheme: GPT** (untuk PC UEFI modern) → klik **START**.
   - *(Perhatian: Seluruh data di flashdisk akan terhapus!)*
2. **Ventoy** *(1 USB = Banyak ISO sekaligus — favorit teknisi IT!)*:
   - Pasang Ventoy ke flashdisk **cukup sekali**.
   - Setelah itu, kamu tinggal **copy-paste** beberapa file `.iso` sekaligus (Windows 11, Ubuntu Desktop, Ubuntu Server, Hiren's Boot) ke dalam flashdisk—saat booting akan muncul menu pilih ISO!

---

## Latihan & Evaluasi 3.1

1. Mengapa saat menyalin file `.iso` berukuran 5,5 GB ke flashdisk berformat **FAT32** muncul error *"File is too large"*? Format apa yang sebaiknya digunakan?
2. Apa keunggulan **Ventoy** dibandingkan **Rufus** bagi seorang teknisi IT yang sering menginstal berbagai jenis OS?
3. Kapan kita wajib memilih skema partisi **GPT** dibandingkan **MBR**?
