# 2.2 Permission `rwx`, `chmod`, `chown`, & Pengenalan SUID

> **Target Belajar**: Mampu membaca notasi permission Linux (`-rwxr-xr--`), mengonversinya ke angka oktal (`755`, `644`, `600`), mengubah izin & kepemilikan file, serta memahami risiko bit **SUID**.

## 1. Membaca Output `ls -l`

Perhatikan 10 karakter pertama dari hasil `ls -l`:

```text
- rwx r-x r--  1  ubuntu  ubuntu  4096  Dec 30 10:00  deploy.sh
│ └─┬┘└─┬┘└─┬┘    └──┬──┘ └──┬──┘
│   │   │   │        │       └── Group pemilik file
│   │   │   │        └────────── User pemilik file (Owner)
│   │   │   └─────────────────── Others (semua user lain)
│   │   └─────────────────────── Group (anggota grup pemilik)
│   └─────────────────────────── User / Owner (pemilik file)
└─────────────────────────────── Tipe file ('-' = file biasa, 'd' = direktori, 'l' = symlink)
```

Arti masing-masing huruf:
- **`r` (read = `4`)**: Membaca isi file / melihat daftar isi direktori.
- **`w` (write = `2`)**: Mengubah isi file / membuat & menghapus file di dalam direktori.
- **`x` (execute = `1`)**: Menjalankan file sebagai program/script / masuk (`cd`) ke direktori.

## 2. Konversi ke Angka Oktal (Paling Sering Dipakai)

Jumlahkan nilai `r=4`, `w=2`, `x=1` untuk tiap blok (Owner, Group, Others):

| Oktal | Simbol | Artinya | Contoh Penggunaan Nyata |
|---|---|---|---|
| `755` | `rwxr-xr-x` | Owner bebas, yang lain baca & eksekusi | Script, binary, folder publik `/var/www/html` |
| `644` | `rw-r--r--` | Owner baca+tulis, yang lain hanya baca | File konfigurasi umum (`/etc/nginx/nginx.conf`) |
| `600` | `rw-------` | **Hanya owner** yang bisa baca & tulis | File rahasia (`.env`, SSH private key `~/.ssh/id_rsa`) |
| `400` | `r--------` | Hanya owner yang bisa baca (read-only) | Kunci privat / sertifikat sensitif |
| `777` | `rwxrwxrwx` | **BERBAHAYA!** Siapa saja boleh ubah & jalankan | Hindari! Sering jadi celah *privilege escalation* |

## 3. Mengubah Permission (`chmod`) & Kepemilikan (`chown`)

```bash
# Menggunakan angka oktal
chmod 600 secrets.env       # amankan file .env agar tidak bisa dibaca user lain
chmod 755 backup.sh         # jadikan script bisa dieksekusi

# Menggunakan simbol (+ tambah, - cabut)
chmod +x script.sh          # tambah izin execute
chmod o-rwx secrets.env     # cabut semua izin untuk Others

# Mengubah pemilik (owner:group)
sudo chown root:root /opt/lks-app/secrets.env
sudo chown -R www-data:www-data /var/www/html
```

## 4. Pengenalan Bit Khusus: SUID (`4000`)

Kadang kamu akan melihat huruf **`s`** menggantikan **`x`** di posisi owner, misalnya:
```text
-rwsr-xr-x 1 root root 59976 /usr/bin/passwd
```
Huruf **`s`** itu adalah **SUID (Set User ID)**. Artinya: saat user biasa menjalankan program tersebut, program berjalan **dengan hak akses pemilik file (`root`)**, bukan hak akses user yang menjalankannya!

- **Kenapa ada SUID yang sah?** Program seperti `/usr/bin/passwd` perlu mengubah `/etc/shadow` milik `root` agar user biasa bisa mengganti password-nya sendiri.
- **Kenapa SUID bisa sangat berbahaya?** Jika file seperti `python3`, `find`, `bash`, atau binary custom milik `root` diberi SUID (`chmod 4755`), user biasa bisa memanfaatkannya untuk langsung naik menjadi `root`!

```bash
# Mencari semua file ber-SUID di sistem
sudo find / -xdev -perm -4000 -type f 2>/dev/null

# Mencabut bit SUID dari file yang tidak sah
sudo chmod u-s /usr/local/bin/file-berbahaya
```

---

## Latihan & Evaluasi 2.2

1. Ubah simbol `-rw-r-----` ke dalam bentuk angka oktal 3 digit!
2. Mengapa file `.env` yang menyimpan password database tidak boleh memakai permission `644`? Permission berapa yang tepat?
3. **(Praktikum)** Buat file `uji.sh`, cek permission awalnya dengan `ls -l`, ubah menjadi `755` lalu `600`, dan amati perubahannya.
