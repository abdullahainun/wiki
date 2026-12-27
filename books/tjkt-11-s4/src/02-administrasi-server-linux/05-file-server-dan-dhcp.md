# 2.5 File Server (Samba) & DHCP Server

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu membangun **File Server** lintas sistem operasi (Linux ↔ Windows) menggunakan **Samba**, serta memahami dan mengonfigurasi **DHCP Server** untuk membagikan alamat IP otomatis pada jaringan lab.

---

## Bagian A: File Server dengan Samba

**Samba** mengimplementasikan protokol **SMB/CIFS** yang digunakan oleh Windows File Sharing. Dengan Samba, folder di server Linux dapat diakses langsung melalui **Windows File Explorer** (`\\192.168.56.10\materi`) maupun file manager di Linux/macOS.

### Langkah 1: Instalasi Samba & Buka Firewall
```bash
sudo apt update
sudo apt install -y samba

# Izinkan layanan Samba di UFW
sudo ufw allow Samba
```

### Langkah 2: Siapkan Folder Bersama & User Samba
```bash
# Buat folder bersama
sudo mkdir -p /srv/samba/materi-tkj

# Buat user khusus untuk akses Samba (tanpa perlu login shell)
sudo useradd -M -s /sbin/nologin siswa1
sudo smbpasswd -a siswa1      # masukkan password Samba untuk siswa1

# Atur kepemilikan & hak akses folder
sudo chown -R siswa1:siswa1 /srv/samba/materi-tkj
sudo chmod 770 /srv/samba/materi-tkj
```

### Langkah 3: Konfigurasi `/etc/samba/smb.conf`
Backup dulu file asli, lalu tambahkan blok *share* baru di bagian paling bawah:

```bash
sudo cp /etc/samba/smb.conf /etc/samba/smb.conf.bak
sudo nano /etc/samba/smb.conf
```

Tambahkan di bagian akhir file:
```ini
[materi-tkj]
   comment = Folder Materi Kelas 11 TJKT SMK Maskumambang
   path = /srv/samba/materi-tkj
   browseable = yes
   read only = no
   guest ok = no
   valid users = siswa1
   create mask = 0660
   directory mask = 0770
```

### Langkah 4: Validasi & Restart Samba
```bash
# Validasi sintaks smb.conf
testparm

# Restart dan aktifkan layanan smbd
sudo systemctl enable --now smbd
sudo systemctl restart smbd
```

### Langkah 5: Pengujian dari Klien
- **Dari Windows**: Buka File Explorer (`Win + E`), ketik di address bar:
  ```text
  \\192.168.56.10\materi-tkj
  ```
  Masukkan username `siswa1` dan password Samba yang tadi dibuat, lalu coba buat/salin file di dalamnya.
- **Dari Linux**: Bisa diuji lewat terminal dengan `smbclient`:
  ```bash
  smbclient //192.168.56.10/materi-tkj -U siswa1
  ```

---

## Bagian B: DHCP Server (`isc-dhcp-server`)

**DHCP (*Dynamic Host Configuration Protocol*)** membagikan alamat IP, subnet mask, gateway, dan alamat DNS server secara otomatis kepada seluruh klien yang terhubung ke jaringan lokal.

> **Peringatan Penting di Lab**: Jalankan DHCP Server **hanya pada jaringan internal / Host-Only VM** (jangan aktifkan di jaringan LAN sekolah yang sudah punya router DHCP, agar tidak terjadi *DHCP conflict*!). Jika memakai VirtualBox Host-Only Adapter, pastikan fitur DHCP bawaan VirtualBox pada adapter tersebut sudah dimatikan terlebih dahulu.

### Langkah 1: Instalasi `isc-dhcp-server`
```bash
sudo apt install -y isc-dhcp-server
```

### Langkah 2: Tentukan Interface Pendengar (Listening Interface)
Edit file `/etc/default/isc-dhcp-server`:
```bash
sudo nano /etc/default/isc-dhcp-server
```
Isi bagian `INTERFACESv4` dengan interface LAN milikmu (misal `enp0s8`):
```text
INTERFACESv4="enp0s8"
```

### Langkah 3: Konfigurasi Range IP di `/etc/dhcp/dhcpd.conf`
```bash
sudo cp /etc/dhcp/dhcpd.conf /etc/dhcp/dhcpd.conf.bak
sudo nano /etc/dhcp/dhcpd.conf
```

Tambahkan blok subnet berikut:
```text
authoritative;

subnet 192.168.56.0 netmask 255.255.255.0 {
    range 192.168.56.50 192.168.56.100;
    option routers 192.168.56.10;
    option domain-name-servers 192.168.56.10, 8.8.8.8;
    option domain-name "smkm.local";
    default-lease-time 600;
    max-lease-time 7200;
}
```

### Langkah 4: Validasi, Jalankan, & Cek Lease
```bash
# Uji sintaks konfigurasi DHCP
sudo dhcpd -t -cf /etc/dhcp/dhcpd.conf

# Jalankan layanan
sudo systemctl enable --now isc-dhcp-server
sudo systemctl status isc-dhcp-server

# Lihat daftar klien yang sudah mendapatkan IP
cat /var/lib/dhcp/dhcpd.leases
```

---

## Latihan & Evaluasi 2.5

### A. Pertanyaan Pemahaman
1. Apa perbedaan antara `useradd` dan `smbpasswd -a` saat menyiapkan pengguna Samba?
2. Mengapa sangat berbahaya mengaktifkan DHCP Server baru secara sembarangan di jaringan LAN sekolah yang sudah berjalan?
3. Pada konfigurasi `dhcpd.conf` di atas, berapa jumlah maksimal alamat IP yang bisa dibagikan kepada klien dari `range 192.168.56.50 192.168.56.100`?

### B. Tugas Praktikum
1. Buat dua folder Samba:
   - `[publik]` (`/srv/samba/publik`) yang bersifat **read-only** dan bisa diakses semua orang (`guest ok = yes`).
   - `[tugas-tkj]` (`/srv/samba/tugas-tkj`) yang **hanya** bisa ditulis oleh user `siswa1`.
2. Uji akses kedua folder tersebut dari Windows Explorer atau `smbclient` dan buktikan bahwa `[publik]` tidak bisa dimodifikasi, sedangkan `[tugas-tkj]` bisa untuk upload file.
