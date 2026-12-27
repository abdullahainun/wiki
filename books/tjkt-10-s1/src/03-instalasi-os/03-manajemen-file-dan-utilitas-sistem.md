# 3.3 Manajemen File, Backup, & Utilitas Sistem

> **Target Belajar**: Mampu mengorganisasi file secara rapi, menerapkan strategi **Backup 3-2-1**, serta menggunakan utilitas bawaan OS untuk memantau kinerja dan kesehatan komputer.

## Prinsip Manajemen File yang Rapi

- **Pisahkan Partisi Sistem (`C:`) dan Data (`D:`)** *(pada Windows)*: Jika suatu saat Windows mengalami error dan harus diinstal ulang, data tugas/dokumen di partisi `D:` tetap aman!
- **Penamaan File Konsisten**: Gunakan format yang mudah dicari dan diurutkan, misalnya `2026-08-15_Laporan-Perakitan-PC_Budi.pdf` (hindari nama `baru-fix-final2.docx`).

## Strategi Backup Profesional: Aturan **3-2-1**

Data penting (tugas proyek, konfigurasi server, foto dokumentasi) bisa hilang kapan saja akibat SSD rusak, terhapus, atau terkena *ransomware*. Standar industri menggunakan aturan **3-2-1**:

```mermaid
flowchart LR
    B3["3 Salinan Data (1 Asli + 2 Cadangan)"] --> B2["2 Media Berbeda (mis. SSD Laptop + Flashdisk/HDD)"]
    B2 --> B1["1 Salinan Offsite / Cloud (mis. Google Drive / GitHub)"]
```

## Utilitas Sistem Bawaan yang Wajib Dikenal

| Kebutuhan | Di Windows | Di Linux (Ubuntu) |
| :--- | :--- | :--- |
| **Cek CPU, RAM, & Disk aktif** | **Task Manager** (`Ctrl+Shift+Esc`) | **System Monitor** / `htop` / `df -h` |
| **Kelola Partisi Disk** | **Disk Management** (`diskmgmt.msc`) | **Disks** / **GParted** / `lsblk` |
| **Cek Driver Hardware** | **Device Manager** (`devmgmt.msc`) | `lspci` / `lsusb` |
| **Cek Informasi Sistem** | `msinfo32` / `dxdiag` | `uname -a` / `lscpu` |

---

## Latihan & Evaluasi 3.3

1. Mengapa memisahkan partisi Sistem (`C:`) dan Data (`D:`) sangat membantu saat komputer mengalami kerusakan sistem operasi?
2. Jelaskan maksud dari strategi **Backup 3-2-1** dan berikan contoh penerapannya untuk menyimpan file tugas sekolahmu!
3. Buka **Task Manager** (atau System Monitor di Linux), lalu identifikasi 2 aplikasi yang saat ini memakai memori (RAM) paling besar.
