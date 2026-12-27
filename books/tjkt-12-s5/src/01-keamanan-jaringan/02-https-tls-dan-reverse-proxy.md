# 1.2 HTTPS/TLS & Reverse Proxy Nginx

> **Target Belajar**: Memahami peran **Reverse Proxy** di depan aplikasi/container, mampu mengaktifkan **HTTPS** dengan sertifikat *Self-Signed* di jaringan lab, serta memahami penggunaan **Let's Encrypt (`certbot`)** untuk domain publik.

## Arsitektur Nginx sebagai Reverse Proxy + HTTPS

Di dunia produksi, aplikasi backend (misalnya Docker container di port `8080` atau aplikasi Node.js/Python di port `3000`) **tidak langsung diekspos ke internet**. Kita meletakkan **Nginx Reverse Proxy** di depan untuk menangani **HTTPS (port 443)** lalu meneruskan permintaan secara aman ke backend lokal:

```mermaid
flowchart LR
    BR["Browser Klien"] -->|"HTTPS :443 (Terenkripsi TLS)"| NGX["Nginx Reverse Proxy"]
    NGX -->|"HTTP Internal :8080 (localhost)"| APP["Aplikasi / Container Docker"]
```

## Praktik di Lab: Membuat Sertifikat SSL Self-Signed (OpenSSL)

Karena domain lab (`smkm.sch.local`) bersifat internal, kita buat sertifikat TLS lokal menggunakan `openssl`:

```bash
sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/ssl/private/smkm-selfsigned.key \
  -out /etc/ssl/certs/smkm-selfsigned.crt \
  -subj "/C=ID/ST=JawaTimur/L=Gresik/O=SMK Maskumambang/CN=smkm.sch.local"
```

## Konfigurasi Nginx HTTPS + Reverse Proxy

Edit `/etc/nginx/sites-available/smkm-https`:

```nginx
# 1. Alihkan otomatis semua akses HTTP (80) ke HTTPS (443)
server {
    listen 80;
    server_name smkm.sch.local;
    return 301 https://$host$request_uri;
}

# 2. Layani HTTPS (443) dan teruskan ke aplikasi lokal port 8080
server {
    listen 443 ssl;
    server_name smkm.sch.local;

    ssl_certificate     /etc/ssl/certs/smkm-selfsigned.crt;
    ssl_certificate_key /etc/ssl/private/smkm-selfsigned.key;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Aktifkan konfigurasi dan buka port HTTPS di firewall:
```bash
sudo ln -s /etc/nginx/sites-available/smkm-https /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo ufw allow 'Nginx Full'
```

> **Di Server Produksi (Domain Publik)**: Untuk domain asli di internet (seperti `smkm.sch.id`), kita tidak memakai *self-signed*, melainkan sertifikat **HTTPS gratis & dipercaya semua browser** dari **Let's Encrypt** cukup dengan perintah:
> ```bash
> sudo apt install -y certbot python3-certbot-nginx
> sudo certbot --nginx -d smkm.sch.id
> ```

---

## Latihan & Evaluasi 1.2

1. Apa keuntungan meletakkan **Nginx Reverse Proxy** di depan aplikasi/container dibandingkan langsung membuka port `8080` ke internet?
2. Mengapa browser menampilkan peringatan *"Your connection is not private"* saat membuka sertifikat *Self-Signed*, padahal lalu lintasnya sudah terenkripsi?
3. **(Praktikum)** Aktifkan HTTPS *self-signed* pada Nginx untuk meneruskan permintaan `https://smkm.sch.local` ke container Docker Nginx di `127.0.0.1:8080`, lalu uji dengan `curl -kI https://smkm.sch.local`.
