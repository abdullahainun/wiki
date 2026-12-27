# 3.1 Pengantar Telekomunikasi & Cara Kerja Internet

> **Target Belajar**: Memahami perbedaan sinyal analog dan digital, mengenal teknologi akses telekomunikasi modern (**FTTH Fiber Optik**, **Wi-Fi**, **4G/5G**), serta jalur koneksi internet dari ISP ke rumah/sekolah.

## Sinyal Analog vs Digital

- **Sinyal Analog**: Berbentuk gelombang kontinu (halus naik-turun) seperti suara manusia dan siaran radio FM; lebih rentan terhadap gangguan (*noise*).
- **Sinyal Digital**: Berbentuk diskrit dua nilai **`0` dan `1`** (biner); jauh lebih tahan gangguan, mudah dikompresi, dan menjadi dasar seluruh komputer & jaringan modern.

## Bagaimana Internet Fiber Optik (FTTH) Sampai ke Sekolah?

Sebagian besar internet rumah dan sekolah di Indonesia saat ini memakai jaringan **FTTH (*Fiber To The Home*)**:

```mermaid
flowchart LR
    ISP(("Core ISP / Internet")) --- OLT["OLT (Kantor Sentral ISP)"]
    OLT ---|"Kabel Feeder FO"| ODC["ODC (Lemari Distribusi)"]
    ODC ---|"Kabel Distribusi"| ODP["ODP (Tiang Dekat Sekolah)"]
    ODP ---|"Dropcore FO"| ONT["ONT / Modem di Lab"]
    ONT ---|"Kabel UTP"| RTR["Router Lab SMK"]
```

- **OLT (*Optical Line Terminal*)**: Perangkat pusat di kantor ISP yang memancarkan sinyal cahaya internet.
- **ODP (*Optical Distribution Point*)**: Kotak pembagi fiber optik yang biasa terlihat menempel di tiang pinggir jalan.
- **ONT (*Optical Network Terminal*)**: Modem fiber di gedung/rumah yang mengubah sinyal cahaya kembali menjadi Ethernet & Wi-Fi.

## Mengenal Frekuensi Wi-Fi (2.4 GHz vs 5 GHz)

| Frekuensi | Kecepatan | Jangkauan Tembus Tembok | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **2.4 GHz** | Lebih rendah | **Lebih jauh** & kuat menembus tembok | Area luas, perangkat IoT, ruangan bersekat |
| **5 GHz** | **Jauh lebih cepat** & minim gangguan | Lebih pendek | Ruangan terbuka (Lab, Aula) dengan banyak perangkat |

---

## Latihan & Evaluasi 3.1

1. Jelaskan perbedaan **OLT**, **ODP**, dan **ONT** pada jaringan internet Fiber Optik (FTTH)!
2. Mengapa di dalam satu ruangan lab komputer dengan 30 laptop, Wi-Fi frekuensi **5 GHz** umumnya terasa lebih stabil dan cepat daripada **2.4 GHz**?
