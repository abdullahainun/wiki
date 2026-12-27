# 2.2 Perakitan PC & Pengaturan BIOS/UEFI

> **Target Belajar**: Mampu merakit komputer desktop langkah demi langkah sesuai K3LH, memasang kabel power & *front-panel* dengan benar, serta mengonfigurasi **BIOS/UEFI**.

## Urutan Aman Perakitan PC Desktop

```mermaid
flowchart LR
    S1["1. Siapkan Meja & ESD"] --> S2["2. Pasang CPU, Fan, RAM di Motherboard"]
    S2 --> S3["3. Pasang I/O Shield & Motherboard ke Casing"]
    S3 --> S4["4. Pasang PSU & Storage (SSD/HDD)"]
    S4 --> S5["5. Hubungkan Kabel Power & Front Panel"]
    S5 --> S6["6. Uji Nyala & Cek BIOS/UEFI"]
```

### Poin Kritis Saat Merakit
1. **CPU & Heatsink**: Cocokkan tanda **segitiga emas** di sudut CPU dengan socket motherboard. Jangan pernah menekan paksa CPU! Pastikan kipas CPU tercolok ke header **`CPU_FAN`**.
2. **RAM**: Buka tuas pengunci slot, sejajarkan lekukan (*notch*) pin RAM, lalu tekan merata di kedua ujung hingga berbunyi *"klik"*.
3. **Kabel Power PSU**:
   - **24-pin ATX** → daya utama Motherboard.
   - **4/8-pin EPS (`CPU`)** → daya khusus prosesor di dekat socket CPU (sering terlupa!).
   - **SATA Power** → untuk SSD/HDD SATA.
4. **Kabel Front Panel** (`F_PANEL`): Pasang pin `POWER SW`, `RESET SW`, `HDD LED`, dan `POWER LED` sesuai peta pin di buku manual/cetak PCB motherboard.

## Mengenal & Mengatur BIOS / UEFI

**UEFI** (*Unified Extensible Firmware Interface*, penerus **BIOS** klasik) adalah firmware yang tersimpan di chip motherboard untuk menginisialisasi hardware saat komputer pertama kali dinyalakan.

- **Cara Masuk BIOS/UEFI**: Tekan tombol **`Del`**, **`F2`**, atau **`F10`** berulang kali sesaat setelah tombol Power ditekan (tergantung merk motherboard/laptop).
- **Menu Penting yang Wajib Dicek Setelah Merakit**:
  1. **System Info / Main**: Pastikan **CPU**, **total kapasitas RAM**, dan **SSD/HDD** terbaca dengan benar.
  2. **Hardware Monitor / Health**: Cek suhu CPU (normal saat idle: 35°C–50°C) dan pastikan putaran kipas (`CPU_FAN RPM`) terbaca.
  3. **Boot Priority / Boot Order**: Atur urutan media booting (misalnya letakkan **USB Flashdisk** di urutan pertama saat akan menginstal Sistem Operasi).
  4. **Virtualization (`Intel VT-x` / `AMD-V`)**: Pastikan **Enabled** agar nanti bisa menjalankan VirtualBox / VM di Semester 1–4!
  5. **Save & Exit (`F10`)**: Simpan perubahan dan restart.

---

## Latihan & Evaluasi 2.2

1. Apa akibatnya jika kabel daya **4/8-pin CPU** lupa dipasang padahal kabel 24-pin ATX sudah terpasang?
2. Mengapa fitur **Intel VT-x / AMD-V** di BIOS/UEFI sangat penting diaktifkan pada komputer lab TJKT?
3. **(Praktikum Lab)** Lakukan bongkar-pasang 1 unit PC lab secara berkelompok sesuai SOP K3LH, nyalakan hingga masuk **BIOS/UEFI**, lalu catat spesifikasi CPU, RAM, suhu, dan penyimpanan yang terdeteksi.
