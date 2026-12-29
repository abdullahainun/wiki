# 2.1 File Carving (`binwalk`, `foremost`, `photorec`) & Network Forensic (PCAP/PCAPNG)

> **Target Belajar**: Mampu memulihkan berkas tersembunyi atau terhapus menggunakan teknik **File Carving**, serta menganalisis rekaman paket jaringan (**PCAP/PCAPNG**) untuk mengekstrak bukti komunikasi dan objek yang ditransfer.

## 1. File Carving (Magic Bytes & Recovery)

Setiap format file memiliki tanda pengenal unik di awal byte-nya (*File Signature / Magic Bytes*), misalnya:
- **PNG:** `89 50 4E 47 0D 0A 1A 0A` (akhir: `IEND`)
- **JPEG:** `FF D8 FF` (akhir: `FF D9`)
- **ZIP / DOCX / APK:** `50 4B 03 04` (`PK..`)
- **PDF:** `25 50 44 46` (`%PDF`)
- **ELF:** `7F 45 4C 46`

**File Carving** memindai berkas mentah (gambar, firmware, disk image `.dd`/`.img`) untuk menemukan dan mengekstrak file yang tertanam atau sudah dihapus dari tabel direktori:

```bash
# 1. Identifikasi tipe file & metadata awal
file bukti.bin
exiftool bukti.bin

# 2. binwalk: sangat efektif untuk file tertanam (embedded files / firmware)
binwalk bukti.bin
binwalk -e bukti.bin              # Ekstrak otomatis ke folder _bukti.bin.extracted/

# 3. foremost: carving cepat berdasarkan header & footer standar
foremost -i disk.img -o output_foremost/

# 4. photorec (bagian dari paket testdisk): pemulihan disk image/partisi secara interaktif
photorec disk.img
```

> **Tip Praktis:** Jika sebuah gambar PNG/JPEG tampak rusak tidak bisa dibuka, cek 8 byte pertamanya dengan `xxd gambar.png | head -n 3` — soal CTF sering sengaja merusak 1–2 byte *magic header* atau ukuran dimensi gambar!

---

## 2. Network Forensic (PCAP / PCAPNG)

File `.pcap` atau `.pcapng` berisi rekaman lalu lintas jaringan. Analisis dapat dilakukan secara visual di **Wireshark** maupun cepat lewat CLI menggunakan **`tshark`**.

### Alur Triage Cepat PCAP
1. **Lihat gambaran protokol:** Di Wireshark buka **Statistics → Protocol Hierarchy** dan **Statistics → Conversations** (atau via CLI `tshark -r capture.pcap -q -z io,phs`).
2. **Ekstrak objek yang ditransfer:** Di Wireshark buka **File → Export Objects** (HTTP, SMB, IMF/Email, TFTP) — sering langsung menemukan file yang diunduh/dieksfiltrasi!
3. **Ikuti aliran percakapan:** Klik kanan paket → **Follow → TCP Stream** atau **HTTP Stream**.

### Filter Wireshark & `tshark` Paling Sering Dipakai

| Tujuan Analisis | Display Filter Wireshark |
| :--- | :--- |
| Hanya request HTTP (POST/GET) | `http.request` atau `http.request.method == "POST"` |
| Cari kata kunci di seluruh paket | `frame contains "flag"` atau `tcp contains "password"` |
| Analisis query DNS (deteksi DNS exfiltration) | `dns.qry.name` |
| Cek login FTP / Telnet / SMTP plaintext | `ftp or telnet or smtp` |
| Analisis koneksi TLS/HTTPS (SNI domain) | `tls.handshake.extensions_server_name` |
| Analisis ICMP (deteksi ICMP tunneling) | `icmp && data.len > 0` |

### Contoh Ekstraksi Cepat dengan `tshark`
```bash
# Ekstrak semua nama domain yang ditanyakan lewat DNS (cek exfiltrasi subdomain!)
tshark -r capture.pcapng -Y "dns.qry.name" -T fields -e dns.qry.name | sort -u

# Ekstrak seluruh objek HTTP ke folder ./http_files
tshark -r capture.pcapng --export-objects http,./http_files

# Jika tersedia file SSLKEYLOGFILE untuk mendekripsi traffic HTTPS/TLS:
tshark -r https.pcapng -o tls.keylog_file:sslkeys.log -Y "http2 or http"
```

---

## Latihan & Evaluasi 2.1

1. Mengapa `binwalk -e` atau `foremost` tetap mampu menemukan file di dalam sebuah disk image meskipun file tersebut sudah dihapus dengan `rm`?
2. Bagaimana cara mendeteksi teknik *DNS Exfiltration* (penyelundupan data lewat subdomain DNS) di dalam file PCAP menggunakan `tshark`?
3. **(Praktikum)** Unduh 1 file PCAP latihan dari PicoCTF / CyberDefenders, jalankan `tshark --export-objects http,./out`, dan periksa seluruh *TCP Stream* yang mencurigakan.
