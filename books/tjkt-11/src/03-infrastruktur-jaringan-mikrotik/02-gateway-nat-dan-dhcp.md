# 3.2 Gateway Internet, NAT, & DHCP

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu menghubungkan router MikroTik ke internet (WAN), mengonfigurasi IP LAN, membagikan koneksi internet ke klien dengan **NAT Masquerade**, serta membagikan IP otomatis dengan **DHCP Server**.

## Alur Kerja Router sebagai Internet Gateway

Agar komputer di jaringan lokal (IP Private `192.168.10.0/24`) dapat mengakses internet, router harus melakukan 5 tugas utama secara berurutan:

```mermaid
flowchart LR
    C["Client LAN (192.168.10.50)"] -->|"Gateway"| E2["ether2 (192.168.10.1)"]
    subgraph R["MikroTik Router"]
        E2 -->|"NAT Masquerade (srcnat)"| E1["ether1 (IP WAN)"]
    end
    E1 --> I(("Internet"))
```

1. **WAN (`ether1`)** mendapat IP & *default route* dari ISP (via DHCP Client atau IP Statis).
2. **DNS** diatur agar router dapat menerjemahkan domain.
3. **LAN (`ether2`)** diberi alamat IP Gateway (misal `192.168.10.1/24`).
4. **Firewall NAT (`masquerade`)** menerjemahkan IP Private klien menjadi IP WAN router saat keluar ke internet.
5. **DHCP Server** membagikan IP, Gateway, dan DNS secara otomatis kepada klien di `ether2`.

---

## Langkah Konfigurasi Lengkap

### Langkah 1: Konfigurasi WAN (DHCP Client pada `ether1`)
- **Winbox**: `IP → DHCP Client` → klik **`+`** → Interface: `ether1` → pastikan `Use Peer DNS` dan `Add Default Route: yes` aktif.
- **CLI**:
  ```routeros
  /ip dhcp-client add interface=ether1 disabled=no use-peer-dns=yes add-default-route=yes
  ```
- **Verifikasi** (pastikan router sendiri sudah bisa ping ke internet):
  ```routeros
  /ip dhcp-client print
  /ping 8.8.8.8 count=4
  ```

### Langkah 2: Konfigurasi DNS Router
Aktifkan `allow-remote-requests=yes` agar router juga bisa berperan sebagai DNS cache untuk klien LAN:
- **Winbox**: `IP → DNS` → Servers: `8.8.8.8`, `1.1.1.1` → centang **Allow Remote Requests**.
- **CLI**:
  ```routeros
  /ip dns set servers=8.8.8.8,1.1.1.1 allow-remote-requests=yes
  /ping google.com count=4
  ```

### Langkah 3: Pasang IP Address untuk Interface LAN (`ether2`)
- **Winbox**: `IP → Addresses` → klik **`+`** → Address: `192.168.10.1/24`, Interface: `ether2`.
- **CLI**:
  ```routeros
  /ip address add address=192.168.10.1/24 interface=ether2 comment="Gateway LAN Siswa"
  ```

### Langkah 4: Konfigurasi NAT Masquerade
Tanpa NAT, paket dari IP Private (`192.168.10.x`) akan ditolak oleh router ISP di internet!
- **Winbox**: `IP → Firewall → tab NAT` → klik **`+`**
  - Tab **General**: Chain = `srcnat`, Out. Interface = `ether1`
  - Tab **Action**: Action = `masquerade`
- **CLI**:
  ```routeros
  /ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade comment="NAT Internet"
  ```

### Langkah 5: Konfigurasi DHCP Server di `ether2`
- **Winbox** *(cara tercepat)*: `IP → DHCP Server` → klik tombol **DHCP Setup** → pilih `ether2` → klik Next terus sampai selesai (sesuaikan *Address Pool* jika perlu, misal `192.168.10.10-192.168.10.100`).
- **CLI**:
  ```routeros
  # 1. Buat IP Pool
  /ip pool add name=pool-siswa ranges=192.168.10.10-192.168.10.100

  # 2. Buat DHCP Server pada ether2
  /ip dhcp-server add name=dhcp-siswa interface=ether2 address-pool=pool-siswa disabled=no

  # 3. Atur parameter jaringan (Gateway & DNS yang dibagikan ke klien)
  /ip dhcp-server network add address=192.168.10.0/24 gateway=192.168.10.1 dns-server=192.168.10.1,8.8.8.8
  ```

## Pengujian dari Komputer Klien

Hubungkan komputer klien (atau VM Client) ke `ether2` dengan pengaturan IP **Automatic (DHCP)**:
1. Cek IP yang didapat klien (`ipconfig` di Windows / `ip a` di Linux) → harus berada di rentang `192.168.10.10`–`192.168.10.100` dengan Gateway `192.168.10.1`.
2. Uji `ping 192.168.10.1` (koneksi ke router).
3. Uji `ping 8.8.8.8` (koneksi ke internet / uji NAT).
4. Uji `ping google.com` atau buka browser (uji DNS).

> **Troubleshooting Cepat**:
> - Router bisa `ping 8.8.8.8`, tetapi **klien tidak bisa** → periksa aturan **NAT Masquerade** (pastikan `out-interface=ether1`).
> - Klien bisa `ping 8.8.8.8`, tetapi tidak bisa buka website → periksa pengaturan **DNS** (`allow-remote-requests=yes` dan `dns-server` di DHCP Network).

---

## Latihan & Evaluasi 3.2

1. Jelaskan fungsi **NAT Masquerade** pada jaringan lokal yang menggunakan alamat IP Private (`192.168.x.x`).
2. Apa yang terjadi jika kita lupa mencentang **Allow Remote Requests** di `IP → DNS`, padahal DHCP Server membagikan `192.168.10.1` sebagai DNS klien?
3. Konfigurasikan MikroTik agar:
   - `ether1` mendapatkan internet via DHCP Client.
   - `ether2` memiliki IP `192.168.10.1/24` dengan DHCP Server range `192.168.10.50-192.168.10.100`.
   - `ether3` memiliki IP `192.168.20.1/24` (statis untuk jaringan Server).
   - Klien pada `ether2` berhasil mendapatkan IP otomatis dan mengakses internet.
