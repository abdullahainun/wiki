# 4.3 Simulasi Jaringan (Packet Tracer / GNS3)

> **Target Belajar**: Mampu membangun simulasi jaringan 2 Router + 2 Switch + 4 PC menggunakan **Cisco Packet Tracer** (atau GNS3), mengatur IP Address, Gateway, dan Static Routing, serta memverifikasi konektivitas dengan `ping`.

## Mengapa Belajar Memakai Simulator?

Sebelum menyentuh router fisik atau server sungguhan di lab, **Cisco Packet Tracer** dan **GNS3** memungkinkan kita merancang, mencoba berbagai topologi kompleks, serta melihat perjalanan paket (*Simulation Mode*) secara visual tanpa risiko merusak perangkat keras.

## Praktik Terpandu: Menghubungkan 2 Lab dengan 2 Router

Bangun topologi berikut di **Cisco Packet Tracer**:
- **Lab A (Kiri)**: `PC-A1` (`192.168.10.10/24`, GW `.10.1`), `PC-A2` (`192.168.10.11/24`, GW `.10.1`) → terhubung ke `Switch-A` → `Router R1` (`Gig0/0`: `192.168.10.1/24`).
- **Link Antar-Router**: `R1 (Gig0/1: 10.0.0.1/30)` ↔ `R2 (Gig0/1: 10.0.0.2/30)` (gunakan kabel *Cross-Over*).
- **Lab B (Kanan)**: `Router R2` (`Gig0/0`: `192.168.20.1/24`) → `Switch-B` → `PC-B1` (`192.168.20.10/24`, GW `.20.1`), `PC-B2` (`192.168.20.11/24`, GW `.20.1`).

### Langkah Konfigurasi Ringkas di CLI Router (Cisco Packet Tracer)

**Pada Router R1**:
```text
enable
configure terminal
hostname R1
interface gig0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
interface gig0/1
 ip address 10.0.0.1 255.255.255.252
 no shutdown
exit
ip route 192.168.20.0 255.255.255.0 10.0.0.2
end
write memory
```

**Pada Router R2**:
```text
enable
configure terminal
hostname R2
interface gig0/0
 ip address 192.168.20.1 255.255.255.0
 no shutdown
exit
interface gig0/1
 ip address 10.0.0.2 255.255.255.252
 no shutdown
exit
ip route 192.168.10.0 255.255.255.0 10.0.0.1
end
write memory
```

### Verifikasi Pengujian
1. Pastikan seluruh titik indikator kabel berubah menjadi **hijau** (ingat perintah `no shutdown` pada interface router!).
2. Buka **Desktop → Command Prompt** di `PC-A1`, lalu jalankan:
   - `ping 192.168.10.1` (uji gateway sendiri)
   - `ping 10.0.0.2` (uji router seberang)
   - `ping 192.168.20.10` (uji `PC-B1` di Lab B — harus **Reply**!)
3. Jalankan `show ip route` di R1 dan R2 untuk memastikan entri `S` (Static) sudah muncul.

---

## Latihan & Evaluasi 4.3

1. Mengapa pada Router Cisco di Packet Tracer, interface tetap berwarna merah meski sudah diberi IP Address jika kita lupa mengetik perintah `no shutdown`?
2. Bangun simulasi 2 Router di atas, lalu uji dengan `tracert 192.168.20.10` dari `PC-A1` untuk melihat daftar IP router yang dilalui paket!
