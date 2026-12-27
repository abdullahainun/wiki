# 3.2 Instalasi OS (Windows & Linux di VM)

> **Target Belajar**: Memahami manfaat **VirtualBox** untuk latihan instalasi OS tanpa risiko merusak komputer utama, serta mampu menyelesaikan instalasi **Ubuntu / Windows** lengkap dengan driver dasar.

## Kenapa Praktik Instalasi Menggunakan VirtualBox?

Menginstal ulang OS langsung di hard disk utama berisiko menghapus data penting jika salah pilih partisi. Dengan **Oracle VirtualBox**, kita membuat komputer virtual (*Virtual Machine*) di dalam komputer asli—bebas mencoba partisi, instalasi ulang, hingga membuat **Snapshot** (titik simpan).

## Langkah Instalasi OS di VirtualBox

```mermaid
flowchart LR
    V1["1. Buat VM Baru (RAM & Virtual Disk)"] --> V2["2. Pasang File ISO di Optical Drive"]
    V2 --> V3["3. Booting & Pilih Bahasa/Keyboard"]
    V3 --> V4["4. Atur Partisi Disk & Akun User"]
    V4 --> V5["5. Proses Instalasi & Reboot"]
    V5 --> V6["6. Pasang Guest Additions / Driver & Update"]
```

### Checklist Praktik Instalasi Ubuntu Desktop di VirtualBox
1. **Alokasi Resource**: RAM minimal **2048–4096 MB**, CPU **2 Core**, Hard Disk Virtual (**VDI**, *Dynamically Allocated*) minimal **25 GB**.
2. **Mount ISO**: Masuk `Settings → Storage → Empty (CD Icon)` → pilih file ISO Ubuntu Desktop.
3. **Proses Instalasi**:
   - Pilih bahasa (English / Indonesia) dan layout keyboard (`US`).
   - Pilih **Erase disk and install Ubuntu** *(aman karena ini hanya virtual disk 25 GB di dalam VM!)*.
   - Pilih zona waktu **Jakarta (WIB)**.
   - Isi **Nama**, **Hostname** (misal `pc-kelas10`), **Username**, dan **Password**.
4. **Pasca-Instalasi**:
   - Setelah selesai & restart, pastikan file ISO dilepas (*eject*) agar tidak masuk installer lagi.
   - Pasang **VirtualBox Guest Additions** agar resolusi layar otomatis penuh (*full-screen*) dan *copy-paste* lancar.

> **Tips Penting (Snapshot)**: Begitu instalasi OS bersih selesai, klik menu **Snapshots → Take** di VirtualBox! Jika suatu hari praktikum mengalami error parah, kamu bisa mengembalikan kondisi OS ke keadaan bersih hanya dalam 3 detik.

---

## Latihan & Evaluasi 3.2

1. Apa fungsi fitur **Snapshot** pada VirtualBox saat digunakan untuk praktikum di laboratorium?
2. Mengapa setelah proses instalasi OS selesai dan komputer restart, media instalasi (USB / file ISO) perlu dilepas atau urutan *Boot Priority* dikembalikan ke SSD/HDD?
3. **(Praktikum Lab)** Buat 1 Virtual Machine di VirtualBox, selesaikan instalasi **Ubuntu Desktop** (atau Windows), lalu ambil 1 **Snapshot** bernama `Fresh-Install`.
