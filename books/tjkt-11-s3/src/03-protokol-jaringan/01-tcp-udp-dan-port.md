# 3.1 TCP vs UDP & Port Jaringan

> **Target Belajar**: Memahami perbedaan karakteristik **TCP** dan **UDP** di Layer 4 (Transport), mekanisme *3-Way Handshake*, serta mengenali nomor port standar layanan jaringan.

## Perbandingan TCP vs UDP

| Aspek | **TCP** (*Transmission Control Protocol*) | **UDP** (*User Datagram Protocol*) |
| :--- | :--- | :--- |
| **Sifat Koneksi** | *Connection-oriented* (wajib jabat tangan dulu) | *Connectionless* (langsung kirim tanpa jabat tangan) |
| **Keandalan** | **Sangat andal** — paket hilang otomatis dikirim ulang & diurutkan | *Best-effort* — tidak ada pengiriman ulang jika paket hilang |
| **Kecepatan** | Sedikit lebih lambat karena ada pengecekan | **Sangat cepat** & latensi rendah |
| **Cocok Untuk** | Web (HTTP/HTTPS), SSH, Email, Transfer File (FTP/SMB) | Video call, Live Streaming, Game Online, DNS query, DHCP |

### TCP 3-Way Handshake

Sebelum data dikirim melalui TCP, klien dan server memastikan keduanya siap berkomunikasi melalui 3 langkah:

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: 1. SYN (Halo, boleh terhubung?)
    S-->>C: 2. SYN-ACK (Boleh, saya siap!)
    C->>S: 3. ACK (Oke, mulai kirim data!)
```

## Memahami Nomor Port Jaringan

Jika **IP Address** adalah alamat sebuah gedung kantor, maka **Port** (`0` – `65535`) adalah **nomor pintu/ruangan layanan** di dalam gedung tersebut.

### Daftar Port Standar (*Well-Known Ports*) Wajib Hafal!

| Port | Protokol | Layanan | Fungsi Singkat |
| :---: | :---: | :--- | :--- |
| **`22`** | TCP | **SSH / SFTP** | Remote terminal & transfer file terenkripsi |
| **`25`** | TCP | **SMTP** | Pengiriman email antar server |
| **`53`** | UDP / TCP | **DNS** | Menerjemahkan nama domain ke IP Address |
| **`67 / 68`** | UDP | **DHCP** | Pembagian IP Address otomatis |
| **`80`** | TCP | **HTTP** | Web Server (tanpa enkripsi) |
| **`443`** | TCP | **HTTPS** | Web Server terenkripsi (TLS/SSL) |
| **`445`** | TCP | **SMB / Samba** | Berbagi file & printer (Windows/Linux) |
| **`3306`** | TCP | **MySQL / MariaDB** | Database Server |
| **`8291`** | TCP | **Winbox** | Remote manajemen Router MikroTik |

---

## Latihan & Evaluasi 3.1

1. Mengapa aplikasi *video conference* (Zoom/Google Meet) dan *game online* lebih memilih **UDP** dibandingkan **TCP**?
2. Mengapa seorang administrator jaringan perlu menghafal nomor port standar (terutama saat nanti menyusun aturan Firewall di Semester 4)?
3. Sebutkan nomor port dan protokol transport (TCP/UDP) untuk: **SSH**, **DNS**, **HTTP**, **HTTPS**, dan **Winbox**.
