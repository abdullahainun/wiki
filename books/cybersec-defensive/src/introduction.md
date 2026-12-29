# Cyber Security 03: Defensive Security & Blue Team CTF

Selamat datang di modul **Defensive Security & Blue Team (Jeopardy CTF)**!

Buku ini melatih keterampilan investigasi, analisis binary, forensik digital, dan operasi keamanan siber (*Security Operations Center*). Keterampilan ini merupakan fondasi utama analis **Blue Team / DFIR / SOC Analyst** dalam mendeteksi, membedah, dan merespons insiden keamanan.

> **Prinsip Investigasi Blue Team**: Selalu bekerja pada **salinan (*copy*)** barang bukti digital, dokumentasikan hash (`sha256sum`) untuk menjaga integritas bukti, dan jalankan analisis sampel mencurigakan hanya di dalam **VM Sandbox terisolasi tanpa akses internet**.

## Peta Modul

```mermaid
flowchart LR
    M1["Modul 1\nReverse Engineering\n(Ghidra, GDB, Z3, Mobile)"] --> M2["Modul 2\nDigital Forensics\n(Carving, PCAP, OS, Volatility)"]
    M2 --> M3["Modul 3\nSOC & Log Forensics\n(Auth/Web/EVTX, SIEM Query)"]
```

1. **Modul 1 — Reverse Engineering**: Analisis statis (*Ghidra* & rekonstruksi algoritma dengan *Z3*), analisis dinamis (*GDB*, `strace`/`ltrace`), format low-level (ELF/PE/bytecode), arsitektur x86_64 & ARM, binary C/C++/Go/Rust, teknik melewati Anti-RE & *Binary Patching*, hingga *Mobile RE* (Kotlin, Flutter, Qt).
2. **Modul 2 — Digital Forensics & Malware Analysis**: *File Carving* (`binwalk`, `foremost`, `photorec`), *Network Forensics* (Wireshark/`tshark` pada PCAP/PCAPNG), *OS Forensics* (Browser, AppData, artefak Windows & Linux), *Memory Forensics* (**Volatility 3**), dan dasar analisis malware dengan **YARA**.
3. **Modul 3 — Security Operations Center (SOC)**: Investigasi *Log Forensics* (Linux `auth.log`, web `access.log`, Windows Event Log `.evtx`) serta pemanfaatan **SIEM** (Wazuh, ELK/OpenSearch, Splunk) untuk korelasi serangan.

## Referensi Pendamping

- **Reverse Engineering for Beginners (RE4B)** — Dennis Yurichev (`beginners.re`).
- **Volatility 3 Official Documentation** & **Wireshark User's Guide**.
- **SANS DFIR Posters** (*Windows Forensics*, *Linux Forensics*, *Memory Forensics*).
- **CyberDefenders** & **LetsDefend** — platform latihan investigasi DFIR & SOC.
