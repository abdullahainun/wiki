# 2.1 Algoritma, Pseudocode, & Flowchart

> **Target Belajar**: Memahami 4 pilar **Berpikir Komputasional**, menyusun langkah pemecahan masalah terurut (**Algoritma**), dan menggambarkannya dalam bentuk **Flowchart**.

## 4 Pilar Berpikir Komputasional (*Computational Thinking*)

1. **Dekomposisi**: Memecah masalah besar menjadi bagian-bagian kecil (misal masalah "internet mati" dipecah jadi: cek kabel → cek IP → ping gateway → cek DNS).
2. **Pengenalan Pola**: Melihat kesamaan pola dari masalah yang sering berulang.
3. **Abstraksi**: Fokus pada informasi penting dan mengabaikan detail yang tidak relevan.
4. **Algoritma**: Menyusun urutan langkah logis dan jelas untuk menyelesaikan masalah.

## Contoh Flowchart: Troubleshooting Koneksi Internet

```mermaid
flowchart TD
    START(["Mulai: Internet Tidak Jalan"]) --> Q1{"Apakah kabel LAN / Wi-Fi terhubung?"}
    Q1 -->|"Tidak"| F1["Pasang ulang kabel / sambungkan Wi-Fi"]
    F1 --> END(["Selesai"])
    Q1 -->|"Ya"| Q2{"Apakah ping 8.8.8.8 berhasil?"}
    Q2 -->|"Tidak"| F2["Periksa IP Address & Router Gateway"]
    F2 --> END
    Q2 -->|"Ya"| F3["Koneksi jalan! Periksa pengaturan DNS"]
    F3 --> END
```

### Mengenal Bentuk Dasar Flowchart
- **Oval / Kapsul** (`Mulai` / `Selesai`): Titik awal dan akhir proses (*Terminator*).
- **Persegi Panjang**: Langkah aksi atau proses (*Process*).
- **Belah Ketupat (*Diamond*)**: Keputusan Ya/Tidak (*Decision*).
- **Panah**: Arah aliran proses (*Flowline*).

---

## Latihan & Evaluasi 2.1

1. Jelaskan perbedaan antara **Algoritma** dan **Flowchart**!
2. Buatlah **Pseudocode** (langkah bernomor) dan sketsa **Flowchart** untuk proses mengecek apakah seorang siswa **Lulus** (nilai ≥ 75) atau **Remedial** (nilai < 75).
