# 5.2 SOP Checklist Eksekusi Cepat Linux Hardening

> **Target Belajar**: Memiliki alur kerja (*Standard Operating Procedure*) yang sistematis, cepat, dan aman untuk mengaudit serta mengamankan server Linux dalam batas waktu tertentu tanpa merusak layanan utama.

## Aturan Main Sebelum Menyentuh Server

1. **Baca spesifikasi layanan wajib terlebih dahulu:** Catat port/aplikasi apa saja yang **harus tetap hidup** (*availability*).
2. **Buka 1 sesi `sudo -i` cadangan** dan jangan tutup sebelum seluruh perubahan PAM, SSH, dan Firewall selesai diuji.
3. **Backup file konfigurasi sebelum diedit:** Contoh `sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak`.
4. **Uji setiap layanan setelah diubah:** Jalankan `sshd -t`, `nginx -t`, `apache2ctl configtest`, `testparm -s`, dan cek `curl` / `ss -tulpn`.

---

## Checklist 5 Fase Hardening (Siap Pakai)

### Fase 1 — Triage & Pemetaan Awal (5–10 Menit)
- [ ] Cek informasi OS & user aktif: `uname -a`, `who`, `last -n 10`
- [ ] Petakan seluruh port terbuka: `sudo ss -tulpn`
- [ ] Daftar seluruh service aktif: `systemctl list-units --type=service --state=running`
- [ ] Catat layanan mana yang **wajib hidup** vs mana yang **mencurigakan/berbahaya**.

### Fase 2 — PAM, Akun, Sudoers, & SUID (15 Menit)
- [ ] Cek akun ber-UID 0: `awk -F: '($3 == 0) {print $1}' /etc/passwd` (hanya boleh `root`).
- [ ] Cek akun tanpa password: `sudo awk -F: '($2 == "") {print $1}' /etc/shadow`.
- [ ] Kunci/hapus akun tidak sah & cabut user biasa dari grup `sudo`/`docker`/`lxd`.
- [ ] Audit `sudoers`: `sudo grep -rnvE '^\s*(#|$)' /etc/sudoers /etc/sudoers.d/` (hapus `NOPASSWD: ALL` & GTFOBins, tambahkan `use_pty` & `logfile`).
- [ ] Cari binary SUID mencurigakan: `sudo find / -xdev -perm -4000 -type f 2>/dev/null`.
- [ ] Terapkan `pam_pwquality` (`minlen = 12`, `minclass = 3`), `pam_faillock` (`deny = 5`), dan `/etc/login.defs` (`PASS_MAX_DAYS 90`, `UMASK 027`).
- [ ] Cek *permission* file kredensial: `/etc/passwd` (`644`), `/etc/shadow` (`640`, `root:shadow`).

### Fase 3 — Dangerous Services & Default Service Configs (20 Menit)
- [ ] Matikan & hapus layanan lawas/berbahaya (`telnet`, `rsh`, `tftp`, `avahi`, `cups`, `ftp` jika tidak wajib).
- [ ] Audit *persistence*: `/etc/crontab`, `/etc/cron.*`, `/var/spool/cron/crontabs/`, dan `systemctl list-timers --all`.
- [ ] **SSH (`/etc/ssh/sshd_config`):** `PermitRootLogin no`, `PermitEmptyPasswords no`, `MaxAuthTries 3`, `X11Forwarding no`, `LogLevel VERBOSE` → uji dengan `sudo sshd -t && sudo systemctl reload ssh`.
- [ ] **Web Server:** Matikan banner versi (`server_tokens off` / `ServerTokens Prod`), matikan `autoindex`/`Indexes`, blokir `.git`/`.env`, pasang security headers.
- [ ] **Database:** Bind `127.0.0.1`, `local_infile = 0`, hapus anonymous user & database `test`.
- [ ] **FTP/SMB (jika aktif):** Matikan `anonymous_enable`, paksa `SMB2+` dan `guest ok = no`.
- [ ] Cek sticky bit `/tmp` (`1777`) dan opsi mount `/dev/shm` (`noexec,nosuid,nodev`).

### Fase 4 — Network Security & Kernel Hardening (10 Menit)
- [ ] Aktifkan firewall **UFW** (`default deny incoming`, `ufw limit 22/tcp`, buka hanya port wajib, `ufw logging on`, `ufw enable`).
- [ ] Pasang & aktifkan **`fail2ban`** untuk jail `[sshd]`.
- [ ] Terapkan `/etc/sysctl.d/99-hardening.conf` (`tcp_syncookies=1`, `rp_filter=1`, matikan `accept_redirects`, `randomize_va_space=2`, `protected_symlinks=1`) → `sudo sysctl --system`.

### Fase 5 — Logging, Auditd, & Verifikasi Akhir (10 Menit)
- [ ] Pastikan `rsyslog` aktif, `journald` persisten, dan permission `/var/log/` aman (`o-rwx`).
- [ ] Pasang **`auditd`** + aturan pemantauan `/etc/passwd`, `/etc/shadow`, `/etc/sudoers`, `/etc/pam.d/`, `/etc/ssh/sshd_config` → `sudo augenrules --load`.
- [ ] **Verifikasi Akhir (WAJIB):**
  - Uji login SSH di terminal baru (pastikan tidak terkunci!).
  - Jalankan `sudo ss -tulpn` & `sudo ufw status numbered`.
  - Pastikan semua layanan wajib merespons normal (`curl -I`, `systemctl is-active ...`).

---

## Referensi Cetak Cepat

Versi ringkas 1 halaman siap cetak dari SOP ini tersedia di koleksi PDF lokal portal:
- [Cheatsheet Cepat Linux Hardening (PDF)](../../pdfs/cheatsheet-linux-hardening.pdf)
