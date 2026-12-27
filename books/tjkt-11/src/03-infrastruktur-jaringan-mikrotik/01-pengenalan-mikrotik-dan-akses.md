# 3.1 Pengenalan MikroTik & Akses Awal

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami peran router dan MikroTik RouterOS, cara mengaksesnya lewat Winbox/CLI, mereset konfigurasi bawaan, mengamankan akun admin, serta melakukan *backup* dan *export* konfigurasi.

## Peran Router dalam Jaringan

Jika **Switch** bertugas menghubungkan perangkat di dalam **satu jaringan (subnet) yang sama**, maka **Router** bertugas menghubungkan **dua atau lebih jaringan yang berbeda** (misalnya jaringan LAN sekolah `192.168.10.0/24` menuju jaringan internet/ISP) dan menentukan jalur (*routing*) terbaik bagi setiap paket data.

**MikroTik RouterOS** adalah sistem operasi berbasis kernel Linux yang dirancang khusus untuk mengubah perangkat keras (RouterBoard maupun PC/VM) menjadi router berfitur lengkap: routing, firewall, NAT, hotspot, VPN, hingga manajemen bandwidth.

## Cara Mengakses MikroTik

| Metode | Port / Protokol | Keterangan |
| :--- | :--- | :--- |
| **Winbox** *(paling populer)* | TCP `8291` / MAC Address | Aplikasi GUI ringan; bisa terhubung lewat **MAC Address** meski router belum punya IP |
| **SSH / Terminal** | TCP `22` | Akses baris perintah (CLI) terenkripsi, cocok untuk otomasi & remote |
| **WebFig** | TCP `80` / `443` | Antarmuka web langsung lewat browser |
| **Console / Serial** | Kabel Console / VM Console | Akses langsung saat jaringan bermasalah |

## Langkah Persiapan Awal Router

### 1. Reset Konfigurasi Bawaan (Clean Start)
Saat memulai praktikum lab dari nol, biasanya kita menghapus konfigurasi default agar semua pengaturan kita bangun sendiri:
- **Winbox**: `System → Reset Configuration` → centang **No Default Configuration** → klik **Reset Configuration**.
- **CLI**:
  ```routeros
  /system reset-configuration no-defaults=yes skip-backup=yes
  ```

### 2. Mengatur Identity (Nama Router) & Waktu (Clock)
Memberi nama router mencegah salah konfigurasi saat mengelola banyak perangkat:
- **Winbox**: `System → Identity`
- **CLI**:
  ```routeros
  /system identity set name="R1-SMKM"
  /system clock set time-zone-name=Asia/Jakarta
  ```

### 3. Mengamankan Akun Admin
Secara default, username bawaan MikroTik adalah `admin` dengan password kosong (atau tercetak di stiker RouterBoard baru). Segera ganti password atau buat user admin baru lalu nonaktifkan user `admin` bawaan!
- **Winbox**: `System → Users`
- **CLI**:
  ```routeros
  # Membuat user admin baru dengan hak akses penuh (full)
  /user add name=admin-tkj group=full password="PasswordKuat123!"

  # (Opsional setelah berhasil login pakai admin-tkj) Nonaktifkan user admin bawaan
  /user disable admin
  ```

### 4. Memberi Komentar pada Interface
Beri nama atau komentar pada interface agar tidak tertukar mana port WAN dan mana port LAN:
```routeros
/interface set ether1 comment="WAN-ISP"
/interface set ether2 comment="LAN-SISWA"
/interface set ether3 comment="LAN-SERVER"
```

## Backup vs Export Konfigurasi

MikroTik memiliki dua cara menyimpan konfigurasi yang berbeda fungsinya:

| Fitur | Format File | Sifat | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **Backup** | `.backup` (biner) | Menyimpan seluruh konfigurasi + user/password, hanya cocok di-restore ke **tipe perangkat yang sama** | Pemulihan cepat router yang sama |
| **Export** | `.rsc` (teks script) | Berisi daftar perintah CLI yang bisa dibaca/diedit manusia, bisa dipakai lintas perangkat | Dokumentasi, simpan di Git, migrasi router |

```routeros
# Membuat file backup biner
/system backup save name=backup-awal

# Membuat file export teks (.rsc)
/export file=config-awal
```

---

## Latihan & Evaluasi 3.1

1. Apa keunggulan akses **Winbox via MAC Address** dibandingkan akses via IP Address saat pertama kali mengonfigurasi router?
2. Jelaskan perbedaan utama antara `/system backup save` dan `/export file=...`.
3. Lakukan *reset configuration (no-defaults)* pada router lab/CHR-mu, ubah *identity* menjadi `R1-<namamu>`, atur zona waktu `Asia/Jakarta`, buat akun baru dengan grup `full`, lalu simpan hasil konfigurasinya dengan `/export file=init-lab`.
