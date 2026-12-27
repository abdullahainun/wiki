# 4.6 Mini Proyek Terpadu Bekal PKL

> **Tujuan Evaluasi**: Menguji kesiapan siswa **Kelas 11 TKJ/TJKT** dalam menggabungkan **Bash Scripting, Cron, Git/GitHub, dan Docker Compose** menjadi satu repositori infrastruktur yang rapi dan siap dipresentasikan sebagai portofolio menjelang **PKL Kelas 12**.

## Skenario Proyek: Infrastruktur Terotomatisasi SMK Maskumambang

Kamu diterima magang (PKL) di sebuah perusahaan IT dan diberi tugas pertama oleh pembimbing lapangan:

> *"Tolong siapkan sebuah repositori Git yang rapi berisi: (1) portal web berbasis Docker Compose, (2) script Bash untuk backup otomatis dan health-check server, serta (3) jadwal Cron agar backup berjalan otomatis tiap malam."*

### Struktur Repositori Target (`infra-pkl-<namamu>`)

```text
infra-pkl-<namamu>/
├── .gitignore                 # Wajib mengabaikan .env, *.log, *.tar.gz, backups/
├── README.md                  # Dokumentasi cara menjalankan proyek
├── docker-compose.yml         # Layanan Web Nginx (+ halaman di html/)
├── html/
│   └── index.html             # Halaman profil singkat + nama & kelasmu
└── scripts/
    ├── backup-html.sh         # Script kompres folder html/ ke backups/ bertanggal
    └── health-check.sh        # Script cek container aktif + sisa RAM & disk
```

### Langkah Pengerjaan

1. **Inisialisasi Git & Keamanan**
   - Buat folder `~/infra-pkl-<namamu>`, jalankan `git init`, dan buat `.gitignore` yang mengabaikan `.env`, `backups/`, `*.tar.gz`, dan `*.log`.
2. **Setup Layanan Web dengan Docker Compose**
   - Buat `html/index.html` berisi profil singkatmu (Nama, Kelas 11 TJKT, SMK Maskumambang).
   - Buat `docker-compose.yml` yang menjalankan `nginx:alpine` di port `8088` dengan *bind mount* ke `./html:/usr/share/nginx/html:ro`.
   - Jalankan `docker compose up -d` dan pastikan `http://localhost:8088` menampilkan halamanmu.
3. **Buat Script Otomasi & Health-Check**
   - `scripts/backup-html.sh`: mengarsipkan folder `html/` ke `backups/html-YYYYMMDD-HHMMSS.tar.gz`.
   - `scripts/health-check.sh`: menampilkan tanggal, status container (`docker ps`), sisa memori (`free -h`), dan disk (`df -h /`).
   - Beri izin eksekusi `chmod +x scripts/*.sh` dan uji keduanya secara manual.
4. **Jadwalkan Backup dengan Cron**
   - Daftarkan `backup-html.sh` di `crontab -e` (uji sementara tiap 2 menit `*/2 * * * *` untuk membuktikan file arsip terbentuk otomatis, lalu ubah ke jadwal harian `0 2 * * *`).
5. **Dokumentasi & Commit Git**
   - Tulis `README.md` yang menjelaskan struktur folder dan cara menjalankan proyek.
   - Lakukan commit bertahap yang rapi (minimal 3 commit bermakna, misalnya `feat: add nginx docker-compose`, `feat: add backup and health-check scripts`, `docs: add README`).

## Checklist Pengujian (Verifikasi Mandiri)

- [ ] `docker compose ps` menunjukkan container `Up` dan `curl http://localhost:8088` menampilkan `index.html`.
- [ ] `./scripts/backup-html.sh` menghasilkan file `.tar.gz` di folder `backups/`.
- [ ] `crontab -l` memuat jadwal backup dengan *absolute path*.
- [ ] `git status` bersih (file di `backups/` dan `*.log` tidak ikut ter-track).
- [ ] `git log --oneline` menampilkan riwayat commit yang rapi dan jelas.

## Rubrik Penilaian

| Aspek Penilaian | Bobot | Indikator Keberhasilan |
| :--- | :---: | :--- |
| **Docker Compose & Halaman Web** | 25% | Container berjalan stabil di port `8088`, halaman tampil benar via *bind mount* |
| **Bash Scripting (`backup` & `health-check`)** | 25% | Kedua script executable, rapi, bebas error, dan menghasilkan output sesuai spesifikasi |
| **Otomasi Cron** | 20% | Jadwal crontab valid menggunakan *absolute path* dan terbukti menghasilkan arsip |
| **Git Workflow & `.gitignore`** | 20% | Minimal 3 commit bermakna, tidak ada file log/backup/rahasia yang ikut ter-commit |
| **Dokumentasi (`README.md`)** | 10% | Jelas, mudah diikuti orang lain untuk menjalankan ulang proyek |
| **Total** | **100%** | |

> **Penutup Semester 4**: Selamat! Dengan menuntaskan Modul 1 hingga Modul 4, kamu telah memiliki bekal lengkap seorang **Junior SysAdmin / Network Engineer** (Linux OS, Server ASJ, Router MikroTik AIJ, hingga Otomasi, Git, dan Docker) yang siap dibawa ke dunia **PKL & Industri**.
