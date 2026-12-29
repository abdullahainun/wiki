# 3.1 Log Forensics (Linux `auth`/`syslog`, Web Access Log, & Windows EVTX)

> **Target Belajar**: Mampu menganalisis log autentikasi Linux, log akses Web Server (Nginx/Apache), dan **Windows Event Log (`.evtx`)** secara cepat untuk menemukan jejak *brute-force*, injeksi web, *privilege escalation*, dan *persistence*.

## 1. Analisis Linux Auth Log (`/var/log/auth.log`)

File `auth.log` (Ubuntu/Debian) atau `/var/log/secure` (RHEL/CentOS) mencatat seluruh login SSH, penggunaan `sudo`, `su`, dan pembuatan akun baru.

```bash
# 1. Hitung 10 IP dengan percobaan login SSH gagal terbanyak (deteksi brute-force)
grep "Failed password" auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -n 10

# 2. Cari login SSH yang BERHASIL (cek apakah brute-force akhirnya tembus!)
grep "Accepted " auth.log

# 3. Audit seluruh perintah sudo & pembuatan user baru
grep -E "sudo:|useradd|usermod|adduser" auth.log
```

## 2. Analisis Web Server Access Log (`access.log`)

Format standar Nginx/Apache menyimpan: `IP - - [Timestamp] "METHOD /path HTTP/1.1" STATUS BYTES "Referer" "User-Agent"`.

```bash
# 1. Cari IP pengirim request terbanyak (indikasi scanning / fuzzing)
awk '{print $1}' access.log | sort | uniq -c | sort -nr | head -n 10

# 2. Cari indikasi serangan Web (SQLi, Path Traversal, LFI, Webshell, Scanner)
grep -iE "(union.*select|sleep\(|benchmark\(|\.\./|/etc/passwd|cmd=|whoami|sqlmap|nikto|gobuster|ffuf)" access.log

# 3. Cek request POST yang menghasilkan status 200/302 (sering jadi titik masuk upload/login!)
grep '"POST ' access.log | grep -E ' (200|302) '

# 4. Urutkan User-Agent paling unik (deteksi tool otomatis / anomali)
awk -F'"' '{print $6}' access.log | sort | uniq -c | sort -nr | head -n 15
```

> **Tip Investigasi:** Jika kamu menemukan IP penyerang (misal `10.0.2.55`), filter seluruh aktivitas IP tersebut secara kronologis (`grep "^10.0.2.55 " access.log`) untuk melihat **alur lengkap serangannya** dari awal recon hingga akses webshell!

## 3. Analisis Windows Event Log (`.evtx`)

Di Linux, file `.evtx` dapat dibaca dengan **`evtx_dump`** (JSON) + `jq`, atau dipindai otomatis dengan **`chainsaw`** / **`hayabusa`**.

### Daftar Windows Event ID Wajib Hafal (SOC & DFIR)

| Event ID | Sumber Log | Arti Kejadian | Kenapa Penting? |
| :--- | :--- | :--- | :--- |
| **4624** | Security | Login berhasil (*Logon Type*: `2`=Lokal, `3`=Network/SMB, `10`=RDP) | Melacak *lateral movement* & akses remote |
| **4625** | Security | Login gagal | Mendeteksi *brute-force* & *password spraying* |
| **4648** | Security | Login menggunakan kredensial eksplisit (`runas`) | Sering muncul saat penyerang berpindah akun |
| **4672** | Security | Hak akses istimewa (*Special Privileges*) diberikan ke sesi login | Menandakan akun bertipe Administrator berhasil masuk |
| **4688** | Security | Proses baru dibuat (*Process Creation*) | Melihat program & argumen perintah yang dijalankan |
| **4720** | Security | Akun user baru dibuat | Deteksi akun *backdoor* |
| **4732** | Security | User ditambahkan ke grup lokal (misal `Administrators`) | Deteksi *privilege escalation* |
| **7045** | System | Windows Service baru dipasang | Teknik *persistence* paling klasik |
| **1102** | Security | Audit log dibersihkan (*Security log was cleared*) | Indikasi kuat penyerang berusaha menghapus jejak! |
| **4104** | PowerShell | *Script Block Logging* | Menampilkan isi skrip PowerShell yang dieksekusi |
| **1 / 3 / 11** | **Sysmon** | `1`=Process Create, `3`=Network Connect, `11`=File Create | Log telemetri paling detail untuk investigasi SOC |

---

## Latihan & Evaluasi 3.1

1. Pada `auth.log`, jika sebuah IP melakukan 500 kali `Failed password` lalu diikuti 1 kali `Accepted password`, apa kesimpulan investigasinya?
2. Pada Windows Security Log, apa perbedaan makna antara **Event ID 4624 (Logon Type 3)** dan **Event ID 4624 (Logon Type 10)**?
3. **(Praktikum)** Ambil sampel `access.log` (atau log web di VM lab-mu), lalu gunakan kombinasi `awk`, `grep`, `sort`, dan `uniq -c` untuk menemukan top-5 IP, top-5 URL yang diakses, serta seluruh request yang berstatus HTTP `404` dan `500`.
