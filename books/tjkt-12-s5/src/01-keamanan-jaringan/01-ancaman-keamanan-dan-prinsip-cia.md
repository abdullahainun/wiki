# 1.1 Ancaman Keamanan & Prinsip CIA Triad

> **Target Belajar**: Memahami 3 pilar keamanan informasi (**CIA Triad**), mengenali serangan jaringan paling umum, serta mampu melakukan audit port terbuka pada server lab sendiri secara etis menggunakan `nmap`.

## 3 Pilar Keamanan Informasi (CIA Triad)

```mermaid
flowchart TB
    CIA["Keamanan Informasi (CIA Triad)"]
    CIA --> C["Confidentiality (Kerahasiaan — Enkripsi, Hak Akses)"]
    CIA --> I["Integrity (Keutuhan — Hash, Signature, Anti-Tamper)"]
    CIA --> A["Availability (Ketersediaan — Backup, Failover, Anti-DDoS)"]
```

- **Confidentiality**: Data hanya boleh dibaca pihak yang berwenang (dijaga dengan enkripsi TLS/SSH/VPN dan `chmod`).
- **Integrity**: Data tidak berubah secara tidak sah di tengah jalan atau di penyimpanan.
- **Availability**: Server dan jaringan tetap dapat diakses saat dibutuhkan (dijaga dengan backup rutin, failover, dan proteksi DDoS).

## Ancaman Jaringan Umum & Pencegahannya

| Ancaman | Cara Kerja Singkat | Langkah Mitigasi Utama |
| :--- | :--- | :--- |
| **Brute-Force SSH / Login** | Bot mencoba ribuan kombinasi password secara otomatis | SSH Key, matikan `PermitRootLogin`, pasang **`fail2ban`** |
| **MITM (*Man-in-the-Middle*)** | Penyerang menyadap/memodifikasi lalu lintas di Wi-Fi publik | Wajib gunakan **HTTPS (TLS)** dan **VPN** |
| **DDoS** | Membanjiri server dengan trafik palsu hingga lumpuh | Rate-limiting, Firewall, CDN/Cloudflare |
| **Ransomware** | Malware mengenkripsi seluruh data server & meminta tebusan | Patch rutin, *least privilege*, **Backup 3-2-1 offline** |
| **Port / Service Terbuka** | Layanan database (`3306`) terekspos langsung ke internet | Tutup semua port tidak perlu dengan **UFW / Firewall** |

## Audit Port Server Sendiri dengan `nmap`

Administrator wajib mengecek permukaan serangan (*attack surface*) server miliknya sendiri untuk memastikan tidak ada port sensitif yang tidak sengaja terbuka:

```bash
# Pasang nmap di mesin klien/admin lab
sudo apt update && sudo apt install -y nmap

# Pindai port TCP yang terbuka pada server lab milikmu sendiri
nmap -sV 192.168.56.10
```

> **Etika Keamanan Siber (Wajib Dipatuhi!)**: **JANGAN PERNAH** menjalankan `nmap` atau alat pemindaian keamanan terhadap server/jaringan milik orang lain tanpa izin tertulis. Gunakan hanya pada **VM lab milikmu sendiri**!

---

## Latihan & Evaluasi 1.1

1. Berikan masing-masing 1 contoh nyata gangguan yang melanggar pilar **Confidentiality**, **Integrity**, dan **Availability** di server sekolah!
2. Jalankan `nmap -sV` ke IP Ubuntu Server VM milikmu sendiri, lalu bandingkan daftar port yang ditemukan dengan output `sudo ss -tulnp` di dalam server. Pastikan tidak ada port tidak perlu yang terbuka!
