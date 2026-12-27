# 2.4 DNS Server (Bind9)

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami cara kerja DNS (*Forward* & *Reverse Zone*), mampu memasang dan mengonfigurasi **Bind9** di Ubuntu Server, memvalidasi file zona, serta mengujinya dari klien.

## Mengapa Kita Membutuhkan DNS Server?

Manusia jauh lebih mudah mengingat nama domain seperti `smkm.local` daripada deretan angka IP `192.168.56.10`. **DNS (*Domain Name System*)** berfungsi seperti "buku kontak telepon" internet yang menerjemahkan:
- **Forward Lookup**: Nama domain → Alamat IP (`smkm.local` → `192.168.56.10`).
- **Reverse Lookup**: Alamat IP → Nama domain (`192.168.56.10` → `smkm.local`).

Di Linux, layanan DNS Server yang paling standar dan banyak diujikan pada UKK TKJ/TJKT adalah **BIND9 (*Berkeley Internet Name Domain*)**.

```mermaid
sequenceDiagram
    participant C as Client (Browser)
    participant D as Bind9 (192.168.56.10)
    participant F as DNS Forwarder (8.8.8.8)

    C->>D: Berapa IP untuk smkm.local?
    D-->>C: 192.168.56.10 (dari zona lokal)

    C->>D: Berapa IP untuk google.com?
    D->>F: Teruskan query google.com
    F-->>D: 142.250.x.x
    D-->>C: 142.250.x.x
```

## Instalasi Bind9 & Izinkan di Firewall

```bash
sudo apt update
sudo apt install -y bind9 bind9utils dnsutils

# Izinkan layanan DNS (port 53 TCP & UDP) di UFW
sudo ufw allow Bind9
```

## File Konfigurasi Penting Bind9

Seluruh konfigurasi Bind9 terletak di `/etc/bind/`:
- `named.conf.options` — pengaturan global (seperti *forwarders* ke DNS internet `8.8.8.8`).
- `named.conf.local` — mendaftarkan zona domain lokal buatan kita.
- `db.local` & `db.127` — file template bawaan untuk membuat file zona forward & reverse.

## Langkah Konfigurasi DNS untuk `smkm.local`

### Langkah 1: Atur Forwarders di `named.conf.options`
Agar klien tetap bisa membuka situs internet (seperti `google.com`) meski DNS-nya diarahkan ke server kita, aktifkan *forwarders*:

```bash
sudo nano /etc/bind/named.conf.options
```

```text
options {
    directory "/var/cache/bind";

    forwarders {
        8.8.8.8;
        1.1.1.1;
    };

    allow-query { any; };
    dnssec-validation auto;
    listen-on-v6 { any; };
};
```

### Langkah 2: Daftarkan Zona di `named.conf.local`
```bash
sudo nano /etc/bind/named.conf.local
```

Tambahkan zona forward (`smkm.local`) dan zona reverse (`56.168.192.in-addr.arpa` — perhatikan 3 oktet IP dibalik):

```text
zone "smkm.local" {
    type master;
    file "/etc/bind/db.smkm.local";
};

zone "56.168.192.in-addr.arpa" {
    type master;
    file "/etc/bind/db.192";
};
```

### Langkah 3: Buat File Zona Forward (`/etc/bind/db.smkm.local`)
Salin dari template `db.local` lalu edit:
```bash
sudo cp /etc/bind/db.local /etc/bind/db.smkm.local
sudo nano /etc/bind/db.smkm.local
```

```text
$TTL    604800
@       IN      SOA     ns1.smkm.local. admin.smkm.local. (
                              2         ; Serial
                         604800         ; Refresh
                          86400         ; Retry
                        2419200         ; Expire
                         604800 )       ; Negative Cache TTL
;
@       IN      NS      ns1.smkm.local.
@       IN      A       192.168.56.10
ns1     IN      A       192.168.56.10
www     IN      A       192.168.56.10
portal  IN      A       192.168.56.10
```

> **Perhatian Tanda Titik (`.`)**: Pada file zona Bind9, nama domain lengkap (*FQDN*) **wajib diakhiri tanda titik** (misal `ns1.smkm.local.`). Jika titik lupa ditulis, Bind9 akan otomatis menambahkan `.smkm.local` lagi di belakangnya!

### Langkah 4: Buat File Zona Reverse (`/etc/bind/db.192`)
```bash
sudo cp /etc/bind/db.127 /etc/bind/db.192
sudo nano /etc/bind/db.192
```

```text
$TTL    604800
@       IN      SOA     ns1.smkm.local. admin.smkm.local. (
                              2         ; Serial
                         604800         ; Refresh
                          86400         ; Retry
                        2419200         ; Expire
                         604800 )       ; Negative Cache TTL
;
@       IN      NS      ns1.smkm.local.
10      IN      PTR     smkm.local.
```
*(Angka `10` adalah oktet terakhir dari IP server `192.168.56.10`.)*

### Langkah 5: Validasi Konfigurasi & Restart Bind9
Selalu validasi sebelum me-restart service!

```bash
# Cek sintaks file konfigurasi utama
sudo named-checkconf

# Cek sintaks zona forward dan reverse
sudo named-checkzone smkm.local /etc/bind/db.smkm.local
sudo named-checkzone 56.168.192.in-addr.arpa /etc/bind/db.192

# Jika semua OK, restart dan aktifkan Bind9
sudo systemctl enable --now bind9
sudo systemctl restart bind9
```

### Langkah 6: Pengujian DNS
Uji langsung ke DNS server lokal (`192.168.56.10`):

```bash
# Uji Forward Lookup
nslookup smkm.local 192.168.56.10
nslookup portal.smkm.local 192.168.56.10

# Uji Reverse Lookup
nslookup 192.168.56.10 192.168.56.10
```

Jika di komputer klien pengaturan **DNS Server** diubah menjadi `192.168.56.10`, sekarang kamu bisa langsung membuka `http://smkm.local` dan `http://portal.smkm.local` di browser tanpa perlu mengedit file `hosts` lagi!

---

## Latihan & Evaluasi 2.4

### A. Pertanyaan Pemahaman
1. Apa fungsi dari *record* **`A`**, **`NS`**, dan **`PTR`** pada konfigurasi Bind9?
2. Mengapa pada konfigurasi reverse zone untuk subnet `192.168.56.0/24`, nama zonanya ditulis `56.168.192.in-addr.arpa`?
3. Apa fungsi pengaturan `forwarders { 8.8.8.8; };` di `named.conf.options`?

### B. Tugas Praktikum
1. Konfigurasikan Bind9 di Ubuntu Server untuk domain `smkm.local` lengkap dengan subdomain `www`, `portal`, dan `files`.
2. Pastikan `named-checkconf` dan `named-checkzone` tidak menampilkan error.
3. Arahkan DNS komputer klien ke `192.168.56.10`, lalu uji akses `http://smkm.local` dan `http://portal.smkm.local` langsung dari browser.
