# Modul 2: Administrasi Server Linux (ASJ)

Pada modul ini, siswa **Kelas 11 TKJ/TJKT** akan menerapkan teori jaringan dari Semester 3 dan keterampilan Linux CLI dari Modul 1 untuk membangun, mengonfigurasi, serta mengamankan berbagai **layanan server** di atas **Ubuntu Server**.

## Tujuan Pembelajaran

Setelah menyelesaikan modul ini, siswa diharapkan mampu:

1. Mengatur *hostname* dan konfigurasi **IP Statis** pada Ubuntu Server menggunakan `netplan`.
2. Mengelola server secara jarak jauh menggunakan **OpenSSH**, menerapkan *hardening* dasar, serta mengamankan port dengan **Firewall (`ufw`)**.
3. Membangun **Web Server (`Nginx`)** beserta konfigurasi **Virtual Host (Server Block)**.
4. Membangun **DNS Server (`Bind9`)** untuk menerjemahkan nama domain lokal ke alamat IP (*forward* & *reverse zone*).
5. Membangun **File Server (`Samba`)** lintas sistem operasi dan **DHCP Server** untuk distribusi IP otomatis.
6. Mengintegrasikan seluruh layanan dalam satu **Mini Proyek Server Sekolah**.

## Topologi Lab Praktikum

Seluruh praktikum pada Modul 2 menggunakan topologi sederhana berbasis Virtual Machine (VirtualBox / VMware):

```text
+-----------------------------------+        +-----------------------------------+
|      Ubuntu Server (VM 1)         |        |     Client Windows / Linux        |
|  Hostname : srv-smkm              |        |  IP : 192.168.56.20/24 (atau DHCP)|
|  Adapter 1: NAT (Internet)        |<------>|  DNS: 192.168.56.10               |
|  Adapter 2: Host-Only / Internal  |  LAN   |  Browser / Terminal / Explorer    |
|  IP Statis: 192.168.56.10/24      |        |                                   |
+-----------------------------------+        +-----------------------------------+
```

> **Catatan**: Sesuaikan nama interface (misal `enp0s8` atau `ens37`) dan subnet IP dengan pengaturan jaringan di lab sekolah masing-masing.

## Peta Materi

| Pertemuan / Bab | Topik | Layanan / Tool Utama |
| :--- | :--- | :--- |
| 2.1 | [IP Statis & Hostname](./01-ip-statis-dan-hostname.md) | `hostnamectl`, `netplan`, `ip` |
| 2.2 | [Remote Server (SSH) & Firewall](./02-ssh-server-dan-firewall.md) | `openssh-server`, `ssh-keygen`, `ufw` |
| 2.3 | [Web Server (Nginx) & Virtual Host](./03-web-server-nginx.md) | `nginx`, Server Blocks, `curl` |
| 2.4 | [DNS Server (Bind9)](./04-dns-server-bind9.md) | `bind9`, `named-checkzone`, `nslookup` |
| 2.5 | [File Server (Samba) & DHCP Server](./05-file-server-dan-dhcp.md) | `samba`, `isc-dhcp-server` |
| 2.6 | [Mini Proyek Terpadu ASJ](./06-mini-proyek-asj.md) | Integrasi seluruh layanan server |
