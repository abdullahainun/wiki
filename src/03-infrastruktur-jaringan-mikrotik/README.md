# Modul 3: Infrastruktur Jaringan & Router (AIJ)

Pada modul ini, siswa **Kelas 11 TKJ/TJKT** akan mempelajari perancangan dan konfigurasi infrastruktur jaringan menggunakan **MikroTik RouterOS**—perangkat router yang paling luas digunakan di sekolah, ISP lokal, dan ujian kompetensi (UKK TJKT).

> **Fleksibilitas Praktikum**: Seluruh materi dilengkapi **jalur menu Winbox** dan **perintah CLI RouterOS**, sehingga dapat dipraktikkan menggunakan **RouterBoard fisik** di lab maupun **MikroTik CHR (*Cloud Hosted Router*)** di VirtualBox / GNS3 / EVE-NG.

## Tujuan Pembelajaran

Setelah menyelesaikan modul ini, siswa diharapkan mampu:

1. Mengakses, mereset, mengamankan akun, serta melakukan *backup* konfigurasi MikroTik RouterOS.
2. Membangun **Internet Gateway** dengan DHCP Client/IP Statis, DNS, **NAT Masquerade**, dan **DHCP Server**.
3. Memisahkan lalu lintas jaringan menggunakan **VLAN** (*Virtual LAN*).
4. Mengamankan router dan jaringan lokal menggunakan aturan **Firewall Filter** (`input` & `forward`).
5. Mengatur pembagian kecepatan internet secara adil menggunakan **Manajemen Bandwidth (*Simple Queue*)**.
6. Menyelesaikan **Mini Proyek Terpadu AIJ** bergaya UKK.

## Topologi Lab Praktikum

```text
   [ Internet / ISP ]
           │
      ether1 (WAN — DHCP Client)
           │
+--------------------------------------+
|       MikroTik Router (R1-SMKM)      |
+--------------------------------------+
      │                         │
 ether2 (LAN Siswa)        ether3 (LAN Server/Guru)
 192.168.10.1/24           192.168.20.1/24
      │                         │
 [ PC Client / Lab ]       [ Ubuntu Server (Modul 2) ]
```

## Peta Materi

| Pertemuan / Bab | Topik | Fokus Utama |
| :--- | :--- | :--- |
| 3.1 | [Pengenalan MikroTik & Akses Awal](./01-pengenalan-mikrotik-dan-akses.md) | Winbox, CLI, Identity, User/Password, Backup |
| 3.2 | [Gateway Internet, NAT, & DHCP](./02-gateway-nat-dan-dhcp.md) | DHCP Client, IP Address, DNS, NAT Masquerade, DHCP Server |
| 3.3 | [Segmentasi Jaringan dengan VLAN](./03-vlan-dan-switching.md) | Konsep VLAN, Trunk vs Access, VLAN Interface |
| 3.4 | [Firewall Filter & Keamanan Jaringan](./04-firewall-filter-dan-keamanan.md) | Chain `input`/`forward`, proteksi router, isolasi subnet |
| 3.5 | [Manajemen Bandwidth (Simple Queue)](./05-manajemen-bandwidth.md) | CIR/MIR, Simple Queue, pembagian bandwidth lab |
| 3.6 | [Mini Proyek Terpadu AIJ](./06-mini-proyek-aij.md) | Integrasi Gateway + VLAN + Firewall + QoS |
