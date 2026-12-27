# 2.3 Simulasi Ujian Akhir UKK Terpadu

> **Durasi Simulasi**: 4–6 Jam | **Sifat**: Praktik Mandiri Individu | **Target**: Mengintegrasikan **Router MikroTik** + **Ubuntu Server** + **Klien** dalam satu topologi utuh.

## Topologi Simulasi UKK SMK Maskumambang

```mermaid
flowchart TB
    ISP(("Internet / ISP")) ---|"ether1 (WAN)"| R1["MikroTik Router (UKK-R1)"]
    R1 ---|"ether2 — LAN Siswa (192.168.10.1/24)"| PC["PC Klien Siswa (DHCP)"]
    R1 ---|"ether3 — LAN Server (192.168.20.1/24)"| SRV["Ubuntu Server (192.168.20.10/24)"]
    R1 ---|"wlan1 — Hotspot (192.168.30.1/24)"| HP["HP / Laptop Wi-Fi (Hotspot)"]
```

## Spesifikasi Soal Ujian

### Bagian A: Router MikroTik (`UKK-R1`)
1. Identity: `UKK-<NoAbsen>-<Nama>`, Timezone `Asia/Jakarta`, NAT Masquerade ke `ether1`.
2. `ether2` (`192.168.10.1/24`): DHCP Server pool `.10`–`.50`, DNS diarahkan ke Ubuntu Server (`192.168.20.10`) dan cadangan `8.8.8.8`.
3. `ether3` (`192.168.20.1/24`): Jaringan Server statis.
4. `wlan1` (`192.168.30.1/24`): Hotspot dengan DNS Name `wifi.smkm.local`, 2 user (`guru` `5M/10M`, `siswa` `1M/2M`).
5. **Firewall**:
   - Blokir akses `ping` ke router dari `192.168.10.0/24`.
   - Izinkan `192.168.10.0/24` mengakses **hanya port `53` (DNS), `80` (HTTP), dan `443` (HTTPS)** ke Server `192.168.20.10`, dan blokir port `22` (SSH) dari segmen Siswa ke Server.
6. **Bandwidth**: Batasi `192.168.10.0/24` maksimal `3M/5M` dengan Simple Queue.

### Bagian B: Ubuntu Server (`192.168.20.10/24`, Gateway `192.168.20.1`)
1. IP Statis via `netplan`, OpenSSH aktif (`PermitRootLogin no`), `ufw` aktif.
2. **DNS Bind9**: Domain `ukk.smkm.local` (forward & reverse) mengarah ke `192.168.20.10`, forwarder ke `8.8.8.8`.
3. **Web Server Nginx**: Melayani `http://ukk.smkm.local` dan `https://ukk.smkm.local` (Self-Signed TLS) yang menampilkan halaman biodata peserta ujian.
4. **Backup Otomatis**: Script Bash + jadwal `cron` harian untuk mengarsipkan `/var/www/ukk.smkm.local`.

## Rubrik Penilaian Asesor

| Komponen Uji | Bobot | Status Lulus Minimum |
| :--- | :---: | :--- |
| **Gateway, NAT, & DHCP MikroTik** | 20% | Klien LAN & Server bisa mengakses internet |
| **Hotspot & Manajemen Bandwidth** | 20% | Login portal muncul, limit kecepatan sesuai profil |
| **Firewall Filter (Proteksi & Isolasi)** | 15% | Aturan blokir ping & SSH dari siswa terbukti bekerja |
| **Ubuntu Server: Netplan, SSH, & UFW** | 15% | IP statis persisten, UFW aktif hanya pada port yang dibutuhkan |
| **DNS Bind9 & Nginx HTTPS** | 20% | `https://ukk.smkm.local` terbuka normal dari PC Klien Siswa |
| **Backup Script/Cron & Kerapian K3LH** | 10% | Script berjalan sukses, jadwal cron valid, area kerja bersih |
| **Total** | **100%** | **Batas Kompeten (KKM): ≥ 75%** |
