# 3.3 Hardening File Sharing (FTP/SMB) & Permission Filesystem

> **Target Belajar**: Mengamankan layanan berbagi berkas (**vsftpd** dan **Samba/SMB**) dari akses anonim maupun *path traversal*, serta memperkuat hak akses direktori sistem dan *mount options*.

---

## 1. Hardening FTP (`vsftpd`)

Jika server **tidak wajib** menyediakan FTP, opsi paling aman adalah **mematikan `vsftpd`** dan menggunakan **SFTP** (berjalan otomatis di atas SSH). Namun jika layanan FTP memang wajib tetap berjalan, amankan `/etc/vsftpd.conf`:

```ini
# WAJIB: Matikan login anonim!
anonymous_enable=NO

# Izinkan hanya user lokal & kurung di home directory masing-masing (chroot)
local_enable=YES
chroot_local_user=YES
allow_writeable_chroot=YES

# Aktifkan logging transfer file
xferlog_enable=YES
xferlog_std_format=YES

# Sembunyikan banner versi software
ftpd_banner=Authorized Access Only.

# Aktifkan enkripsi TLS (FTPS) jika sertifikat tersedia
ssl_enable=YES
force_local_data_ssl=YES
force_local_logins_ssl=YES
```

Terapkan perubahan:
```bash
sudo systemctl restart vsftpd
```

---

## 2. Hardening Samba / SMB (`/etc/samba/smb.conf`)

Konfigurasi default atau ceroboh pada Samba sering membuka *share* ke publik (`guest ok = yes`) atau mengizinkan protokol lawas **SMBv1** yang rentan terhadap serangan seperti *EternalBlue*.

Pastikan pengaturan berikut di bagian `[global]` pada `/etc/samba/smb.conf`:

```ini
[global]
   # Paksa penggunaan minimal SMBv2 (matikan SMBv1 yang rentan)
   server min protocol = SMB2
   client min protocol = SMB2

   # Wajibkan SMB signing untuk mencegah serangan Man-in-the-Middle
   server signing = mandatory

   # Tolak login guest / anonymous
   map to guest = Never
   restrict anonymous = 2

   # Batasi interface jaringan jika diperlukan
   # interfaces = 127.0.0.0/8 eth0
   # bind interfaces only = yes
```

Pada setiap definisi folder `[share_name]`, pastikan:
```ini
[data_internal]
   path = /srv/samba/internal
   browseable = no
   guest ok = no
   read only = no
   valid users = @staff
```

Verifikasi sintaks & restart Samba:
```bash
testparm -s
sudo systemctl restart smbd
```

---

## 3. Hardening Permission Filesystem & Mount Options

### A. Sticky Bit pada Direktori Bersama (`/tmp`, `/var/tmp`)
Direktori `/tmp` dapat ditulis oleh semua user. **Sticky bit (`+t` / `1777`)** memastikan user hanya bisa menghapus file miliknya sendiri, bukan file milik user lain:
```bash
# Pastikan permission /tmp dan /var/tmp adalah 1777 (drwxrwxrwt)
ls -ld /tmp /var/tmp
sudo chmod 1777 /tmp /var/tmp
```

### B. Cek Mount Options (`/etc/fstab`)
Menurut *CIS Benchmark*, partisi temporer seperti `/tmp` atau `/dev/shm` sebaiknya dipasang dengan opsi `nodev,nosuid,noexec` agar penyerang tidak dapat mengeksekusi *binary* atau *exploit* yang diunggah ke `/tmp`:
```bash
# Cek opsi mount yang aktif saat ini
findmnt -rn -o TARGET,OPTIONS /tmp /dev/shm
```
Contoh baris penguatan `/dev/shm` di `/etc/fstab`:
```text
tmpfs   /dev/shm   tmpfs   defaults,noexec,nodev,nosuid   0   0
```
Terapkan tanpa reboot:
```bash
sudo mount -o remount /dev/shm
```

### C. File Tanpa Pemilik (*Unowned Files*)
File yang tidak memiliki pemilik atau grup valid biasanya merupakan sisa akun yang telah dihapus dan dapat diambil alih jika UID tersebut dipakai ulang:
```bash
sudo find / -xdev \( -nouser -o -nogroup \) 2>/dev/null
```

---

## Latihan & Evaluasi 3.3

1. Mengapa protokol **SMBv1** harus dinonaktifkan pada konfigurasi Samba modern?
2. Apa fungsi dari opsi mount `noexec,nosuid,nodev` pada `/dev/shm` atau `/tmp`?
3. **(Praktikum)** Cek direktori `/tmp` dan `/dev/shm` di VM lab-mu dengan `ls -ld /tmp` dan `findmnt /dev/shm`. Pastikan sticky bit aktif dan tidak ada *world-writable file* mencurigakan di `/etc`.
