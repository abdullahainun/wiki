# Modul 4: Otomasi & Bekal Industri (PKL)

Setelah menguasai dasar Linux (Modul 1), Administrasi Server (Modul 2), dan Router MikroTik (Modul 3), modul penutup Semester 4 ini membekali siswa **Kelas 11 TKJ/TJKT** dengan keterampilan otomasi dan alur kerja industri modern sebagai persiapan menghadapi **PKL (*Praktik Kerja Lapangan*)** dan dunia kerja IT/DevOps.

## Tujuan Pembelajaran

Setelah menyelesaikan modul ini, siswa diharapkan mampu:

1. Menulis **Bash Script** sederhana untuk mengotomatisasi tugas rutin administrator server (cek layanan, backup file).
2. Menjadwalkan eksekusi script secara otomatis dan berkala menggunakan **`cron`**.
3. Menggunakan **Git & GitHub** untuk mendokumentasikan script serta melacak riwayat perubahan konfigurasi server/jaringan.
4. Memahami konsep **Container vs Virtual Machine** dan mengoperasikan **Docker** dasar.
5. Menjalankan layanan aplikasi multi-container menggunakan **Docker Compose**.
6. Menyelesaikan **Mini Proyek Terpadu Bekal PKL** yang menggabungkan otomasi, Git, dan Docker.

## Peta Materi

| Pertemuan / Bab | Topik | Fokus Utama |
| :--- | :--- | :--- |
| 4.1 | [Dasar Bash Scripting](./01-dasar-bash-scripting.md) | Variabel, `if/else`, `for`, exit code, script backup `tar` |
| 4.2 | [Otomasi Jadwal dengan Cron](./02-penjadwalan-tugas-cron.md) | Format 5 kolom `crontab`, penjadwalan backup otomatis |
| 4.3 | [Git & GitHub untuk SysAdmin](./03-git-dasar-untuk-sysadmin.md) | `init`, `add`, `commit`, `branch`, `push`, `.gitignore` |
| 4.4 | [Pengenalan Container & Docker](./04-pengenalan-docker-dan-container.md) | VM vs Container, Image, `docker run`, port & volume |
| 4.5 | [Multi-Layanan dengan Docker Compose](./05-docker-compose-layanan-server.md) | `docker-compose.yml`, menjalankan Web + Database cepat |
| 4.6 | [Mini Proyek Terpadu Bekal PKL](./06-mini-proyek-bekal-pkl.md) | Integrasi Backup Script + Cron + Git + Docker Compose |
