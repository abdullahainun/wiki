# 3.5 Manajemen Bandwidth (Simple Queue)

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu memahami konsep dasar *Quality of Service* (QoS), perbedaan `limit-at` (CIR) dan `max-limit` (MIR), mampu membatasi kecepatan per IP maupun per subnet dengan **Simple Queue**, serta memahami struktur **Parent-Child Queue**.

## Mengapa Manajemen Bandwidth Penting?

Bayangkan lab sekolah memiliki koneksi internet total **20 Mbps** yang dipakai oleh 20 komputer siswa. Tanpa manajemen bandwidth, cukup **1 siswa** yang mengunduh file besar atau menonton video 4K, seluruh koneksi di 19 komputer lainnya langsung melambat drastis (*lag*).

**Manajemen Bandwidth (QoS)** memastikan setiap pengguna atau kelompok jaringan mendapatkan jatah kecepatan yang adil dan terkendali.

## Memahami Istilah Kunci di MikroTik Queue

- **Target**: Alamat IP, subnet (`192.168.10.0/24`), atau interface yang ingin dibatasi.
- **Upload / Download (`max-limit`)**: Di CLI MikroTik, penulisan kecepatan selalu berurutan **`Upload/Download`**.
  - Contoh: `max-limit=2M/5M` berarti maksimal **Upload 2 Mbps** dan **Download 5 Mbps**.
- **CIR (`limit-at`)** — *Committed Information Rate*: Kecepatan **minimum yang dijamin** akan diterima klien bahkan saat jaringan sedang sangat padat.
- **MIR (`max-limit`)** — *Maximum Information Rate*: Batas kecepatan **maksimum** yang boleh dicapai klien saat masih ada sisa bandwidth di jaringan.

## 1. Simple Queue Sederhana (Per Subnet atau Per IP)

### Membatasi 1 Subnet (Contoh: Seluruh Jaringan Siswa Maksimal 5M/10M)
- **Winbox**: `Queues → tab Simple Queues` → klik **`+`**
  - Name: `limit-siswa`
  - Target: `192.168.10.0/24`
  - Target Upload Max Limit: `5M`, Target Download Max Limit: `10M`
- **CLI**:
  ```routeros
  /queue simple add name="limit-siswa" target=192.168.10.0/24 max-limit=5M/10M
  ```

### Membatasi 1 Komputer Spesifik (Contoh: PC-01 di `192.168.10.50`)
```routeros
/queue simple add name="pc-01" target=192.168.10.50/32 max-limit=1M/2M
```

> **Perhatian Urutan Queue**: Sama seperti Firewall, **Simple Queue diproses dari atas ke bawah**. Jika ada aturan spesifik untuk 1 IP (`192.168.10.50/32`), letakkan **di atas** aturan subnet (`192.168.10.0/24`) agar aturan spesifik tersebut tereksekusi lebih dulu!

## 2. Pembagian Bandwidth Berbagi (Parent & Child Queue)

Misalkan total bandwidth sekolah adalah **20 Mbps (Upload 10M / Download 20M)** dan ingin dibagi antara **Ruang Guru** dan **Lab Siswa** dengan jaminan minimum (*CIR*) sekaligus bisa saling meminjam sisa bandwidth (*MIR*):

```mermaid
flowchart TD
    P["TOTAL-BANDWIDTH (Parent: max 10M/20M)"]
    C1["RUANG-GURU (Child 1: CIR 5M/10M, MIR 10M/20M, Priority 1)"]
    C2["LAB-SISWA (Child 2: CIR 5M/10M, MIR 10M/15M, Priority 8)"]

    P --> C1
    P --> C2
```

Cara kerjanya:
- Saat **keduanya sibuk**, Guru dijamin mendapat minimal **10 Mbps** dan Siswa minimal **10 Mbps**.
- Saat **Lab Siswa kosong**, Ruang Guru bisa meminjam sisa bandwidth hingga maksimal **20 Mbps**.

### Konfigurasi CLI Parent-Child Queue
```routeros
# 1. Buat Parent Queue (total bandwidth)
/queue simple add name="TOTAL-BANDWIDTH" target=192.168.100.0/24,192.168.200.0/24 max-limit=10M/20M

# 2. Buat Child Queue untuk Ruang Guru (prioritas lebih tinggi: 1)
/queue simple add name="RUANG-GURU" target=192.168.100.0/24 parent="TOTAL-BANDWIDTH" limit-at=5M/10M max-limit=10M/20M priority=1/1

# 3. Buat Child Queue untuk Lab Siswa (prioritas standar: 8)
/queue simple add name="LAB-SISWA" target=192.168.200.0/24 parent="TOTAL-BANDWIDTH" limit-at=5M/10M max-limit=10M/15M priority=8/8
```

## Memantau & Menguji Queue

1. Buka `Queues → Simple Queues` di Winbox (perhatikan ikon indikator warna):
   - **Hijau**: Pemakaian < 50% dari `max-limit`.
   - **Kuning**: Pemakaian 51%–75%.
   - **Merah**: Pemakaian > 75% (bandwidth sedang dibatasi oleh router).
2. Dari komputer klien, jalankan uji kecepatan (`fast.com` atau `speedtest.net`) dan pastikan kecepatan unduh/unggah tidak melewati `max-limit`.

> **Catatan Penting (FastTrack)**: Jika pada RouterBoard bawaan terdapat aturan firewall `action=fasttrack-connection`, lalu lintas yang terkena FastTrack akan **melewati (bypass) Simple Queue** sehingga limit tidak bekerja. Nonaktifkan aturan FastTrack tersebut jika ingin menggunakan Simple Queue.

---

## Latihan & Evaluasi 3.5

### A. Pertanyaan Pemahaman
1. Apa perbedaan antara **`limit-at` (CIR)** dan **`max-limit` (MIR)** pada MikroTik Queue?
2. Jika tertulis `max-limit=3M/10M`, berapakah batas kecepatan **Download** dan berapakah batas **Upload**-nya?
3. Mengapa indikator warna merah pada Simple Queue di Winbox justru menandakan bahwa aturan pembatasan bandwidth kita sedang bekerja?

### B. Tugas Praktikum
1. Buat aturan Simple Queue untuk membatasi komputer klien milikmu maksimal **Upload 1 Mbps** dan **Download 2 Mbps** (`1M/2M`).
2. Lakukan tes kecepatan internet di klien (misal via `speedtest.net` atau download file) dan amati perubahan grafik traffic di tab **Traffic** pada jendela Simple Queue Winbox.
3. Buat struktur **Parent-Child Queue** untuk `TOTAL-LAB` (10M/20M) yang dibagi untuk `VLAN-GURU` dan `VLAN-SISWA`.
