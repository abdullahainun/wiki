# 4.5 Multi-Layanan dengan Docker Compose

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami manfaat **Docker Compose**, mampu menulis file `docker-compose.yml` untuk menjalankan beberapa container yang saling terhubung (misalnya Web + Database), serta mengelola siklus hidupnya dengan satu perintah.

## Mengapa Menggunakan Docker Compose?

Menjalankan 1 container dengan `docker run` masih mudah. Namun di dunia nyata, satu aplikasi biasanya terdiri dari beberapa layanan sekaligus (misalnya **WordPress + MySQL**, atau **Aplikasi Web + Database + Monitoring**). Mengetik perintah `docker run` panjang dengan banyak flag `-e`, `-v`, `-p`, dan `--network` setiap kali sangat rawan salah.

**Docker Compose** memungkinkan kita mendefinisikan **seluruh layanan, jaringan, dan volume dalam satu file teks `docker-compose.yml`**, lalu menyalakan atau mematikan semuanya hanya dengan satu perintah!

## Contoh Nyata: Menjalankan WordPress + MariaDB dalam 1 Menit

Bayangkan betapa panjangnya instalasi manual PHP, Apache/Nginx, MariaDB, dan WordPress. Dengan Docker Compose, cukup siapkan folder proyek:

```bash
mkdir -p ~/portal-wp && cd ~/portal-wp
```

### Langkah 1: Buat File `.env` (Simpan Password Secara Terpisah)
```bash
cat << 'EOF' > .env
DB_ROOT_PASSWORD=RahasiaRoot123!
DB_NAME=db_smkm
DB_USER=wp_user
DB_PASSWORD=RahasiaWP123!
EOF
```

### Langkah 2: Buat File `docker-compose.yml`
```yaml
services:
  db:
    image: mariadb:11
    container_name: smkm-db
    restart: unless-stopped
    environment:
      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}
      MARIADB_DATABASE: ${DB_NAME}
      MARIADB_USER: ${DB_USER}
      MARIADB_PASSWORD: ${DB_PASSWORD}
    volumes:
      - db_data:/var/lib/mysql

  wordpress:
    image: wordpress:latest
    container_name: smkm-web
    restart: unless-stopped
    depends_on:
      - db
    ports:
      - "8081:80"
    environment:
      WORDPRESS_DB_HOST: db:3306
      WORDPRESS_DB_NAME: ${DB_NAME}
      WORDPRESS_DB_USER: ${DB_USER}
      WORDPRESS_DB_PASSWORD: ${DB_PASSWORD}
    volumes:
      - wp_data:/var/www/html

volumes:
  db_data:
  wp_data:
```

> **Perhatikan**: Container `wordpress` cukup memanggil database dengan nama host `db:3306`—Docker Compose otomatis membuatkan jaringan internal (*bridge network*) dan DNS internal antar-container!

### Langkah 3: Jalankan & Kelola dengan `docker compose`
```bash
# Menyalakan semua layanan di background (-d)
docker compose up -d

# Melihat status semua container dalam proyek ini
docker compose ps

# Melihat log secara real-time (Ctrl+C untuk keluar)
docker compose logs -f

# Menghentikan & menghapus container (data di volumes tetap aman!)
docker compose down

# Menghentikan sekaligus menghapus seluruh volume data (reset total)
docker compose down -v
```

Sekarang buka `http://192.168.56.10:8081` di browser klien (jangan lupa buka port `8081/tcp` di UFW jika firewall aktif)—halaman instalasi **WordPress** siap digunakan!

---

## Latihan & Evaluasi 4.5

### A. Pertanyaan Pemahaman
1. Apa kelebihan `docker compose up -d` dibandingkan menjalankan beberapa perintah `docker run` secara manual?
2. Mengapa password database sebaiknya dipisahkan ke dalam file `.env` dan tidak ditulis langsung (*hardcoded*) di `docker-compose.yml`?
3. Apa perbedaan antara `docker compose down` dan `docker compose down -v`?

### B. Tugas Praktikum
1. Buat folder `~/lab-compose` berisi `docker-compose.yml` sederhana untuk menjalankan **Nginx** di port `8082` yang menayangkan folder `./html` milikmu.
2. Jalankan dengan `docker compose up -d`, uji dari browser/curl, lalu matikan dengan `docker compose down`.
3. *(Tantangan)* Jalankan stack **WordPress + MariaDB** seperti contoh di atas pada port `8081` hingga halaman setup WordPress muncul di browser.
