# 2.2 Konfigurasi PAM: Password Policy & Account Lockout

> **Target Belajar**: Memahami arsitektur **PAM (*Pluggable Authentication Modules*)** di Linux serta menerapkan kebijakan kompleksitas password, masa kedaluwarsa sandi, dan penguncian akun otomatis saat terjadi *brute-force*.

## Mengenal PAM di Linux

**PAM** adalah kerangka kerja autentikasi terpusat di Linux (`/etc/pam.d/`). Setiap layanan yang meminta login (`login`, `sshd`, `sudo`, `su`) akan berkonsultasi dengan aturan PAM melalui 4 fase:

```mermaid
flowchart LR
    A["1. auth\n(Verifikasi identitas\n& faillock)"] --> B["2. account\n(Cek status akun\n& masa berlaku)"]
    B --> C["3. password\n(Kebijakan kompleksitas\nsaat ganti sandi)"]
    C --> D["4. session\n(Setup lingkungan\n& pencatatan log)"]
```

> **Peringatan Penting:** Salah mengedit file di `/etc/pam.d/` dapat menyebabkan **semua user (termasuk root) tidak bisa login!** Sebelum mengubah konfigurasi PAM, **selalu buka 1 sesi terminal `root` cadangan (`sudo -i`)** dan jangan tutup sampai login baru terbukti berhasil diuji.

## 1. Kebijakan Kompleksitas Password (`pam_pwquality`)

Pasang modul `libpam-pwquality` agar sistem menolak kata sandi yang terlalu pendek atau mudah ditebak:

```bash
sudo apt update && sudo apt install -y libpam-pwquality
```

Edit file `/etc/security/pwquality.conf` (atau buat drop-in di `/etc/security/pwquality.conf.d/99-hardening.conf`):

```ini
# Panjang minimal 12 karakter (standar CIS modern: 12-14 karakter)
minlen = 12

# Minimal harus mengandung 3 kelas karakter (huruf besar, kecil, angka, simbol)
minclass = 3

# Atau atur secara spesifik (nilai negatif = jumlah minimal tiap jenis)
dcredit = -1
ucredit = -1
lcredit = -1
ocredit = -1

# Maksimal 3 karakter berurutan yang sama (misal 'aaa')
maxrepeat = 3

# Tolak password yang mengandung username
usercheck = 1

# Terapkan aturan juga untuk user root
enforce_for_root
```

Pastikan modul ini aktif pada `/etc/pam.d/common-password`:
```text
password requisite pam_pwquality.so retry=3
```

### Mencegah Penggunaan Ulang Password Lama (`pam_pwhistory`)
Tambahkan di `/etc/pam.d/common-password` (sebelum baris `pam_unix.so`) agar user tidak bisa memakai ulang 5 password terakhir:
```text
password required pam_pwhistory.so remember=5 use_authtok
```

## 2. Kebijakan Umur Password (`/etc/login.defs` & `chage`)

Edit `/etc/login.defs` untuk mengatur kebijakan default bagi **akun baru**:
```ini
PASS_MAX_DAYS   90    # Wajib ganti password setiap 90 hari
PASS_MIN_DAYS   1     # Minimal 1 hari sebelum boleh ganti password lagi
PASS_WARN_AGE   7     # Peringatan 7 hari sebelum kedaluwarsa
UMASK           027   # File baru tidak dapat dibaca oleh 'others'
```

Untuk menerapkan ke **akun yang sudah ada**, gunakan `chage`:
```bash
sudo chage --maxdays 90 --mindays 1 --warndays 7 <username>
# Verifikasi hasilnya
sudo chage -l <username>
```

## 3. Penguncian Akun Otomatis (`pam_faillock`)

Pada Ubuntu 22.04/24.04 modern, `pam_faillock` menggantikan `pam_tally2` untuk mengunci akun sementara setelah gagal login berulang kali.

Konfigurasikan parameter global di `/etc/security/faillock.conf`:
```ini
deny = 5            # Kunci akun setelah 5 kali gagal login
fail_interval = 900 # Jendela waktu kegagalan (15 menit)
unlock_time = 900   # Durasi kunci otomatis (15 menit; 0 = kunci permanen sampai dibuka admin)
audit               # Catat username yang gagal ke log sistem
```

Untuk mengecek dan membuka kunci akun yang terkena `faillock`:
```bash
# Cek catatan kegagalan login suatu user
sudo faillock --user <username>

# Reset / buka kunci akun secara manual
sudo faillock --user <username> --reset
```

## 4. Batasi Penggunaan `su` Hanya untuk Grup Tertentu

Cegah sembarang user menjalankan `su` untuk mencoba berpindah ke `root`. Edit `/etc/pam.d/su` dan aktifkan baris:
```text
auth required pam_wheel.so use_uid group=sudo
```
Dengan aturan ini, hanya anggota grup `sudo` yang diizinkan menjalankan perintah `su`.

---

## Latihan & Evaluasi 2.2

1. Mengapa sangat disarankan membuka 1 sesi `sudo -i` cadangan sebelum memodifikasi file di dalam `/etc/pam.d/`?
2. Apa perbedaan fungsi antara `/etc/login.defs` dan perintah `chage`?
3. **(Praktikum)** Aktifkan `libpam-pwquality` dengan `minlen = 12` dan `minclass = 3`, lalu uji membuat user sementara (`testuser`) dengan password lemah seperti `123456` untuk memastikan PAM menolaknya. Hapus kembali `testuser` setelah selesai.
