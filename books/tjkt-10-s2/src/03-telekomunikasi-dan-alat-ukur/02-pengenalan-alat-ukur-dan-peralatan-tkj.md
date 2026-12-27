# 3.2 Pengenalan Alat Ukur & Peralatan TJKT

> **Target Belajar**: Mengenali fungsi, cara penggunaan dasar, dan keselamatan kerja pada alat ukur dan peralatan praktikum TJKT (kelistrikan, kabel UTP, hingga Fiber Optik).

## 1. Peralatan Jaringan Kabel Tembaga (UTP)

| Nama Alat | Fungsi Utama |
| :--- | :--- |
| **Tang Crimping (*Crimping Tool*)** | Mengupas jaket luar kabel UTP, memotong kawat, dan menjepit konektor RJ-45 |
| **LAN Cable Tester** | Memeriksa kontinuitas 8 pin kabel UTP (mendeteksi kabel putus, *short*, atau warna tertukar) |
| **Punch Down Tool (Krone)** | Memasang kabel UTP ke *patch panel* atau *wallplate* (stopkontak LAN dinding) |

## 2. Alat Ukur Kelistrikan (Multimeter / AVO Meter)

**Multimeter Digital** digunakan teknisi komputer untuk:
- Mengecek tegangan stopkontak AC (`~220V`) sebelum mencolokkan PC/server.
- Mengecek tegangan keluaran DC pada **PSU PC** (`+12V`, `+5V`, `+3.3V`) dan adaptor Router/Switch.
- Mengecek tegangan **baterai CMOS** (`~3V` — jika di bawah `2.7V`, baterai perlu diganti).

> **K3LH Multimeter**: Pastikan selektor berada pada mode **AC Volt (`V~`)** saat mengukur stopkontak listrik rumah, dan **DC Volt (`V⎓`)** saat mengukur adaptor/PSU/baterai! Salah mode dapat merusak multimeter.

## 3. Pengenalan Peralatan Fiber Optik (FO)

| Nama Alat | Fungsi Utama |
| :--- | :--- |
| **Fiber Stripper** | Mengupas lapisan pelindung (*jacket* & *coating*) serat optik tanpa mematahkan kaca intinya |
| **Fiber Cleaver** | Memotong ujung serat kaca optik secara presisi 90° sebelum disambung |
| **Fusion Splicer** | Menyambungkan dua ujung serat optik secara permanen dengan peleburan busur listrik (*arc*) |
| **VFL (*Visual Fault Locator*)** | Senter laser merah untuk mendeteksi patahan atau tekukan (*bending*) pada kabel fiber |
| **OPM (*Optical Power Meter*)** | Mengukur kekuatan daya sinyal cahaya (*dBm*) dan redaman (*loss*) pada kabel fiber optik |

> **Peringatan K3LH Fiber Optik**: **Jangan pernah menatap langsung ujung kabel fiber optik yang sedang aktif atau ujung laser VFL!** Sinar laser (termasuk inframerah yang tidak terlihat mata) dapat merusak retina secara permanen.

---

## Latihan & Evaluasi 3.2

1. Alat apakah yang digunakan untuk:
   - Memeriksa apakah 8 pin kabel UTP tersambung benar?
   - Mengukur redaman sinyal cahaya (`dBm`) pada kabel Fiber Optik?
   - Mengecek apakah tegangan baterai CMOS masih normal (`~3V`)?
2. Mengapa kita dilarang keras melihat langsung ke arah ujung kabel fiber optik yang sedang terpasang pada perangkat aktif atau VFL?
