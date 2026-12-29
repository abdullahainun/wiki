# Modul 2: Digital Forensics & Malware Analysis

**Digital Forensics & Incident Response (DFIR)** berfokus pada pemulihan, ekstraksi, dan rekonstruksi barang bukti digital — mulai dari berkas yang disembunyikan atau terhapus, rekaman lalu lintas jaringan, artefak sistem operasi Windows/Linux, isi memori RAM, hingga analisis sampel malware.

## Daftar Materi

1. **[2.1 File Carving (`binwalk`, `foremost`, `photorec`) & Network Forensic (PCAP/PCAPNG)](./01-file-carving-dan-network-forensic.md)** — Mengekstrak file tersembunyi/terhapus dari image mentah serta membedah paket jaringan dengan Wireshark & `tshark`.
2. **[2.2 OS Forensic & Digital Artifact Discovery (Windows & Linux)](./02-os-forensic-windows-dan-linux.md)** — Menelusuri jejak aktivitas pengguna di Browser, AppData, aplikasi pihak ketiga, Registry, dan sistem Linux.
3. **[2.3 Memory Forensic dengan Volatility 3](./03-memory-forensic-volatility.md)** — Menganalisis RAM dump untuk menemukan proses tersembunyi, koneksi jaringan, command-line, dan file yang dieksekusi di memori.
4. **[2.4 Dasar Malware Analysis (Static, Dynamic Sandbox, & YARA)](./04-malware-analysis-dasar.md)** — Metodologi triage sampel mencurigakan secara aman dan penulisan aturan deteksi YARA.
