# 1.2 Arsitektur Lab Proxmox & Akses Remote Tailscale

> **Target Belajar**: Memahami desain lab virtual berbasis **Proxmox VE** yang terisolasi, penggunaan **Snapshot/Template** untuk latihan berulang, serta akses aman dari rumah menggunakan **Tailscale Subnet Router**.

## Mengapa Menggunakan Lab Virtual (Proxmox)?

Saat berlatih *Infrastructure Hardening*, *Web Exploitation*, atau *Malware Analysis*, kita membutuhkan server yang **sengaja dibuat rentan**. Menjalankannya di hypervisor seperti **Proxmox VE** memberikan 3 keuntungan utama:
1. **Isolasi Jaringan:** Layanan rentan tidak mengganggu jaringan produksi sekolah.
2. **Reset Instan (Snapshot & Template):** Jika konfigurasi firewall atau PAM terkunci (*lockout*) saat latihan, VM bisa dikembalikan ke kondisi awal dalam hitungan detik.
3. **Efisien & Terpusat:** Satu server fisik bisa menjalankan beberapa VM sekaligus (Target Hardening, Platform CTF, dan SIEM).

## Topologi Lab yang Direkomendasikan

```mermaid
flowchart LR
    subgraph REMOTE["Akses Remote (Terenskripsi VPN)"]
        S1["Laptop Siswa A"]
        S2["Laptop Siswa B"]
        ADM["Laptop Pembimbing"]
    end

    subgraph PVE["Server Proxmox Lab"]
        GW["LXC: vpn-gateway\n(Tailscale Subnet Router)"]
        subgraph VMBR0["Bridge vmbr0 (Subnet Lab: 192.168.50.0/24)"]
            VM1["VM: hardening-base\n(Ubuntu Server - Template)"]
            VM2["VM: ctf-hub\n(Docker: CTFd + Lab Web)"]
            VM3["VM: soc-siem\n(Wazuh / Splunk Free)"]
        end
        subgraph VMBR1["Bridge vmbr1 (Isolated / Tanpa Internet)"]
            VM4["VM: analysis-sandbox\n(Windows/Malware - Opsional)"]
        end
    end

    S1 -- "Tailscale" --> GW
    S2 -- "Tailscale" --> GW
    ADM -- "Tailscale" --> GW
    GW --> VMBR0
    VM1 -. "Syslog / Agent" .-> VM3
```

### Peran Masing-Masing Mesin
- **`hardening-base` (VM Ubuntu Server 22.04/24.04 — 2 vCPU, 2 GB RAM):** Dijadikan *Template* atau diberi snapshot `clean-vuln`. Gunakan VM penuh (bukan container) agar fitur kernel seperti `ufw`/`iptables`, `sysctl`, `systemd`, dan `auditd` berjalan 100% nyata.
- **`ctf-hub` (VM Ubuntu + Docker — 2–4 vCPU, 4 GB RAM):** Menjalankan **CTFd** sebagai papan skor simulasi *Jeopardy* serta container aplikasi web rentan (seperti OWASP Juice Shop).
- **`soc-siem` (VM Ubuntu — 4 vCPU, 6–8 GB RAM):** Menjalankan SIEM (seperti Wazuh All-in-One) untuk latihan *Log Forensics* dan *SIEM Utilization*.
- **`vpn-gateway` (LXC Debian/Ubuntu — 1 vCPU, 256–512 MB RAM):** Pintu masuk VPN terenkripsi agar lab dapat diakses aman dari rumah.

## Aturan Keamanan Akses Remote

> **Peringatan Keamanan:** Jangan pernah melakukan *port-forwarding* langsung ke Proxmox Web UI (port `8006`) atau ke VM target yang sengaja dibuat rentan ke internet publik. Gunakan VPN terenkripsi dengan pembatasan akses (*Access Control List*).

### Setup Tailscale Subnet Router di LXC Proxmox

1. **Buat LXC Unprivileged** (Debian 12 / Ubuntu 24.04) pada bridge `vmbr0` dengan IP statis (contoh: `192.168.50.2/24`).
2. **Aktifkan akses `/dev/net/tun`** di shell **Proxmox Host** sebelum menyalakan LXC dengan menambahkan 2 baris berikut ke `/etc/pve/lxc/<VMID>.conf`:
   ```ini
   lxc.cgroup2.devices.allow: c 10:200 rwm
   lxc.mount.entry: /dev/net/tun dev/net/tun none bind,create=file
   ```
3. **Nyalakan LXC, aktifkan IP forwarding, lalu pasang Tailscale:**
   ```bash
   # Aktifkan IP forwarding
   echo 'net.ipv4.ip_forward = 1' | tee -a /etc/sysctl.d/99-tailscale.conf
   echo 'net.ipv6.conf.all.forwarding = 1' | tee -a /etc/sysctl.d/99-tailscale.conf
   sysctl -p /etc/sysctl.d/99-tailscale.conf

   # Pasang Tailscale
   curl -fsSL https://tailscale.com/install.sh | sh

   # Jalankan sebagai Subnet Router (sesuaikan dengan subnet vmbr0)
   tailscale up --advertise-routes=192.168.50.0/24 --accept-dns=false
   ```
4. Buka **Tailscale Admin Console** → pilih mesin `vpn-gateway` → **Edit route settings** → setujui (*approve*) rute subnet `192.168.50.0/24` dan aktifkan **Disable key expiry**.
5. **Terapkan Principle of Least Privilege pada ACL Tailscale:** Batasi agar akun peserta hanya dapat mengakses IP VM lab (`hardening-base`, `ctf-hub`, `soc-siem`), bukan IP Proxmox Host (`:8006`).

---

## Latihan & Evaluasi 1.2

1. Mengapa target latihan *Linux Hardening* lebih disarankan menggunakan **VM penuh** dibandingkan container Docker/LXC biasa?
2. Apa risiko utama jika Proxmox Web UI (`8006`) atau VM target latihan di-*port-forward* langsung ke internet publik?
3. **(Praktikum)** Setelah terhubung ke jaringan lab via VPN, uji konektivitas ke VM target menggunakan `ping` dan `ssh <user>@<IP-VM-LAB>`.
