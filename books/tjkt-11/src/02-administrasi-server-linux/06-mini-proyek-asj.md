# 2.6 Mini Proyek Terpadu ASJ

> **Tujuan Evaluasi**: Menguji kemampuan siswa **Kelas 11 TKJ/TJKT** dalam mengintegrasikan seluruh layanan Administrasi Server Linux (IP Statis, SSH, Firewall, DNS, Web Server, dan File Server) pada satu skenario nyata bergaya **Uji Kompetensi Keahlian (UKK)**.

## Skenario Proyek: Server Internal SMK Maskumambang

Sekolah meminta tim IT Kelas 11 TJKT untuk membangun sebuah **Ubuntu Server** lokal dengan domain **`smkm.sch.local`** yang menyediakan layanan terintegrasi bagi guru dan siswa di jaringan lab.

### Spesifikasi Teknis Wajib

| Komponen | Spesifikasi Target |
| :--- | :--- |
| **Hostname** | `srv-smkm` |
| **IP Statis LAN** | `192.168.56.10/24` (via `netplan`) |
| **Remote Access** | OpenSSH aktif, `PermitRootLogin no` |
| **Firewall (`ufw`)** | Status `active`, default `deny incoming`, hanya membuka port `OpenSSH`, `Nginx HTTP`, `Bind9`, dan `Samba` |
| **DNS Server (`Bind9`)** | Zona forward `smkm.sch.local` & reverse `56.168.192.in-addr.arpa` dengan record `www`, `portal`, dan `ns1` menunjuk ke `192.168.56.10` |
| **Web Server (`Nginx`)** | 2 Virtual Host aktif: <br>1. `http://smkm.sch.local` (Profil SMK Maskumambang)<br>2. `http://portal.smkm.sch.local` (Portal Materi Kelas 11 TJKT) |
| **File Server (`Samba`)** | Share `[bank-materi]` di `/srv/samba/bank-materi`, hanya dapat diakses & ditulis oleh user `siswa1` |

## Checklist Pengujian (Verifikasi Mandiri)

Jalankan seluruh pengujian berikut untuk memastikan tidak ada layanan yang terlewat:

```bash
# 1. Cek hostname & IP Statis
hostnamectl --static
ip -br a

# 2. Cek status seluruh service sekaligus
systemctl is-active ssh nginx bind9 smbd

# 3. Cek aturan firewall UFW
sudo ufw status numbered

# 4. Uji resolusi DNS (Forward & Reverse)
nslookup smkm.sch.local 192.168.56.10
nslookup portal.smkm.sch.local 192.168.56.10
nslookup 192.168.56.10 192.168.56.10

# 5. Uji kedua Virtual Host Web Server
curl -s http://smkm.sch.local | grep "<title>"
curl -s http://portal.smkm.sch.local | grep "<title>"
```

## Rubrik Penilaian

| Aspek Penilaian | Bobot | Indikator Keberhasilan |
| :--- | :---: | :--- |
| **IP Statis & Hostname** | 15% | Netplan valid, IP tetap setelah reboot, `ping` dari klien lancar |
| **SSH & Firewall UFW** | 20% | Login SSH normal, root login nonaktif, UFW aktif hanya di port yang diperlukan |
| **DNS Server (Bind9)** | 25% | `named-checkconf` & `named-checkzone` bersih, forward & reverse lookup sukses dari klien |
| **Web Server (Nginx)** | 25% | Kedua Virtual Host (`smkm.sch.local` & `portal.smkm.sch.local`) tampil berbeda di browser klien |
| **File Server (Samba)** | 15% | Share `[bank-materi]` bisa diakses dari klien dengan autentikasi `siswa1` dan bisa upload file |
| **Total** | **100%** | |

> **Dokumentasi Pengumpulan**: Buat laporan singkat berisi screenshot bukti hasil pengujian dari setiap poin rubrik di atas (terminal server + browser/Explorer klien).
