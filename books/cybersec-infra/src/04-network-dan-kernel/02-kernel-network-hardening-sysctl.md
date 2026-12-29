# 4.2 Kernel Network Hardening dengan `sysctl`

> **Target Belajar**: Memahami parameter jaringan dan keamanan kernel Linux melalui `sysctl`, serta menerapkannya secara permanen di `/etc/sysctl.d/` sesuai rekomendasi *CIS Benchmark*.

## Apa Itu `sysctl`?

`sysctl` adalah mekanisme untuk membaca dan mengubah parameter kernel Linux secara langsung saat sistem berjalan (melalui `/proc/sys/`). Dengan `sysctl`, kita bisa mematikan perilaku jaringan yang rentan terhadap *spoofing*, *man-in-the-middle*, maupun *SYN flood* tanpa perlu memasang perangkat lunak tambahan.

## Parameter Hardening Kernel Wajib (CIS Benchmark)

Buat file konfigurasi khusus di `/etc/sysctl.d/99-hardening.conf` agar terpisah rapi dari konfigurasi bawaan OS:

```bash
sudo tee /etc/sysctl.d/99-hardening.conf > /dev/null << 'EOF'
# ==========================================
# 1. Network Hardening (IPv4 & IPv6)
# ==========================================

# Matikan IP forwarding (kecuali mesin ini berfungsi sebagai router/VPN gateway!)
net.ipv4.ip_forward = 0
net.ipv6.conf.all.forwarding = 0

# Tolak ICMP Redirects (mencegah serangan MITM / manipulasi tabel routing)
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv4.conf.all.secure_redirects = 0
net.ipv4.conf.default.secure_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0

# Tolak Source Routed Packets (mencegah pemalsuan jalur paket)
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0

# Aktifkan Reverse Path Filtering (mencegah IP Spoofing)
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# Aktifkan TCP SYN Cookies (perlindungan terhadap SYN Flood DoS)
net.ipv4.tcp_syncookies = 1

# Abaikan ICMP Broadcast Echo (mencegah Smurf Attack)
net.ipv4.icmp_echo_ignore_broadcasts = 1
net.ipv4.icmp_ignore_bogus_error_responses = 1

# Catat paket mencurigakan (Martian packets) ke log kernel
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1

# ==========================================
# 2. Memory & Kernel Process Hardening
# ==========================================

# Aktifkan ASLR penuh (mengacak alamat memori proses untuk mempersulit exploit)
kernel.randomize_va_space = 2

# Sembunyikan pointer alamat kernel & batasi akses dmesg hanya untuk root
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1

# Batasi ptrace (mencegah proses biasa mengintip memori proses lain)
kernel.yama.ptrace_scope = 1

# Mencegah serangan symlink/hardlink race condition di direktori bersama (/tmp)
fs.protected_symlinks = 1
fs.protected_hardlinks = 1
fs.suid_dumpable = 0
EOF
```

### Terapkan & Verifikasi Perubahan

```bash
# Muat ulang seluruh konfigurasi sysctl tanpa reboot
sudo sysctl --system

# Verifikasi beberapa parameter kunci
sysctl net.ipv4.tcp_syncookies net.ipv4.conf.all.rp_filter kernel.randomize_va_space
```

> **Perhatian:** Jika server tersebut memang berfungsi sebagai **router, Docker host, atau VPN gateway** (seperti `vpn-gateway` Tailscale), nilai `net.ipv4.ip_forward` **harus tetap `1`**. Selalu cek peran server sebelum mematikan IP forwarding!

---

## Latihan & Evaluasi 4.2

1. Apa fungsi parameter `net.ipv4.tcp_syncookies = 1` dan `net.ipv4.conf.all.rp_filter = 1`?
2. Kapan kita **tidak boleh** mengubah `net.ipv4.ip_forward = 0`?
3. **(Praktikum)** Terapkan `/etc/sysctl.d/99-hardening.conf` pada VM lab, jalankan `sudo sysctl --system`, lalu verifikasi bahwa `kernel.randomize_va_space` bernilai `2` dan `net.ipv4.conf.all.accept_redirects` bernilai `0`.
