# 4.4 Mini Proyek Desain Topologi Sekolah

> **Tujuan Evaluasi**: Menguji penguasaan menyeluruh materi **Semester 3 (Kelas 11 Ganjil TJKT)** — menggabungkan perancangan topologi, perhitungan **VLSM**, konfigurasi **Static Routing**, dan pengujian konektivitas pada simulator jaringan.

## Skenario Proyek: Jaringan 2 Gedung SMK Maskumambang

SMK Maskumambang memiliki **2 gedung** yang dihubungkan oleh 2 Router (`R-Utama` dan `R-Lab`) menggunakan blok jaringan induk **`192.168.50.0/24`**:

```mermaid
flowchart LR
    subgraph G1["Gedung 1 (R-Utama)"]
        GURU["Ruang Guru (25 Host)"] --- SW1["Switch Guru"]
        SRV["Ruang Server (10 Host)"] --- SW2["Switch Server"]
        SW1 --- R1["Router R-Utama"]
        SW2 --- R1
    end

    subgraph G2["Gedung 2 (R-Lab)"]
        R2["Router R-Lab"] --- SW3["Switch Lab TJKT"]
        SW3 --- LAB["Lab TJKT (55 Host)"]
    end

    R1 ---|"Link Gedung (/30)"| R2
```

### Tugas Wajib Siswa

1. **Perancangan IP dengan VLSM**
   Hitung alokasi subnet paling efisien dari blok induk `192.168.50.0/24` untuk 4 segmen jaringan (urutkan dari terbesar ke terkecil!):
   - Lab TJKT: **55 host**
   - Ruang Guru: **25 host**
   - Ruang Server: **10 host**
   - Link `R-Utama ↔ R-Lab`: **2 host**

2. **Implementasi di Simulator (Cisco Packet Tracer / GNS3)**
   - Bangun topologi sesuai diagram di atas (minimal 2 PC per ruang untuk pengujian).
   - Pasang IP Address sesuai hasil tabel VLSM buatanmu pada seluruh interface Router dan PC (lengkap dengan Default Gateway masing-masing).
   - Konfigurasikan **Static Routing** pada `R-Utama` dan `R-Lab`.

3. **Pengujian Konektivitas End-to-End**
   - `ping` dari PC **Lab TJKT** ke PC **Ruang Guru** → **HARUS REPLY**.
   - `ping` dari PC **Lab TJKT** ke **Server** → **HARUS REPLY**.
   - Jalankan `tracert` dari PC Lab TJKT ke Server untuk membuktikan paket melewati kedua router.

## Rubrik Penilaian

| Aspek Penilaian | Bobot | Indikator Keberhasilan |
| :--- | :---: | :--- |
| **Perhitungan Tabel VLSM** | 30% | Urutan terbesar-ke-terkecil benar, prefix efisien (`/26`, `/27`, `/28`, `/30`), tidak ada IP *overlap* |
| **Topologi & Pengalamatan IP** | 25% | Seluruh perangkat terpasang rapi, interface `up` (hijau), IP & Gateway sesuai tabel VLSM |
| **Konfigurasi Static Routing** | 25% | Rute dua arah di `R-Utama` dan `R-Lab` benar (`show ip route` valid) |
| **Pengujian & Dokumentasi** | 20% | Bukti screenshot `ping` antar-gedung sukses, `tracert` valid, & file proyek `.pkt` rapi |
| **Total** | **100%** | |

> **Jembatan ke Semester 4**: Selamat! Setelah menguasai fondasi Jaringan, VLSM, Protokol, dan Routing di Semester 3 ini, kamu siap melangkah ke **Semester 4 (Genap)** untuk membangun **Linux Server (ASJ)**, **Router MikroTik (AIJ)**, dan **Otomasi/Docker** secara nyata!
