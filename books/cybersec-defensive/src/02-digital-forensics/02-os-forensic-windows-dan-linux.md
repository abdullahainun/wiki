# 2.2 OS Forensic & Digital Artifact Discovery (Windows & Linux)

> **Target Belajar**: Mengetahui lokasi artefak digital penting pada **Windows** dan **Linux** — mencakup **Browser Forensics**, **AppData**, **aplikasi pihak ketiga**, serta jejak *persistence* dan riwayat eksekusi.

## 1. Browser Forensics (Chrome / Edge / Firefox)

Browser menyimpan riwayat kunjungan, unduhan, bookmark, cookie, dan sesi di dalam database **SQLite** (bisa dibuka menggunakan `sqlite3` atau *DB Browser for SQLite*):

| Browser | Lokasi Artefak (Windows) | Lokasi Artefak (Linux) | File Penting |
| :--- | :--- | :--- | :--- |
| **Chrome / Edge** | `%LOCALAPPDATA%\Google\Chrome\User Data\Default\` | `~/.config/google-chrome/Default/` | `History`, `Bookmarks`, `Cookies`, `Login Data`, `Web Data` |
| **Firefox** | `%APPDATA%\Mozilla\Firefox\Profiles\<id>.default\` | `~/.mozilla/firefox/<id>.default/` | `places.sqlite`, `cookies.sqlite`, `logins.json`, `key4.db` |

```bash
# Contoh membaca riwayat URL & unduhan dari file History Chrome via sqlite3
sqlite3 History "SELECT datetime(last_visit_time/1000000-11644473600,'unixepoch'), url, title FROM urls ORDER BY last_visit_time DESC LIMIT 20;"
sqlite3 History "SELECT target_path, tab_url FROM downloads;"
```

## 2. Windows OS & AppData / Third-Party App Forensics

Pada investigasi image Windows (mount read-only atau ekstrak dari disk/archive), periksa artefak prioritas berikut:

- **AppData (`C:\Users\<user>\AppData\`):**
  - `Roaming\Microsoft\Windows\Recent\` — file `.lnk` (*Shortcut*) yang mencatat file yang pernah dibuka beserta timestamp-nya.
  - `Roaming\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt` — **riwayat perintah PowerShell!**
  - `Roaming\Microsoft\Windows\Start Menu\Programs\Startup\` — folder *autostart* (sering dipakai malware untuk *persistence*).
  - **Third-Party Apps di `AppData\Roaming` & `AppData\Local`:** Data chat/cache/konfigurasi aplikasi seperti Discord, Telegram, VS Code (`Backups/`), FileZilla (`recentservers.xml`), KeePass (`.kdbx`), WinSCP, dan Postman.
- **Artefak Eksekusi & Sistem Windows:**
  - **Prefetch (`C:\Windows\Prefetch\*.pf`):** Membuktikan program apa saja yang pernah dijalankan beserta jumlah dan waktu eksekusinya.
  - **Recycle Bin (`C:\$Recycle.Bin\<SID>\`):** File `$I*` menyimpan nama asli & waktu hapus; file `$R*` menyimpan isi filenya.
  - **Registry Hives (`C:\Windows\System32\config\` & `NTUSER.DAT`):**
    - `SAM`: Daftar user lokal Windows.
    - `SOFTWARE\Microsoft\Windows\CurrentVersion\Run`: Program *autostart* sistem.
    - `NTUSER.DAT` (`Run`, `RecentDocs`, `TypedPaths`, `UserAssist`): Aktivitas spesifik per pengguna.
  - **Windows Event Logs:** `C:\Windows\System32\winevt\Logs\*.evtx` (terutama `Security.evtx`, `System.evtx`, `PowerShell/Operational.evtx`).

## 3. Linux OS Forensic & Digital Artifact Discovery

Pada sistem Linux, bukti aktivitas penyerang maupun pengguna umumnya tersebar pada file teks dan direktori berikut:

```bash
# 1. Riwayat perintah shell setiap user
cat /home/*/.bash_history /root/.bash_history /home/*/.zsh_history 2>/dev/null

# 2. Jejak login & sesi (baca binary log dengan perintah khusus)
last -f /var/log/wtmp          # Riwayat login sukses
lastb -f /var/log/btmp         # Riwayat login gagal (brute-force)

# 3. Jejak persistence (cron, systemd, SSH keys, profile scripts)
ls -la /home/*/.ssh/ /root/.ssh/
cat /etc/crontab /etc/rc.local 2>/dev/null
ls -la /etc/systemd/system/ /etc/cron.d/ /var/spool/cron/crontabs/

# 4. File yang baru dimodifikasi dalam 24 jam terakhir & file di /tmp
find / -xdev -mtime -1 -type f 2>/dev/null | grep -vE '^/(proc|sys|run)'
ls -la /tmp /var/tmp /dev/shm

# 5. Artefak aplikasi pihak ketiga Linux (VS Code, Vim, MySQL, Python, Browser)
cat ~/.viminfo ~/.mysql_history ~/.python_history 2>/dev/null
```

---

## Latihan & Evaluasi 2.2

1. Di mana letak riwayat perintah PowerShell pada sistem operasi Windows?
2. Apa perbedaan antara file `$I` dan `$R` di dalam folder `C:\$Recycle.Bin\`?
3. **(Praktikum)** Salin file `History` browser Chrome/Firefox milikmu sendiri ke `/tmp/test_history`, lalu jalankan query `sqlite3` untuk menampilkan 5 URL terakhir yang dikunjungi.
