# 3.1 Audit Dangerous & Exposed Services

> **Target Belajar**: Mampu menemukan seluruh layanan dan port jaringan yang aktif di server Linux, membedakan layanan wajib vs berbahaya, serta menonaktifkan layanan dan *persistence* yang tidak sah.

## 1. Memetakan Port & Layanan yang Mendengarkan (*Listening*)

Langkah pertama saat masuk ke server baru adalah melihat **apa saja yang terbuka ke jaringan**:

```bash
# Tampilkan seluruh socket TCP & UDP yang sedang LISTEN beserta nama proses & PID-nya
sudo ss -tulpn

# Tampilkan seluruh service systemd yang sedang berjalan (running)
systemctl list-units --type=service --state=running

# Tampilkan seluruh service yang otomatis menyala saat boot (enabled)
systemctl list-unit-files --type=service --state=enabled
```

Perhatikan kolom **Local Address:Port** pada output `ss -tulpn`:
- **`127.0.0.1:3306` atau `[::1]:6379`** → Hanya bisa diakses dari dalam server sendiri (*localhost*) — **relatif aman**.
- **`0.0.0.0:3306` atau `*:23`** → Terbuka ke **seluruh antarmuka jaringan** (*exposed*) — **wajib diaudit!**

## 2. Daftar Layanan Berbahaya (*Dangerous / Legacy Services*)

Menurut standar *CIS Benchmark*, layanan lawas yang mengirim data/kredensial dalam bentuk *plaintext* (tanpa enkripsi) atau tidak diperlukan wajib dimatikan dan dihapus:

| Layanan / Paket | Port Umum | Risiko Utama | Tindakan Disarankan |
| :--- | :--- | :--- | :--- |
| **Telnet (`telnetd`)** | `23/tcp` | Login & perintah dikirim *plaintext* (mudah disadap) | Hapus, ganti dengan **SSH** |
| **RSH / Rlogin / Rexec** | `512–514/tcp` | Autentikasi berbasis IP/host yang sangat lemah | Hapus total |
| **TFTP (`tftpd`)** | `69/udp` | Transfer file tanpa autentikasi | Matikan/hapus jika tidak dipakai |
| **FTP biasa (tanpa TLS)** | `21/tcp` | Kredensial *plaintext*, rawan *anonymous login* | Ganti dengan **SFTP** atau aktifkan FTPS |
| **NIS / Talk / X11 / Avahi / CUPS** | Beragam | Memperluas *attack surface* pada server headless | Matikan & `mask` jika tidak dibutuhkan |
| **Database/Cache Exposed (MySQL, Redis, MongoDB)** | `3306`, `6379`, `27017` | Akses langsung ke data tanpa autentikasi/enkripsi | Bind ke `127.0.0.1` + aktifkan autentikasi |

### Cara Mematikan & Menghapus Layanan Secara Bersih
```bash
# Hentikan, nonaktifkan saat boot, dan mask agar tidak bisa dinyalakan layanan lain
sudo systemctl disable --now telnet.socket 2>/dev/null || true
sudo systemctl mask avahi-daemon cups

# Hapus paket berbahaya sepenuhnya beserta file konfigurasinya
sudo apt purge -y telnetd rsh-server nis xinetd 2>/dev/null || true
sudo apt autoremove -y
```

## 3. Audit Persistence: Cron Jobs & Systemd Timers

Sering kali dalam skenario *hardening*, penyerang atau konfigurasi rusak menyisipkan layanan tersembunyi melalui `cron` atau `systemd` unit kustom:

```bash
# Cek crontab sistem dan seluruh direktori cron
ls -la /etc/cron* /var/spool/cron/crontabs/
cat /etc/crontab

# Cek seluruh systemd timer yang aktif
systemctl list-timers --all

# Cek unit service kustom yang dibuat di /etc/systemd/system/
ls -la /etc/systemd/system/*.service 2>/dev/null
```

### Batasi Akses Cron Hanya untuk User Tertentu
```bash
# Hanya user yang tertulis di /etc/cron.allow yang boleh memakai crontab
echo "root" | sudo tee /etc/cron.allow
sudo rm -f /etc/cron.deny
sudo chmod 600 /etc/cron.allow
```

---

## Latihan & Evaluasi 3.1

1. Apa perbedaan risiko keamanan antara layanan database yang mendengarkan pada `127.0.0.1:3306` dibandingkan `0.0.0.0:3306`?
2. Apa fungsi perintah `systemctl mask <service>` dibandingkan hanya `systemctl disable <service>`?
3. **(Praktikum)** Jalankan `sudo ss -tulpn` pada VM lab-mu, buat daftar seluruh port yang berstatus `0.0.0.0` atau `*`, lalu tentukan mana yang merupakan layanan wajib dan mana yang harus dimatikan.
