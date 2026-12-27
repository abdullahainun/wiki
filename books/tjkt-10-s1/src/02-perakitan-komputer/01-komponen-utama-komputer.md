# 2.1 Komponen Utama Komputer

> **Target Belajar**: Memahami blok arsitektur komputer serta fungsi dan karakteristik komponen utama PC (*Motherboard, CPU, RAM, Storage, PSU, GPU*).

## Alur Kerja Arsitektur Komputer (Von Neumann)

```mermaid
flowchart LR
    IN["Perangkat Input (Keyboard, Mouse)"] --> CPU["CPU (ALU + Control Unit)"]
    CPU <--> RAM["Memori Utama (RAM — Sementara)"]
    CPU <--> STR["Penyimpanan (SSD / HDD — Permanen)"]
    CPU --> OUT["Perangkat Output (Monitor, Speaker)"]
```

## Mengenal Komponen Inti di Dalam Casing PC

| Komponen | Fungsi Utama | Hal Penting yang Perlu Diperhatikan |
| :--- | :--- | :--- |
| **Motherboard** | Papan sirkuit utama penghubung seluruh komponen | Ukuran (*ATX, Micro-ATX*), tipe **Socket CPU** (LGA 1700, AM4/AM5), slot RAM & M.2 |
| **CPU (*Processor*)** | "Otak" komputer yang mengeksekusi instruksi program | Jumlah *Core/Thread*, kecepatan (*GHz*), wajib cocok dengan socket Motherboard + wajib diberi **Thermal Paste & Heatsink/Fan** |
| **RAM** | Memori kerja cepat bersifat **volatile** (data hilang saat listrik mati) | Generasi (`DDR4` vs `DDR5` tidak saling cocok!), kapasitas (`8GB`/`16GB`), *Dual Channel* |
| **Storage (SSD / HDD)** | Penyimpanan data permanen (*non-volatile*) untuk OS & file | **HDD** (piringan mekanis, murah/besar), **SSD SATA** (5x lebih cepat), **SSD NVMe M.2** (paling cepat!) |
| **PSU (*Power Supply*)** | Mengubah listrik AC 220V menjadi tegangan DC stabil (`+12V`, `+5V`, `+3.3V`) | Daya (*Watt*) mencukupi & sertifikasi efisiensi (**80+ Bronze/Gold**) |
| **GPU / VGA** | Mengolah grafis untuk ditampilkan ke monitor | *Integrated GPU* (bawaan CPU, cukup untuk lab/kantor) vs *Dedicated GPU* (desain 3D, AI, gaming) |

---

## Latihan & Evaluasi 2.1

1. Jelaskan perbedaan sifat penyimpanan antara **RAM** dan **SSD/HDD** ketika listrik komputer tiba-tiba padam!
2. Mengapa saat memilih Motherboard dan CPU kita wajib memeriksa kesesuaian **Socket** dan generasi **RAM**?
3. Mengapa **PSU** yang berkualitas buruk dapat merusak komponen lain di dalam PC?
