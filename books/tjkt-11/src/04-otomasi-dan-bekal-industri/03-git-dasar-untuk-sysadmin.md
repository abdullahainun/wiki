# 4.3 Git & GitHub untuk SysAdmin

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami peran *Version Control System* (Git) bagi administrator server & jaringan, menguasai alur kerja dasar Git (`init`, `add`, `commit`, `branch`, `push`), serta memahami keamanan file lewat `.gitignore`.

## Kenapa Anak TKJ/TJKT Juga Wajib Bisa Git?

Banyak yang mengira Git hanya untuk programmer. Padahal di dunia kerja IT, *SysAdmin*, *Network Engineer*, dan *DevOps* menggunakan Git setiap hari untuk:
- Menyimpan dan melacak riwayat **script Bash** (backup, monitoring).
- Menyimpan arsip **konfigurasi server** (Nginx, Netplan, Docker Compose) dan **export MikroTik (`.rsc`)**.
- Mengembalikan (*rollback*) konfigurasi ke versi sebelumnya dalam hitungan detik jika perubahan baru menyebabkan error.
- Berkolaborasi dengan tim saat PKL tanpa mengirim file `config-final-revisi2-fix.txt` lewat WhatsApp.

## Konfigurasi Awal Git (Cukup Sekali di Komputer)

```bash
# Pasang Git jika belum ada
sudo apt update && sudo apt install -y git

# Atur identitas pembuat commit
git config --global user.name "Nama Lengkapmu"
git config --global user.email "email@contoh.com"
git config --global init.defaultBranch main
```

## Alur Kerja Dasar Git (3 Area Utama)

```mermaid
flowchart LR
    WD["Working Directory (Edit File)"] -->|"git add"| ST["Staging Area (Siap Disimpan)"]
    ST -->|"git commit"| LR["Local Repository (Riwayat Commit)"]
    LR -->|"git push"| GH["GitHub (Remote Repository)"]
    GH -.->|"git pull"| WD
```

### Perintah Dasar Git Sehari-hari

```bash
# 1. Buat folder proyek & inisialisasi repositori Git
mkdir infra-smkm && cd infra-smkm
git init

# 2. Cek status file yang berubah / belum dilacak
git status

# 3. Tambahkan file ke Staging Area
git add backup-web.sh          # satu file tertentu
git add .                      # semua file yang berubah

# 4. Simpan snapshot perubahan ke riwayat commit
git commit -m "feat: add automated nginx backup script"

# 5. Melihat riwayat commit
git log --oneline

# 6. Melihat perbedaan perubahan sebelum commit
git diff
```

## Bekerja dengan Branch & Remote (GitHub)

**Branch** memungkinkan kita menguji perubahan konfigurasi baru tanpa mengganggu versi utama (`main`) yang sudah stabil.

```bash
# Membuat dan pindah ke branch baru
git checkout -b fitur-monitoring

# (Setelah selesai edit & commit, kembali ke main dan gabungkan)
git checkout main
git merge fitur-monitoring

# Menghubungkan repo lokal ke repositori GitHub
git remote add origin https://github.com/<username>/infra-smkm.git
git push -u origin main

# Mengambil perubahan terbaru dari GitHub
git pull origin main
```

## Keamanan Penting: File `.gitignore`

**JANGAN PERNAH** melakukan `git commit` atau `git push` terhadap file yang berisi **password, token API, kunci privat SSH (`id_ed25519`), atau file `.env` rahasia** ke repositori GitHub (terutama repo publik)!

Buat file bernama `.gitignore` di folder utama proyek untuk memberi tahu Git file mana yang harus diabaikan:

```gitignore
# Abaikan file rahasia & environment
.env
*.key
*.pem
id_ed25519

# Abaikan file backup besar & log sementara
backups/
*.tar.gz
*.log
```

---

## Latihan & Evaluasi 4.3

### A. Pertanyaan Pemahaman
1. Jelaskan perbedaan fungsi antara `git add`, `git commit`, dan `git push`.
2. Mengapa file `.env` dan kunci privat SSH wajib dimasukkan ke dalam `.gitignore`?
3. Sebutkan 2 contoh file hasil praktikum Modul 2 atau Modul 3 yang sangat bermanfaat jika disimpan di repositori Git.

### B. Tugas Praktikum
1. Buat repositori lokal baru bernama `~/catatan-lab-tjkt` dan inisialisasi dengan `git init`.
2. Buat file `.gitignore` untuk mengabaikan file `*.log` dan `*.tar.gz`.
3. Salin script `backup-web.sh` (dari Bab 4.1) ke folder tersebut, lalu lakukan `git add` dan `git commit` pertama.
4. Buat sebuah file dummy `test.log`, jalankan `git status`, dan pastikan `test.log` **tidak muncul** di daftar file untracked berkat `.gitignore`.
