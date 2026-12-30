# 4.2 Pengenalan Firewall Host dengan UFW

> **Target Belajar**: Memahami konsep *host-based firewall* (*default deny incoming*), mampu mengonfigurasi **UFW** secara aman tanpa mengunci koneksi SSH sendiri, serta memverifikasi aturan aktif.

## 1. Konsep Dasar Firewall Host

Firewall di tingkat server bertugas menyaring paket jaringan yang **masuk (*incoming*)** dan **keluar (*outgoing*)**. Prinsip terbaik keamanan (*least privilege*):
- **Default Incoming = `DENY`**: Tutup semua port masuk secara bawaan.
- **Default Outgoing = `ALLOW`**: Izinkan server mengakses keluar (misal update paket), kecuali ada kebutuhan isolasi khusus.
- **Buka hanya port yang benar-benar diperlukan**: Misal `22/tcp` (SSH) dan `80/tcp` (HTTP).

## 2. Langkah Aman Mengaktifkan UFW (Anti Terkunci SSH!)

> **PERINGATAN PENTING**: **SELALU** izinkan port SSH (`22/tcp`) **SEBELUM** menjalankan `ufw enable`! Jika lupa, koneksi SSH kamu akan langsung terputus saat firewall aktif.

```bash
# 1. Cek status UFW saat ini
sudo ufw status verbose

# 2. Set kebijakan dasar (default)
sudo ufw default deny incoming
sudo ufw default allow outgoing

# 3. Izinkan SSH dan layanan wajib TERLEBIH DAHULU
sudo ufw allow 22/tcp comment "SSH"
sudo ufw allow 80/tcp comment "HTTP Web Portal"

# (Opsional lebih ketat: izinkan SSH hanya dari subnet LAN tertentu)
# sudo ufw allow from 192.168.54.0/24 to any port 22 proto tcp

# 4. Baru aktifkan UFW
sudo ufw enable

# 5. Verifikasi seluruh aturan bernomor
sudo ufw status numbered
```

## 3. Menghapus & Mengelola Aturan UFW

```bash
# Lihat nomor aturan
sudo ufw status numbered

# Hapus aturan berdasarkan nomornya (misal aturan nomor 3)
sudo ufw delete 3

# Atau hapus berdasarkan spesifikasi aturan
sudo ufw delete allow 8080/tcp
```

---

## Latihan & Evaluasi 4.2

1. Mengapa perintah `sudo ufw allow 22/tcp` wajib dijalankan **sebelum** `sudo ufw enable` saat mengelola server jarak jauh via SSH?
2. Jika sebuah server hanya menjalankan SSH (22) dan Nginx HTTPS (443), aturan UFW apa saja yang perlu dibuat?
3. **(Praktikum)** Cek status UFW di VM latihanmu dengan `sudo ufw status verbose`, pastikan kebijakan default incoming adalah `deny` dan hanya port yang dibutuhkan saja yang terbuka.
