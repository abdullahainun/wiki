# 1.3 Perangkat Keras Jaringan

> **Target Belajar**: Membedakan fungsi, lapisan kerja (OSI Layer), dan posisi masing-masing perangkat jaringan dalam sebuah infrastruktur sekolah.

## Posisi Perangkat dalam Jaringan Sekolah

```mermaid
flowchart LR
    ISP(("ISP / Internet")) --- MDM["Modem / ONT (Layer 1-2)"]
    MDM --- RTR["Router (Layer 3)"]
    RTR --- SW["Switch (Layer 2)"]
    SW --- PC["PC Lab / Server"]
    SW --- AP["Access Point (Wi-Fi)"]
    AP -.- HP["Laptop / HP Siswa"]
```

## Mengenal Fungsi Tiap Perangkat

| Perangkat | Bekerja di Layer | Fungsi Utama |
| :--- | :---: | :--- |
| **NIC (*Network Interface Card*)** | Layer 1–2 | Kartu jaringan pada PC/server/laptop yang memiliki alamat fisik unik bernama **MAC Address** |
| **Hub** *(sudah jarang dipakai)* | Layer 1 | Meneruskan sinyal ke **semua port** sekaligus (menyebabkan *collision* & boros bandwidth) |
| **Switch** | Layer 2 | Menghubungkan banyak perangkat dalam 1 LAN secara cerdas menggunakan **MAC Address Table** (mengirim paket hanya ke port tujuan) |
| **Router** | Layer 3 | Menghubungkan **jaringan/subnet yang berbeda** menggunakan **IP Address** dan menentukan jalur (*routing*) menuju internet |
| **Access Point (AP)** | Layer 2 | Menyebarkan sinyal Wi-Fi agar perangkat nirkabel dapat terhubung ke jaringan LAN kabel |
| **Modem / ONT** | Layer 1–2 | Mengubah sinyal dari media ISP (Fiber Optik / Coaxial) menjadi sinyal Ethernet untuk Router |

### Analogi Sederhana: Hub vs Switch vs Router
- **Hub**: Seperti orang berteriak pakai toa di ruang kelas—semua orang mendengar meski pesannya hanya untuk 1 orang.
- **Switch**: Seperti petugas pos di dalam satu gedung—mengantar surat langsung ke nomor kamar (**MAC Address**) yang tepat.
- **Router**: Seperti kantor pos antar-kota—membaca kode pos (**IP Address / Subnet**) untuk mengirim surat ke kota/jaringan yang berbeda.

---

## Latihan & Evaluasi 1.3

1. Mengapa **Switch** jauh lebih cepat dan aman dibandingkan **Hub** pada jaringan dengan 30 komputer?
2. Jika sebuah sekolah memiliki 2 jaringan berbeda (`192.168.10.0/24` dan `192.168.20.0/24`), perangkat apakah yang wajib digunakan agar kedua jaringan tersebut bisa saling berkomunikasi?
3. Sebutkan perbedaan peran **Access Point** dan **Router** (mengapa perangkat Wi-Fi rumahan sering disebut *Wireless Router*?).
