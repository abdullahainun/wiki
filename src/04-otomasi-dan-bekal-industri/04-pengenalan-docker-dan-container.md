# 4.4 Pengenalan Container & Docker

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami perbedaan **Virtual Machine (VM)** dan **Container**, konsep *Image* vs *Container*, serta mampu memasang dan menjalankan layanan server di dalam **Docker**.

## Virtual Machine vs Container (Docker)

Pada Modul 2, kita menggunakan **Virtual Machine (VirtualBox)** untuk menjalankan Ubuntu Server. VM sangat bagus, tetapi cukup berat karena setiap VM harus membawa **satu sistem operasi lengkap** beserta kernel-nya sendiri.

**Container (Docker)** mengambil pendekatan yang jauh lebih ringan: seluruh container **berbagi kernel Linux yang sama** dengan komputer host, namun tetap terisolasi satu sama lain (punya filesystem, proses, dan jaringan sendiri).

```text
   Virtual Machine (Berat)                 Container / Docker (Ringan)
+-----------+  +-----------+             +-----------+  +-----------+
|   App A   |  |   App B   |             |   App A   |  |   App B   |
|  Guest OS |  |  Guest OS |             |  Libs/Bin |  |  Libs/Bin |
+-----------+  +-----------+             +-----------+--+-----------+
|   Hypervisor (VirtualBox)|             |      Docker Engine       |
+--------------------------+             +--------------------------+
|         Host OS          |             |     Host OS (Kernel)     |
+--------------------------+             +--------------------------+
```

| Aspek | Virtual Machine (VM) | Container (Docker) |
| :--- | :--- | :--- |
| **Ukuran** | Besar (beberapa GB) | Sangat kecil (puluhan MB – ratusan MB) |
| **Waktu Booting** | Puluhan detik – menit | **Hanya 1–2 detik** |
| **Konsumsi RAM** | Tinggi (tiap VM butuh OS sendiri) | Sangat hemat (berbagi kernel Host) |
| **Konsistensi** | Rawan beda versi library antar server | *"Jalan di laptopku = pasti jalan di server"* |

## Konsep Dasar: Image vs Container

- **Docker Image**: Cetakan/template siap pakai yang bersifat *read-only* (contoh: image resmi `nginx`, `ubuntu`, `mysql`, `wordpress` dari **Docker Hub**).
- **Docker Container**: Instance nyata yang sedang berjalan dari sebuah *Image*. Dari 1 image `nginx`, kamu bisa menjalankan 5 container web server sekaligus!

## Instalasi Docker di Ubuntu Server

```bash
# Pasang Docker dari repositori Ubuntu
sudo apt update
sudo apt install -y docker.io docker-compose-v2

# Aktifkan layanan Docker
sudo systemctl enable --now docker

# (Opsional) Masukkan user saat ini ke group docker agar tidak perlu mengetik 'sudo'
sudo usermod -aG docker $USER
# Logout lalu login kembali (atau jalankan 'newgrp docker') agar perubahan group aktif

# Uji instalasi
docker --version
docker run hello-world
```

## Perintah Dasar Docker yang Wajib Dikuasai

### Menjalankan Web Server Nginx dalam 1 Baris Perintah!
```bash
# -d : detached (jalan di background)
# --name : nama container
# -p 8080:80 : hubungkan port 8080 di Host ke port 80 di dalam Container
docker run -d --name web-smkm -p 8080:80 nginx:alpine
```

Sekarang coba buka `http://192.168.56.10:8080` atau `curl -I http://localhost:8080`—web server langsung aktif dalam hitungan detik!

### Mengelola Container & Image
```bash
# Melihat container yang sedang berjalan (-a untuk melihat yang sudah berhenti juga)
docker ps
docker ps -a

# Melihat daftar image yang sudah diunduh di lokal
docker images

# Melihat log dari dalam container
docker logs web-smkm

# Masuk ke terminal (shell) di dalam container yang sedang berjalan
docker exec -it web-smkm sh

# Menghentikan, menjalankan ulang, dan menghapus container
docker stop web-smkm
docker start web-smkm
docker rm -f web-smkm
```

## Menghubungkan Folder Lokal dengan Volume (`-v`)

Secara default, data di dalam container akan hilang saat container dihapus. Gunakan **Volume / Bind Mount (`-v`)** agar halaman website disimpan aman di komputer host:

```bash
mkdir -p ~/web-docker
echo "<h1>Halo dari Nginx Docker SMK Maskumambang!</h1>" > ~/web-docker/index.html

docker run -d --name web-smkm \
  -p 8080:80 \
  -v ~/web-docker:/usr/share/nginx/html:ro \
  nginx:alpine
```
Sekarang setiap kali kamu mengedit `~/web-docker/index.html`, tampilan di `http://localhost:8080` langsung berubah!

---

## Latihan & Evaluasi 4.4

### A. Pertanyaan Pemahaman
1. Jelaskan perbedaan utama antara **Virtual Machine** dan **Container (Docker)** dari sisi arsitektur kernel dan penggunaan RAM.
2. Apa perbedaan antara **Docker Image** dan **Docker Container**?
3. Pada perintah `docker run -d -p 8080:80 nginx:alpine`, apa arti dari `-p 8080:80`?

### B. Tugas Praktikum
1. Pasang Docker di Ubuntu Server VM-mu dan uji dengan `docker run hello-world`.
2. Jalankan container `nginx:alpine` di port `8080` dengan *bind mount* (`-v`) ke folder lokal berisi file `index.html` buatanmu sendiri.
3. Verifikasi hasilnya dengan `docker ps` dan `curl http://localhost:8080`.
