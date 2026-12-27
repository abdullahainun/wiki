# Modul 2: Routing Dinamis, Hotspot, & Failover MikroTik

Di Kelas 11 (Modul 3), kita sudah menguasai dasar MikroTik (Gateway, NAT, VLAN, Firewall, Simple Queue). Pada Kelas 12 ini, kita melangkah ke fitur **MikroTik tingkat lanjut** yang sangat sering ditemui di jaringan sekolah besar, kafe/hotel, dan ISP lokal: **Routing Dinamis OSPF**, **Hotspot**, serta **Dual-ISP Failover & Load Balancing**.

## Tujuan Pembelajaran

1. Memahami cara kerja **OSPF** dan mengonfigurasi pertukaran rute dinamis antar 2–3 Router MikroTik.
2. Membangun layanan **MikroTik Hotspot** lengkap dengan *User Profile*, limitasi bandwidth per user, dan *Walled Garden*.
3. Merancang koneksi **Dual-ISP Failover** agar internet sekolah otomatis berpindah ke ISP cadangan saat ISP utama mati.

## Peta Materi

| Bab | Topik | Fokus Utama |
| :--- | :--- | :--- |
| 2.1 | [Routing Dinamis dengan OSPF](./01-routing-dinamis-ospf.md) | Static vs Dynamic, Area 0 Backbone, konfigurasi OSPF |
| 2.2 | [MikroTik Hotspot & Manajemen User](./02-mikrotik-hotspot-dan-radius.md) | Hotspot Setup, User Profile, Walled Garden |
| 2.3 | [Failover Dual-ISP & Load Balancing](./03-failover-dan-load-balancing.md) | Distance & `check-gateway`, konsep Load Balancing PCC |
