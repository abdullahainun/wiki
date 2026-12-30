# 4.1 Alamat IP, Port Listening, & Troubleshooting Dasar

> **Target Belajar**: Mampu memeriksa IP, routing, dan DNS di Linux; membaca port yang terbuka dengan `ss -tulpn`; membedakan bind lokal `127.0.0.1` vs publik `0.0.0.0`; serta menggunakan `curl`, `nc`, dan `ssh`.

## 1. Memeriksa IP, Routing, & DNS

Di Linux modern, perintah standar jaringan adalah `ip` (menggantikan `ifconfig` lama):

```bash
# Lihat ringkas semua interface dan IP-nya
ip -br a

# Lihat tabel routing (ke mana paket keluar & siapa default gateway)
ip route

# Lihat server DNS yang dipakai sistem
cat /etc/resolv.conf

# Tes konektivitas ke host lain (kirim 3 paket)
ping -c 3 192.168.54.1
```

## 2. Membaca Port Terbuka (`ss -tulpn`) — Wajib Kuasai!

Perintah **`sudo ss -tulpn`** adalah senjata paling penting saat audit keamanan jaringan di Linux:
- `-t`: TCP
- `-u`: UDP
- `-l`: hanya yang *listening* (membuka port menunggu koneksi)
- `-p`: tampilkan nama proses/PID pemilik port
- `-n`: tampilkan angka port (jangan ubah jadi nama layanan)

```bash
sudo ss -tulpn
```

### Perbedaan Kritis: `127.0.0.1` vs `0.0.0.0`

| Local Address:Port | Artinya | Contoh Aman / Berbahaya |
|---|---|---|
| `127.0.0.1:6379` | Hanya bisa diakses **dari dalam mesin itu sendiri** (localhost) | **Aman** untuk database internal (Redis, MySQL, Postgres) |
| `0.0.0.0:80` atau `[::]:80` | Bisa diakses **dari semua interface jaringan** (LAN/Internet) | **Normal** untuk web server publik (`nginx`), **berbahaya** untuk database tanpa proteksi |

> **Aturan Praktis**: Layanan internal seperti database (MySQL `3306`, PostgreSQL `5432`, Redis `6379`) **seharusnya bind ke `127.0.0.1`**, bukan `0.0.0.0`, kecuali memang dirancang diakses server lain melalui firewall ketat.

## 3. Alat Wajib Uji Layanan: `curl`, `nc`, & `ssh`

```bash
# Uji web server & lihat HTTP header (termasuk header Server: nginx/...)
curl -I http://127.0.0.1/
curl -s http://127.0.0.1/

# Uji apakah sebuah port TCP terbuka atau terhubung ke soal CTF TCP
nc -zv 192.168.54.26 8080
nc 192.168.54.26 32800

# Akses server jarak jauh via SSH & salin file via SCP
ssh ubuntu@192.168.54.27
scp file.txt ubuntu@192.168.54.27:/home/ubuntu/
```

---

## Latihan & Evaluasi 4.1

1. Jelaskan perbedaan antara layanan yang listen di `127.0.0.1:6379` dan `0.0.0.0:6379`!
2. Apa fungsi masing-masing huruf pada perintah `sudo ss -tulpn`?
3. **(Praktikum)** Jalankan `sudo ss -tulpn` di VM latihanmu, lalu identifikasi layanan apa yang listen di port `22` dan `80`.
