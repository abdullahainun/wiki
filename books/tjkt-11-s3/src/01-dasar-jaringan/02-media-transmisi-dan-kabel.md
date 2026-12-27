# 1.2 Media Transmisi & Pengkabelan

> **Target Belajar**: Memahami perbedaan kabel tembaga (UTP), Fiber Optik, dan Wireless, serta menguasai standar urutan warna **T568A & T568B** untuk pembuatan kabel **Straight-Through** dan **Cross-Over**.

## Perbandingan Media Transmisi

| Media | Kecepatan Umum | Jarak Maksimal | Kelebihan | Kekurangan |
| :--- | :--- | :--- | :--- | :--- |
| **UTP (Cat5e / Cat6)** | 1 Gbps – 10 Gbps | **100 meter** | Murah, mudah dipasang (konektor RJ-45) | Rentan interferensi elektromagnetik (*EMI*) |
| **Fiber Optik (FO)** | 10 Gbps – 100+ Gbps | Hingga puluhan km | Kebal interferensi listrik, kecepatan sangat tinggi | Biaya alat (*splicer*) & perawatan lebih mahal |
| **Wireless (Wi-Fi)** | 150 Mbps – 2+ Gbps | 30–100 meter (indoor) | Praktis tanpa kabel, mobilitas tinggi | Terpengaruh tembok, interferensi sinyal, lebih rentan disadap |

## Standar Pengkabelan UTP (EIA/TIA 568A & 568B)

Kabel UTP memiliki **8 helai kawat (4 pasang)** yang dipasang ke konektor **RJ-45** (pin 1 sampai pin 8, dilihat dari sisi tembaga menghadap ke kita dan klip di belakang):

| Pin | Standar **T568B** *(Paling Umum)* | Standar **T568A** |
| :---: | :--- | :--- |
| 1 | Putih–Oranye | Putih–Hijau |
| 2 | Oranye | Hijau |
| 3 | Putih–Hijau | Putih–Oranye |
| 4 | Biru | Biru |
| 5 | Putih–Biru | Putih–Biru |
| 6 | Hijau | Oranye |
| 7 | Putih–Cokelat | Putih–Cokelat |
| 8 | Cokelat | Cokelat |

### Straight-Through vs Cross-Over

- **Straight-Through** (`T568B` ↔ `T568B`): Digunakan untuk menghubungkan **perangkat berbeda jenis** (PC ↔ Switch, Switch ↔ Router, Router ↔ Modem).
- **Cross-Over** (`T568A` ↔ `T568B`): Digunakan untuk menghubungkan **perangkat sejenis** (PC ↔ PC, Switch ↔ Switch, Router ↔ Router).

> **Catatan Modern (Auto-MDI/MDIX)**: Hampir semua perangkat jaringan modern (Switch Gigabit, RouterBoard, NIC laptop baru) sudah memiliki fitur **Auto-MDI/MDIX** yang otomatis mendeteksi kabel straight maupun cross. Meski demikian, standar industri dan ujian praktik SMK tetap mewajibkan penguasaan urutan warna **T568B** dengan rapi!

## Alat Praktik Crimping Kabel UTP
1. **Tang Crimping** — memotong, mengupas jaket kabel, dan menjepit konektor RJ-45.
2. **Konektor RJ-45** & kabel UTP Cat5e/Cat6.
3. **LAN Cable Tester** — menguji apakah pin 1 sampai 8 tersambung sempurna tanpa putus atau tertukar.

---

## Latihan & Evaluasi 1.2

1. Mengapa kabel UTP tidak disarankan ditarik melebihi jarak **100 meter** tanpa perangkat penguat/switch di tengahnya?
2. Tuliskan urutan warna pin 1–8 standar **T568B** di luar kepala!
3. **(Praktikum Lab)** Buatlah 1 kabel **Straight-Through** sepanjang 1 meter menggunakan standar `T568B` di kedua ujungnya, lalu uji dengan **LAN Cable Tester** hingga lampu LED 1–8 menyala berurutan.
