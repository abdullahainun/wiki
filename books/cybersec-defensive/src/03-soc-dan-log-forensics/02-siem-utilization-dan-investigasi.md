# 3.2 SIEM Utilization (Wazuh / ELK / Splunk Query & Investigasi Insiden)

> **Target Belajar**: Memahami peran **SIEM (*Security Information and Event Management*)**, menulis query pencarian cepat di **Wazuh/ELK (KQL/Lucene)** dan **Splunk (SPL)**, serta menyusun kronologi investigasi insiden secara sistematis.

## Bagaimana SIEM Bekerja?

```mermaid
flowchart LR
    S1["Server Linux\n(auth.log, nginx, auditd)"] --> COL["Log Forwarder /\nWazuh Agent"]
    S2["Endpoint Windows\n(EVTX, Sysmon)"] --> COL
    S3["Firewall / Proxy"] --> COL
    COL --> SIEM["SIEM Engine\n(Indexing, Normalization,\nCorrelation Rules)"]
    SIEM --> SOC["SOC Analyst Dashboard\n(Alert Triage & Hunting)"]
```

Keunggulan SIEM dibanding membaca log satu per satu di server:
1. **Terpusat & Terindeks:** Jutaan baris log dari puluhan mesin dapat dicari dalam hitungan detik.
2. **Normalisasi Field:** Field seperti `source.ip`, `user.name`, `rule.level`, atau `event.id` seragam sehingga mudah difilter.
3. **Korelasi & Alerting:** Otomatis menaikkan peringatan (*alert*) bila pola tertentu terjadi (misal 10 gagal login dalam 1 menit diikuti 1 sukses login).

---

## 1. Cheatsheet Query Wazuh / ELK / OpenSearch (KQL & Lucene)

Di antarmuka **Discover** pada Wazuh Dashboard atau Kibana/OpenSearch:

```text
# 1. Cari seluruh alert dengan tingkat keparahan tinggi (level >= 10)
rule.level >= 10

# 2. Cari aktivitas dari IP sumber tertentu (pivot dari IP penyerang)
data.srcip: "192.168.50.99"

# 3. Deteksi brute-force SSH atau autentikasi gagal di Wazuh
rule.groups: "authentication_failed" AND agent.name: "web-server-01"

# 4. Cari event spesifik Windows (misal pembuatan user baru Event ID 4720)
data.win.system.eventID: "4720"

# 5. Cari indikasi serangan web (SQLi / XSS / Path Traversal) pada log web
rule.groups: "web" AND (data.url: *union* OR data.url: *etc/passwd*)

# 6. Exclude noise / false positive dengan NOT
rule.groups: "sshd" AND NOT data.srcip: "192.168.50.1"
```

---

## 2. Cheatsheet Query Splunk (SPL)

Di antarmuka **Search & Reporting** pada Splunk (seperti pada skenario *Boss of the SOC / BOTS*):

```spl
# 1. Hitung jumlah event per sourcetype (langkah pertama untuk tahu log apa saja yang tersedia!)
index=* | stats count by sourcetype

# 2. Cari top 10 IP sumber pada log web atau firewall
index=main sourcetype=access_combined | top limit=10 clientip

# 3. Filter IP penyerang dan urutkan secara kronologis (reverse = paling lama ke terbaru)
index=main src_ip="10.0.2.55" | table _time, sourcetype, uri_path, status, user | reverse

# 4. Cari login gagal Windows (EventCode=4625) dan kelompokkan per user & IP
index=wineventlog EventCode=4625 | stats count by Account_Name, Source_Network_Address | sort -count

# 5. Deteksi eksekusi PowerShell yang ter-encode (-enc / -EncodedCommand)
index=sysmon EventCode=1 Image="*powershell.exe" CommandLine="*-enc*"
| table _time, ComputerName, User, ParentImage, CommandLine
```

---

## 3. Alur Investigasi Insiden 5 Langkah (Untuk Soal SOC)

Saat menghadapi skenario investigasi SOC di CTF maupun dunia nyata, ikuti pola **5W + 1H**:
1. **Set Rentang Waktu (*Time Picker*):** Pastikan *time range* SIEM mencakup seluruh periode kejadian (di CTF sering kali log berasal dari bulan/tahun tertentu — jangan biarkan di *"Last 15 minutes"*!).
2. **Triage Alert & Sourcetype:** Lihat daftar `sourcetype` / `rule.groups` dan alert berlevel tertinggi untuk menemukan **titik awal (*Initial Access*)**.
3. **Pivot dari Indikator Kunci:** Begitu menemukan 1 IP penyerang, username mencurigakan, atau PID proses jahat, lakukan *filter/pivot* terhadap indikator tersebut di seluruh indeks log.
4. **Rekonstruksi Timeline (*Kill Chain*):** Urutkan kejadian dari waktu terawal ke terakhir: *Recon → Initial Access → Execution → Persistence → Privilege Escalation → Exfiltration*.
5. **Verifikasi Jawaban:** Pastikan bukti yang dikutip (IP, nama file, hash, timestamp UTC, perintah yang dijalankan) diverifikasi langsung dari *raw log*.

---

## Latihan & Evaluasi 3.2

1. Mengapa kesalahan paling umum pemula saat membuka dashboard SIEM pada tantangan SOC adalah tidak mendapatkan hasil pencarian sama sekali? *(Petunjuk: perhatikan Time Picker!)*
2. Pada Splunk SPL, apa kegunaan perintah awal `index=* | stats count by sourcetype`?
3. **(Praktikum)** Buka dashboard **Wazuh** (`soc-siem` di lab Proxmox) atau latihan gratis di **LetsDefend / CyberDefenders**, lalu coba lakukan *pivot* dari satu IP sumber penyerang untuk menyusun kronologi 3 peristiwa berurutan.
