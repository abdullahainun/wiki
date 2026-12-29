# Modul 2: Privileged Access Management (PAM) & Audit Akun

Manajemen hak akses adalah lini pertahanan pertama di sistem Linux. Sebagus apa pun firewall yang dipasang, server akan langsung jatuh jika terdapat akun *backdoor* ber-UID `0`, konfigurasi `sudoers` yang ceroboh (`NOPASSWD: ALL`), atau kebijakan kata sandi yang lemah.

## Daftar Materi

1. **[2.1 Audit User, Group, Sudoers, & SUID/SGID](./01-audit-user-sudoers-dan-suid.md)** — Mengidentifikasi akun mencurigakan, hak `sudo` berlebihan, serta binary SUID/SGID yang rawan *privilege escalation*.
2. **[2.2 Konfigurasi PAM: Password Policy & Account Lockout](./02-konfigurasi-pam-password-dan-lockout.md)** — Menerapkan kebijakan kompleksitas kata sandi (`pam_pwquality`), masa berlaku sandi (`/etc/login.defs`), dan penguncian akun otomatis (`pam_faillock`).
