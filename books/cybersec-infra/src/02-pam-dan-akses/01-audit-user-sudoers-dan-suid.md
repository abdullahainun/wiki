# 2.1 Audit User, Group, Sudoers, & SUID/SGID

> **Target Belajar**: Mampu mengaudit seluruh akun pengguna di Linux, mencabut hak istimewa berlebih (*excessive privileges*), mengamankan file `/etc/sudoers`, dan mendeteksi binary **SUID/SGID** berbahaya.

## 1. Audit Akun Pengguna (`/etc/passwd` & `/etc/shadow`)

Di Linux, identitas akun disimpan di `/etc/passwd` dan hash kata sandi disimpan di `/etc/shadow`. Hal-hal berbahaya yang wajib dicek pertama kali:

```bash
# 1. Cek akun dengan UID 0 (hak akses setara root — seharusnya HANYA 'root'!)
awk -F: '($3 == 0) {print $1}' /etc/passwd

# 2. Cek akun yang punya shell login interaktif (selain nologin/false)
grep -Ev '(/sbin/nologin|/usr/sbin/nologin|/bin/false)' /etc/passwd

# 3. Cek akun yang tidak memiliki password (kolom ke-2 kosong di /etc/shadow)
sudo awk -F: '($2 == "" ) {print $1 " -> TANPA PASSWORD!"}' /etc/shadow

# 4. Cek siapa saja anggota grup berkekuatan penuh (sudo, wheel, adm, docker, lxd)
getent group sudo adm docker lxd
```

### Tindakan Perbaikan Akun
```bash
# Kunci akun yang tidak seharusnya aktif (aman, tidak menghapus data)
sudo passwd -l <username>
sudo usermod -s /usr/sbin/nologin <username>

# Hapus akun backdoor/tidak sah beserta home directory-nya
sudo deluser --remove-home <username>

# Cabut user biasa dari grup sudo atau docker
sudo gpasswd -d <username> sudo
sudo gpasswd -d <username> docker
```

> **Catatan Penting:** User yang masuk grup `docker` atau `lxd` secara teknis **setara dengan `root`** karena dapat melakukan *mount* direktori `/` host ke dalam container. Jangan pernah memasukkan user non-admin ke grup tersebut!

## 2. Audit & Hardening `sudoers`

Konfigurasi `sudo` tersimpan di `/etc/sudoers` dan direktori `/etc/sudoers.d/`. **Selalu gunakan `visudo`** saat mengedit agar kesalahan sintaks tidak membuat `sudo` rusak total!

```bash
# Periksa seluruh aturan sudo yang aktif
sudo grep -rnvE '^\s*(#|$)' /etc/sudoers /etc/sudoers.d/
```

**Pola berbahaya yang harus segera diperbaiki:**
- `user ALL=(ALL:ALL) NOPASSWD: ALL` → Menghapus permintaan password untuk semua perintah.
- Memberi akses `sudo` ke binary yang bisa memunculkan shell (*GTFOBins*), seperti `vim`, `nano`, `find`, `less`, `python3`, `awk`, `tar`, atau `env`.

**Praktik terbaik di `/etc/sudoers` (edit via `sudo visudo`):**
```text
Defaults        use_pty
Defaults        logfile="/var/log/sudo.log"
Defaults        passwd_tries=3
Defaults        timestamp_timeout=5
```
- `use_pty`: Mencegah *command hijacking* melalui background terminal.
- `logfile`: Mencatat setiap perintah `sudo` yang dieksekusi untuk keperluan audit.
- `timestamp_timeout=5`: Meminta ulang password `sudo` setelah 5 menit tidak aktif.

## 3. Audit File SUID, SGID, & World-Writable

Bit **SUID** (`4000`) membuat sebuah file dieksekusi dengan hak akses **pemiliknya** (biasanya `root`), bukan user yang menjalankannya. Jika binary seperti `find`, `vim`, `python3`, `cp`, atau `bash` memiliki bit SUID root, user biasa dapat langsung menjadi `root`!

```bash
# Cari seluruh file dengan bit SUID (4000) atau SGID (2000)
sudo find / -xdev \( -perm -4000 -o -perm -2000 \) -type f 2>/dev/null

# Cari file world-writable (bisa diubah siapa saja) di luar /tmp
sudo find / -xdev -type f -perm -0002 ! -path "/proc/*" ! -path "/sys/*" 2>/dev/null

# Cabut bit SUID dari binary yang tidak seharusnya punya SUID (contoh: python3 atau find)
sudo chmod u-s /usr/bin/find
```

## 4. Verifikasi Permission File Kredensial Kritis

```bash
# Pastikan hak akses file identitas sistem sesuai standar CIS Benchmark
sudo chmod 644 /etc/passwd /etc/group
sudo chmod 640 /etc/shadow /etc/gshadow
sudo chown root:shadow /etc/shadow /etc/gshadow
```

---

## Latihan & Evaluasi 2.1

1. Mengapa keberadaan user biasa di dalam grup `docker` dianggap setara dengan memiliki akses `root`?
2. Mengapa kita wajib menggunakan perintah `visudo` alih-alih mengedit `/etc/sudoers` langsung memakai `nano`?
3. **(Praktikum)** Jalankan pencarian SUID di VM lab-mu, lalu identifikasi 3 binary yang **normal** memiliki SUID (seperti `sudo`, `passwd`, `su`) dan pastikan tidak ada binary interpreter (`python3`, `bash`, `find`, `vim`) yang memiliki bit SUID.
