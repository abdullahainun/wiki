# 5.1 Centralized Logging (`rsyslog`, `journald`) & Linux `auditd`

> **Target Belajar**: Memastikan log sistem tersimpan secara persisten, mengamankan hak akses direktori `/var/log/`, mengonfigurasi pengiriman log ke SIEM, serta memasang aturan audit kernel menggunakan **`auditd`**.

## 1. Memastikan `systemd-journald` Persisten

Secara bawaan pada beberapa distro, log `journald` hanya disimpan di RAM (`/run/log/journal`) dan hilang saat server reboot. Ubah menjadi persisten di `/etc/systemd/journald.conf`:

```ini
[Journal]
Storage=persistent
Compress=yes
ForwardToSyslog=yes
```

Terapkan perubahan:
```bash
sudo mkdir -p /var/log/journal
sudo systemctl restart systemd-journald
```

## 2. Memastikan `rsyslog` Aktif & Aman

`rsyslog` menulis log teks standar seperti `/var/log/auth.log` (login SSH, `sudo`, PAM) dan `/var/log/syslog`.

```bash
# Pastikan rsyslog terpasang dan berjalan
sudo apt install -y rsyslog
sudo systemctl enable --now rsyslog

# Pastikan permission log tidak bisa dibaca sembarang user (world-readable)
sudo chmod -R g-wx,o-rwx /var/log/
```

### Mengirim Log ke Server SIEM (Remote Syslog)
Agar log tetap aman meski server target dikompromikan, teruskan salinan log ke server SIEM (misal `soc-siem` di `<IP-SIEM>` port `514/tcp`):
```bash
# Buat file konfigurasi penerusan log
echo '*.* @@<IP-SIEM>:514' | sudo tee /etc/rsyslog.d/90-remote-siem.conf
sudo systemctl restart rsyslog
```
*(Tanda `@@` berarti protokol **TCP** yang lebih andal; `@` tunggal berarti **UDP**.)*

---

## 3. Pemantauan Kernel & File Sensitif dengan `auditd`

`auditd` (*Linux Audit Daemon*) mampu mencatat setiap perubahan pada file kritis (`/etc/passwd`, `/etc/shadow`, `/etc/sudoers`, `/etc/ssh/sshd_config`) beserta **siapa user-nya dan proses apa yang melakukannya**.

```bash
# 1. Pasang auditd
sudo apt install -y auditd audispd-plugins
sudo systemctl enable --now auditd

# 2. Tambahkan aturan pemantauan file kritis (CIS Benchmark)
sudo tee /etc/audit/rules.d/99-hardening.rules > /dev/null << 'EOF'
# Pantau perubahan identitas akun & grup
-w /etc/passwd -p wa -k identity
-w /etc/group -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/gshadow -p wa -k identity

# Pantau perubahan konfigurasi sudoers & PAM
-w /etc/sudoers -p wa -k scope
-w /etc/sudoers.d/ -p wa -k scope
-w /etc/pam.d/ -p wa -k pam_config

# Pantau perubahan konfigurasi SSH & log login
-w /etc/ssh/sshd_config -p wa -k sshd_config
-w /var/log/faillog -p wa -k logins
-w /var/log/lastlog -p wa -k logins

# Pantau eksekusi perintah dengan hak root (sudo/su)
-w /var/log/sudo.log -p wa -k actions
EOF

# 3. Muat aturan baru & verifikasi
sudo augenrules --load
sudo auditctl -l
```

### Cara Membaca Log Audit (Bekal Forensik & SOC)
```bash
# Cari seluruh kejadian yang terkait kunci 'identity' (perubahan /etc/passwd, dll.)
sudo ausearch -k identity -i

# Lihat ringkasan laporan autentikasi & kejadian audit
sudo aureport --auth
sudo aureport --summary
```

---

## Latihan & Evaluasi 5.1

1. Mengapa meneruskan log ke server SIEM terpisah (*centralized logging*) sangat penting dari sisi keamanan insiden?
2. Pada aturan `auditd` `-w /etc/sudoers -p wa -k scope`, apa arti dari flag `-w`, `-p wa`, dan `-k scope`?
3. **(Praktikum)** Pasang `auditd` beserta aturan `/etc/audit/rules.d/99-hardening.rules`, lakukan perubahan kecil pada user uji coba, lalu periksa jejaknya menggunakan `sudo ausearch -k identity -i`.
