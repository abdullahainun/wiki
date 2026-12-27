# 2.3 Web Server (Nginx) & Virtual Host

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu memasang **Nginx Web Server**, memahami struktur direktorinya, membuat halaman web statis, serta mengonfigurasi **Virtual Host (Server Block)** agar satu server bisa melayani banyak domain sekaligus.

## Apa itu Web Server & Nginx?

**Web Server** adalah layanan yang menerima permintaan HTTP/HTTPS dari browser (port `80` / `443`) lalu mengirimkan halaman web (HTML, CSS, gambar, atau hasil aplikasi backend) sebagai respons.

**Nginx** (*dibaca: Engine-X*) adalah salah satu web server paling populer di dunia karena sangat ringan, cepat, dan mampu menangani ribuan koneksi bersamaan.

## Instalasi & Uji Coba Awal

```bash
# 1. Pasang Nginx
sudo apt update
sudo apt install -y nginx

# 2. Izinkan lalu lintas HTTP di firewall UFW
sudo ufw allow 'Nginx HTTP'

# 3. Pastikan layanan berjalan
sudo systemctl enable --now nginx
systemctl status nginx
```

Uji dari terminal server atau buka `http://192.168.56.10` di browser klien:
```bash
curl -I http://localhost
```
Jika muncul `HTTP/1.1 200 OK`, maka Nginx sudah berjalan dengan baik!

## Struktur Penting Nginx di Ubuntu

| Lokasi | Fungsi |
| :--- | :--- |
| `/etc/nginx/nginx.conf` | File konfigurasi utama Nginx |
| `/etc/nginx/sites-available/` | Tempat menyimpan semua file konfigurasi Virtual Host (Server Block) |
| `/etc/nginx/sites-enabled/` | *Symbolic link* menuju konfigurasi di `sites-available/` yang sedang **aktif** |
| `/var/www/` | Lokasi default penyimpanan file website (*document root*) |
| `/var/log/nginx/access.log` | Catatan setiap kunjungan/permintaan ke website |
| `/var/log/nginx/error.log` | Catatan pesan error Nginx (penting untuk *troubleshooting*) |

## Membuat Virtual Host (Server Block)

Dengan **Virtual Host**, satu server dengan satu alamat IP (`192.168.56.10`) dapat melayani banyak situs berbeda, misalnya `smkm.local` dan `portal.smkm.local`.

```mermaid
flowchart LR
    BR["Browser Klien"] -->|"HTTP Port 80 (192.168.56.10)"| NGX["Nginx Server"]
    NGX -->|"Host: smkm.local"| R1["/var/www/smkm.local/html"]
    NGX -->|"Host: portal.smkm.local"| R2["/var/www/portal.smkm.local/html"]
```

### Langkah 1: Siapkan Direktori & Halaman Website
```bash
sudo mkdir -p /var/www/smkm.local/html
sudo chown -R $USER:$USER /var/www/smkm.local/html
```

Buat file `index.html`:
```bash
cat << 'EOF' > /var/www/smkm.local/html/index.html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>SMK Maskumambang — Lab Server</title>
</head>
<body>
  <h1>Selamat Datang di Server SMK Maskumambang!</h1>
  <p>Halaman ini dilayani oleh Nginx Virtual Host (<code>smkm.local</code>).</p>
</body>
</html>
EOF
```

### Langkah 2: Buat File Konfigurasi Server Block
```bash
sudo nano /etc/nginx/sites-available/smkm.local
```

Isi dengan konfigurasi berikut:
```nginx
server {
    listen 80;
    listen [::]:80;

    server_name smkm.local www.smkm.local;

    root /var/www/smkm.local/html;
    index index.html index.htm;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

### Langkah 3: Aktifkan Konfigurasi & Validasi
```bash
# Buat symbolic link ke sites-enabled
sudo ln -s /etc/nginx/sites-available/smkm.local /etc/nginx/sites-enabled/

# Wajib! Uji sintaks konfigurasi sebelum reload
sudo nginx -t

# Jika muncul 'syntax is ok' dan 'test is successful', reload Nginx
sudo systemctl reload nginx
```

### Langkah 4: Pengujian Sementara (Sebelum DNS Server Siap)
Kita bisa menguji Virtual Host menggunakan `curl` dengan header `Host`:
```bash
curl -H "Host: smkm.local" http://192.168.56.10
```
Atau tambahkan baris berikut di file `hosts` komputer klien (`/etc/hosts` di Linux, atau `C:\Windows\System32\drivers\etc\hosts` di Windows):
```text
192.168.56.10   smkm.local www.smkm.local
```
Lalu buka `http://smkm.local` di browser! *(Pada Bab 2.4, kita akan mengganti cara manual ini dengan DNS Server sungguhan.)*

---

## Latihan & Evaluasi 2.3

### A. Pertanyaan Pemahaman
1. Apa perbedaan antara folder `/etc/nginx/sites-available/` dan `/etc/nginx/sites-enabled/`?
2. Mengapa kita selalu menjalankan `sudo nginx -t` sebelum `sudo systemctl reload nginx`?
3. File log mana yang harus diperiksa pertama kali jika browser menampilkan error `403 Forbidden` atau `500 Internal Server Error`?

### B. Tugas Praktikum
1. Buat Virtual Host pertama untuk domain `smkm.local` seperti contoh di atas.
2. Buat Virtual Host **kedua** pada server yang sama untuk domain `portal.smkm.local` dengan *document root* di `/var/www/portal.smkm.local/html` dan isi halaman yang berbeda (misal: *"Portal Siswa Kelas 11 TJKT"*).
3. Verifikasi kedua domain tersebut menghasilkan halaman yang berbeda menggunakan `curl -H "Host: ..." http://localhost`.
