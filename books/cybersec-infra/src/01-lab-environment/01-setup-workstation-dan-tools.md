# 1.1 Setup Workstation & Tools Cyber Security

> **Target Belajar**: Menyiapkan workstation Linux (Ubuntu/Kali) yang seragam dengan seluruh perkakas inti untuk praktikum Infrastructure Hardening, Offensive CTF, dan Defensive CTF.

## Memilih Sistem Operasi Workstation

Untuk praktikum Cyber Security, ada dua pilihan umum yang stabil:
1. **Kali Linux (VM / Bare-metal):** Sebagian besar perkakas keamanan jaringan, web, dan forensik sudah terpasang secara bawaan.
2. **Ubuntu Desktop / WSL2 + VM:** Ringan, sangat stabil untuk penggunaan harian, dan seluruh perkakas keamanan dapat dipasang secara selektif melalui `apt` dan `pip`.

## Peta Perkakas Wajib per Bidang

| Bidang | Perkakas Utama | Fungsi Ringkas |
| :--- | :--- | :--- |
| **Hardening & Sistem** | `openssh-client`, `nmap`, `curl`, `jq`, `ripgrep` | Remote SSH, audit port terbuka, parsing log/JSON |
| **Web Exploitation** | Burp Suite Community, `ffuf`, `sqlmap`, `websocat`, FoxyProxy | Intercept HTTP/HTTPS, fuzzing direktori, uji injeksi |
| **Cryptography** | Python 3 (`pycryptodome`, `sympy`, `gmpy2`, `z3-solver`), CyberChef | Skrip kriptanalisis matematis & decoding cepat |
| **Binary & Reverse Eng.** | `gdb` + `pwndbg`, `ghidra`, `checksec`, `ROPgadget`, `patchelf`, `strace`, `ltrace`, `jadx` | Debugging, dekompilasi binary C/Go/Rust & APK Android |
| **Digital Forensics** | `wireshark`, `tshark`, `binwalk`, `foremost`, `testdisk` (`photorec`), `exiftool`, `sleuthkit`, `volatility3`, `yara` | Analisis PCAP, file carving, artefak OS, dan memori RAM |

## Instalasi Cepat di Ubuntu / Debian / Kali

Jalankan perintah berikut untuk memasang perkakas dasar melalui `apt`:

```bash
# 1. Perbarui indeks paket & pasang utilitas sistem, jaringan, dan forensik
sudo apt update && sudo apt install -y \
  git curl wget jq ripgrep tmux vim \
  nmap netcat-openbsd tcpdump tshark wireshark \
  binwalk foremost testdisk exiftool sleuthkit yara \
  gdb ltrace strace patchelf file binutils \
  python3 python3-pip python3-venv default-jdk

# 2. Buat Python Virtual Environment khusus Cyber Security agar tidak bentrok dengan paket OS
python3 -m venv ~/cyber-venv
source ~/cyber-venv/bin/activate

# 3. Pasang library Python inti (Crypto, Pwn, RE, Memory Forensics)
pip install --upgrade pip
pip install pwntools pycryptodome sympy z3-solver ropper volatility3
```

> **Tips Kenyamanan:** Tambahkan alias `alias cyber='source ~/cyber-venv/bin/activate'` di file `~/.bashrc` agar lingkungan Python dapat diaktifkan cukup dengan mengetik `cyber`.

### Pemasangan Tambahan (Manual / Opsional)
- **pwndbg (Plugin GDB):**
  ```bash
  git clone https://github.com/pwndbg/pwndbg ~/tools/pwndbg
  cd ~/tools/pwndbg && ./setup.sh
  ```
- **Burp Suite Community & Ghidra:** Unduh versi terbaru dari situs resmi PortSwigger dan NSA Ghidra (membutuhkan `default-jdk`).
- **CyberChef Offline:** Unduh rilis HTML tunggal dari repositori resmi GCHQ CyberChef agar tetap bisa dipakai tanpa koneksi internet.

---

## Latihan & Evaluasi 1.1

1. Mengapa penggunaan Python *Virtual Environment* (`venv`) lebih disarankan dibandingkan memasang paket Python secara global dengan `sudo pip install`?
2. **(Praktikum)** Verifikasi bahwa seluruh perkakas dasar sudah aktif dengan menjalankan pengecekan versi:
   ```bash
   nmap --version && tshark --version && binwalk --help | head -n 3
   source ~/cyber-venv/bin/activate && python3 -c "import pwn, Crypto, z3; print('OK')"
   ```
