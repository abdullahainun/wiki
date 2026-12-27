# 2.1 Bedah Skenario UKK: MikroTik Router & Hotspot

> **Target Belajar**: Menguasai urutan pengerjaan tercepat dan paling minim error untuk paket soal **UKK MikroTik** (Gateway + VLAN + Hotspot + NTP + Firewall + Bandwidth).

## Urutan Eksekusi Emas UKK MikroTik (Anti-Bingung!)

Saat ujian berbatas waktu, kerjakan konfigurasi secara **berurutan dari bawah ke atas** dan verifikasi di setiap tahap:

1. **Reset & Identitas**
   - `System → Reset Configuration (No Default)`
   - Set **Identity** sesuai nomor peserta (misal `UKK-01-Budi`), atur **Timezone `Asia/Jakarta`**, dan aktifkan **NTP Client** (`id.pool.ntp.org`) agar jam akurat untuk aturan jadwal firewall/hotspot.
2. **Koneksi WAN & Internet Router**
   - `IP → DHCP Client` pada `ether1` → uji `ping 8.8.8.8` & `ping google.com`.
   - `IP → DNS` → centang **Allow Remote Requests**.
   - `IP → Firewall → NAT` → `chain=srcnat`, `out-interface=ether1`, `action=masquerade`.
3. **Jaringan LAN / VLAN & DHCP**
   - Buat interface VLAN (jika diminta soal, misal `vlan10-siswa` & `vlan20-guru`).
   - Pasang **IP Address** pada tiap interface LAN/VLAN.
   - Jalankan **DHCP Setup** sesuai range IP yang diminta soal.
4. **Layanan Hotspot (WLAN / Port Hotspot)**
   - Aktifkan `wlan1` (`mode=ap-bridge`, atur SSID & password/open sesuai soal).
   - Pasang IP Address di `wlan1`, jalankan **Hotspot Setup**, atur **DNS Name**, buat **User Profile** & **User** sesuai soal (termasuk *rate-limit*).
5. **Firewall Filter & Manajemen Bandwidth**
   - Pasang aturan blokir `ping` ke router, blokir situs (via Address List / Web Proxy), atau blokir akses antar-VLAN sesuai soal.
   - Pasang **Simple Queue** (perhatikan urutan rule & matikan FastTrack jika aktif).
6. **Pengujian Menyeluruh & Export**
   - Uji dari PC kabel (LAN) dan HP/Laptop (Hotspot Wi-Fi).
   - Simpan `/export file=ukk-mikrotik-final`.
