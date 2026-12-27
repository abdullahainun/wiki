# 2.2 MikroTik Hotspot & Manajemen User

> **Target Belajar**: Mampu membangun layanan **MikroTik Hotspot** (Captive Portal) untuk Wi-Fi sekolah/tamu, mengatur **User Profile** (batas bandwidth & jumlah perangkat), serta menggunakan **Walled Garden**.

## Apa itu MikroTik Hotspot?

**Hotspot (*Captive Portal*)** mewajibkan setiap pengguna yang terhubung ke Wi-Fi sekolah untuk **login melalui halaman web** (memasukkan username & password / kode voucher) sebelum diberikan akses ke internet. Fitur ini juga merupakan materi langganan **UKK TJKT**!

## Langkah Konfigurasi Hotspot di Winbox / CLI

### 1. Jalankan Hotspot Setup
- **Winbox**: `IP → Hotspot → tab Servers` → klik **Hotspot Setup**
  1. Pilih Interface Hotspot (misal `wlan1` atau `ether3-hotspot` yang sudah diberi IP `192.168.30.1/24`).
  2. Ikuti wizard: Local Address → Address Pool (`192.168.30.10-192.168.30.100`) → SSL Certificate (`none`) → SMTP (`0.0.0.0`) → DNS Server (`8.8.8.8`) → **DNS Name**: `hotspot.smkm.local` → buat user admin awal.

### 2. Membuat User Profile (Batas Kecepatan & Shared Users)
Kita bisa membedakan jatah kecepatan untuk **Guru** dan **Siswa**:
- **Winbox**: `IP → Hotspot → tab User Profiles` → klik **`+`**.
- **CLI**:
  ```routeros
  # Profil Guru: maks 10M/20M, 1 akun bisa dipakai 3 perangkat
  /ip hotspot user profile add name=prof-guru rate-limit=10M/20M shared-users=3

  # Profil Siswa: maks 2M/5M, 1 akun hanya 1 perangkat
  /ip hotspot user profile add name=prof-siswa rate-limit=2M/5M shared-users=1
  ```

### 3. Membuat Akun Pengguna Hotspot
```routeros
/ip hotspot user add name=guru01 password=GuruPass profile=prof-guru
/ip hotspot user add name=siswa01 password=SiswaPass profile=prof-siswa
```

### 4. Walled Garden (Bypass Login untuk Situs Sekolah)
**Walled Garden** mengizinkan pengguna membuka situs tertentu (misalnya web e-learning sekolah `smkm.sch.id`) **meski belum login Hotspot**:
```routeros
/ip hotspot walled-garden add dst-host=*smkm.sch.id action=allow
```

---

## Latihan & Evaluasi 2.2

1. Apa fungsi fitur **`shared-users`** pada *Hotspot User Profile*?
2. Kapan kita menggunakan **Walled Garden** pada jaringan Wi-Fi sekolah?
3. **(Praktikum)** Bangun Hotspot dengan DNS Name `wifi.smkm.local`, buat 2 profil (`guru` `5M/10M` dan `siswa` `1M/2M`), buat masing-masing 1 user, lalu uji login dari browser klien!
