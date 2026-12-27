# 4.1 Dasar Bash Scripting

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu menulis script Bash dengan variabel, percabangan (`if`), perulangan (`for`), serta membuat script backup otomatis untuk folder konfigurasi atau web server.

## Mengapa SysAdmin Harus Bisa Bash Scripting?

Jika kamu hanya mengelola 1 server dan melakukan backup sekali sebulan, mengetik perintah satu per satu masih mungkin dilakukan. Namun jika tugas itu harus dilakukan **setiap malam pada 10 server**, pekerjaan manual akan memakan waktu dan rawan lupa.

Dengan **Bash Script** (file teks berisi kumpulan perintah Linux), seluruh langkah tersebut bisa dijalankan cukup dengan **satu perintah**—bahkan secara otomatis oleh sistem!

## Struktur Dasar Script Bash

Buat file bernama `halo.sh`:

```bash
#!/bin/bash
# Baris pertama disebut 'shebang' — memberi tahu OS agar menjalankan file ini dengan Bash

NAMA="SMK Maskumambang"
TANGGAL=$(date +"%Y-%m-%d %H:%M")

echo "Halo dari $NAMA!"
echo "Script dijalankan pada: $TANGGAL"
```

Berikan izin eksekusi dan jalankan:
```bash
chmod +x halo.sh
./halo.sh
```

> **Aturan Penting Variabel di Bash**: Jangan memberi **spasi** di sekitar tanda `=`!
> - Benar: `NAMA="Budi"`
> - Salah: `NAMA = "Budi"` (Bash akan mengira `NAMA` adalah nama perintah).

## Percabangan (`if / elif / else`)

Berguna untuk mengecek kondisi—misalnya apakah sebuah service sedang aktif, atau apakah sebuah direktori sudah ada.

```bash
#!/bin/bash

SERVICE="nginx"

if systemctl is-active --quiet "$SERVICE"; then
    echo "[OK] Layanan $SERVICE sedang berjalan."
else
    echo "[PERINGATAN] Layanan $SERVICE mati! Mencoba menyalakan..."
    sudo systemctl start "$SERVICE"
fi
```

### Operator Uji Kondisi yang Sering Dipakai
| Operator | Arti | Contoh |
| :--- | :--- | :--- |
| `-d /path` | Benar jika `/path` adalah direktori yang ada | `[ -d /var/www ]` |
| `-f /path` | Benar jika `/path` adalah file biasa yang ada | `[ -f /etc/hosts ]` |
| `-eq` / `-gt` / `-lt` | Sama dengan / lebih besar / lebih kecil (angka) | `[ "$DISK" -gt 80 ]` |
| `==` / `!=` | Sama dengan / tidak sama dengan (teks) | `[ "$USER" == "root" ]` |

## Perulangan (`for`)

Berguna untuk mengulang aksi yang sama ke banyak target (misalnya mengecek koneksi ke beberapa IP sekaligus):

```bash
#!/bin/bash

TARGETS="192.168.56.10 8.8.8.8 1.1.1.1"

for IP in $TARGETS; do
    if ping -c 1 -W 2 "$IP" > /dev/null 2>&1; then
        echo "[UP]   $IP dapat dijangkau"
    else
        echo "[DOWN] $IP tidak merespons!"
    fi
done
```

## Contoh Nyata: Script Backup Otomatis (`/var/www`)

Buat file `~/backup-web.sh` untuk mengarsipkan folder web server ke dalam file `.tar.gz` bertanggal:

```bash
#!/bin/bash
set -e  # Hentikan script jika ada perintah yang error

SUMBER="/var/www"
TUJUAN="/home/$USER/backups"
TANGGAL=$(date +"%Y%m%d-%H%M%S")
NAMA_FILE="backup-web-$TANGGAL.tar.gz"

# Pastikan folder tujuan sudah ada
mkdir -p "$TUJUAN"

# Kompres folder sumber ke arsip .tar.gz
tar -czf "$TUJUAN/$NAMA_FILE" "$SUMBER"

echo "[SUKSES] Backup tersimpan di $TUJUAN/$NAMA_FILE"
```

---

## Latihan & Evaluasi 4.1

1. Apa fungsi baris `#!/bin/bash` di bagian paling atas sebuah file script?
2. Mengapa `NAMA = "TJKT"` menghasilkan error di Bash? Bagaimana penulisan yang benar?
3. Buat script `cek-layanan.sh` yang menggunakan perulangan `for` untuk mengecek status 3 layanan (`ssh`, `nginx`, `bind9`) menggunakan `systemctl is-active --quiet`, lalu mencetak `[AKTIF]` atau `[MATI]` untuk masing-masing layanan.
