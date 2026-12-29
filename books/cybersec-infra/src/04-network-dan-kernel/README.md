# Modul 4: Network Service Security & Kernel Hardening

Selain mengamankan konfigurasi masing-masing aplikasi, lapisan jaringan (*network layer*) dan kernel Linux harus diperkuat untuk menahan pemindaian (*scanning*), *brute-force*, *IP spoofing*, dan serangan *SYN flood*.

## Daftar Materi

1. **[4.1 Firewall Host-Based (UFW & iptables) + Fail2ban](./01-firewall-ufw-iptables-dan-fail2ban.md)** — Menerapkan prinsip *default-deny* pada lalu lintas masuk serta pemblokiran otomatis penyerang berbasis log.
2. **[4.2 Kernel Network Hardening dengan sysctl](./02-kernel-network-hardening-sysctl.md)** — Menguatkan stack TCP/IP kernel Linux terhadap *IP spoofing*, *ICMP redirect*, *SYN flood*, dan *ASLR*.
