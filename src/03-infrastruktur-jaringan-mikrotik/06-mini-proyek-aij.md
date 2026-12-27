# 3.6 Mini Proyek Terpadu AIJ

> **Tujuan Evaluasi**: Menguji kemampuan siswa **Kelas 11 TKJ/TJKT** dalam merancang dan mengonfigurasi Router MikroTik secara utuh—menggabungkan Gateway/NAT, Multi-Subnet/VLAN, DHCP Server, Firewall Filter, serta Manajemen Bandwidth dalam satu skenario simulasi UKK.

## Skenario Proyek: Router Utama SMK Maskumambang

Sekolah membutuhkan sebuah **Router MikroTik (`R1-SMKM`)** yang menghubungkan jaringan internet ISP ke dua segmen jaringan berbeda: **Jaringan Guru/Server** dan **Jaringan Lab Siswa**, dengan kebijakan keamanan dan pembagian bandwidth yang jelas.

### Spesifikasi Teknis Wajib

| Komponen | Spesifikasi Target |
| :--- | :--- |
| **Identity & Keamanan** | Identity: `R1-SMKM`, Timezone: `Asia/Jakarta`, user admin baru dibuat dengan password kuat |
| **WAN (`ether1`)** | DHCP Client dari ISP, router berhasil `ping 8.8.8.8` & `ping google.com`, DNS `allow-remote-requests=yes` |
| **NAT** | `srcnat` + `masquerade` pada `out-interface=ether1` |
| **Segmen 1 — Guru/Server** | Interface `ether3` (atau `vlan10-guru`): IP `192.168.100.1/24`, DHCP Pool `192.168.100.10-192.168.100.50` |
| **Segmen 2 — Lab Siswa** | Interface `ether2` (atau `vlan20-siswa`): IP `192.168.200.1/24`, DHCP Pool `192.168.200.10-192.168.200.100` |
| **Firewall Filter** | 1. Proteksi router: blokir akses Winbox (`8291`) & SSH (`22`) dari segmen Siswa (`192.168.200.0/24`) dan blokir koneksi baru dari WAN (`ether1`).<br>2. Isolasi jaringan: blokir akses `forward` dari segmen Siswa (`192.168.200.0/24`) menuju segmen Guru/Server (`192.168.100.0/24`). |
| **Manajemen Bandwidth** | Parent-Child Simple Queue: `TOTAL-SMKM` (`10M/20M`) → `GURU` (`limit-at=5M/10M`, `max-limit=10M/20M`) & `SISWA` (`limit-at=2M/5M`, `max-limit=5M/10M`) |
| **Dokumentasi Config** | Simpan export konfigurasi akhir dengan perintah `/export file=ukk-aij-<namamu>` |

## Checklist Pengujian (Verifikasi Mandiri)

Lakukan pengujian berikut dari **Klien Siswa** (`192.168.200.x`) dan **Klien Guru** (`192.168.100.x`):

1. **Uji DHCP & Internet**:
   - Kedua klien mendapatkan IP otomatis sesuai segmen masing-masing.
   - Kedua klien dapat membuka website internet (`ping google.com` berhasil).
2. **Uji Firewall Isolasi & Proteksi Router**:
   - Dari **Klien Siswa**, `ping 192.168.100.x` (Klien Guru/Server) → **HARUS GAGAL (Request Timed Out)**.
   - Dari **Klien Siswa**, mencoba login Winbox/SSH ke `192.168.200.1` → **HARUS DITOLAK**.
   - Dari **Klien Guru**, login Winbox ke `192.168.100.1` → **HARUS BERHASIL**.
3. **Uji Manajemen Bandwidth**:
   - Jalankan tes kecepatan internet di **Klien Siswa** → kecepatan download tertahan di kisaran maksimal **10 Mbps** dan indikator Queue di Winbox berubah kuning/merah.
4. **Cek Konfigurasi Router**:
   ```routeros
   /ip address print
   /ip firewall nat print
   /ip firewall filter print stats
   /queue simple print
   ```

## Rubrik Penilaian

| Aspek Penilaian | Bobot | Indikator Keberhasilan |
| :--- | :---: | :--- |
| **Konfigurasi Dasar & Gateway/NAT** | 20% | Identity, user admin aman, WAN & NAT bekerja, kedua klien bisa internet |
| **Segmen Jaringan & DHCP Server** | 20% | Kedua segmen/VLAN aktif dan membagikan IP sesuai pool masing-masing |
| **Firewall Filter (Proteksi & Isolasi)** | 25% | Siswa terisolasi dari Guru & tidak bisa akses Winbox/SSH; counter paket bertambah saat diuji |
| **Manajemen Bandwidth (Simple Queue)** | 25% | Parent-Child Queue berjalan sesuai batas limit saat diuji speedtest |
| **Backup/Export & Dokumentasi** | 10% | File `.rsc` hasil `/export` rapi dan bukti screenshot pengujian lengkap |
| **Total** | **100%** | |

> **Bonus Tantangan (Integrasi Modul 2 + Modul 3)**: Hubungkan **Ubuntu Server (Modul 2)** ke segmen Server (`192.168.100.10`), lalu izinkan **hanya port HTTP (`80`) dan DNS (`53`)** dari segmen Siswa menuju `192.168.100.10` di atas aturan blokir isolasi agar siswa tetap bisa membuka `http://smkm.sch.local` tanpa bisa mengakses SSH/port lain di jaringan Server!
