# 2.3 Troubleshooting Hardware & Perawatan

> **Target Belajar**: Mampu mendiagnosis kerusakan hardware umum menggunakan indikator **POST (Power-On Self-Test)** dan menerapkan perawatan berkala PC lab.

## Mengenal POST & Kode Beep

Saat PC dinyalakan, BIOS/UEFI menjalankan **POST** untuk memeriksa komponen inti (CPU, RAM, VGA, Keyboard). Jika terjadi masalah, motherboard memberi sinyal melalui **bunyi beep** (pada speaker buzzer) atau **lampu EZ Debug LED** (`CPU`, `DRAM`, `VGA`, `BOOT`):

| Gejala / Indikator | Kemungkinan Penyebab | Langkah Perbaikan Awal |
| :--- | :--- | :--- |
| **PC mati total (kipas tidak berputar)** | Kabel power lepas, saklar PSU `0`, kabel `POWER SW` salah pasang, atau PSU rusak | Cek stopkontak, saklar belakang PSU (`I`), cek kabel 24-pin & `POWER SW` |
| **Kipas menyala, tapi monitor *No Signal*** | RAM longgar/kotor, kabel monitor salah colok, atau kabel power CPU lupa dipasang | Cabut RAM, bersihkan pin emas dengan penghapus karet lembut, pasang ulang hingga *klik* |
| **PC menyala sebentar lalu mati sendiri** | **Overheat** (heatsink CPU longgar / pasta kering / kipas macet) | Cek kipas `CPU_FAN`, ganti *thermal paste*, pastikan pengunci heatsink rapat |
| **Jam & tanggal PC selalu reset saat mati** | **Baterai CMOS (`CR2032`)** habis | Ganti baterai koin `CR2032` di motherboard |
| **Muncul pesan *"No Bootable Device"*** | Kabel SATA/M.2 longgar, urutan *Boot Priority* salah, atau OS rusak | Cek deteksi SSD/HDD di BIOS dan periksa urutan booting |

## Perawatan Berkala PC Lab

- **Bersihkan Debu** (tiap 3–6 bulan): Gunakan kuas halus atau *air blower* untuk membersihkan kipas casing, heatsink CPU, dan PSU agar aliran udara tetap lancar.
- **Manajemen Kabel (*Cable Management*)**: Ikat kabel rapi di belakang tray casing supaya tidak menghalangi sirkulasi udara atau tersangkut baling-baling kipas.
- **Ganti Thermal Paste** (tiap 1–2 tahun): Menjaga perpindahan panas dari CPU ke heatsink tetap optimal.

---

## Latihan & Evaluasi 2.3

1. Sebuah PC lab menyala (kipas berputar, lampu power hidup), tetapi layar monitor tetap hitam (*No Signal*). Sebutkan **3 langkah pemeriksaan berurutan** yang akan kamu lakukan!
2. Apa fungsi **baterai CMOS (`CR2032`)** pada motherboard?
3. Mengapa debu tebal yang menumpuk pada heatsink CPU dapat menyebabkan komputer tiba-tiba mati sendiri saat dipakai?
