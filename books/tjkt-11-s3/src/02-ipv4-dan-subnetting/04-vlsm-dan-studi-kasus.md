# 2.4 VLSM & Studi Kasus Jaringan Sekolah

> **Target Belajar**: Memahami konsep **VLSM (*Variable Length Subnet Mask*)** dan mampu merancang tabel pengalamatan IP yang efisien untuk berbagai ruangan dengan jumlah komputer berbeda-beda.

## Apa itu VLSM?

Pada subnetting biasa (*FLSM*), semua subnet dipaksa memiliki ukuran yang sama. Dengan **VLSM**, kita bisa membagi satu blok jaringan (misalnya `192.168.100.0/24`) menjadi beberapa subnet dengan **ukuran prefix berbeda-beda** sesuai kebutuhan tiap ruangan!

> **Aturan Emas VLSM**: Selalu urutkan kebutuhan ruangan dari **jumlah host TERBESAR ke TERKECIL** terlebih dahulu, lalu alokasikan blok IP secara berurutan tanpa tumpang tindih (*overlap*).

## Studi Kasus: Jaringan SMK Maskumambang (`192.168.100.0/24`)

Diberikan 1 blok jaringan induk **`192.168.100.0/24`** untuk dibagi ke 4 kebutuhan ruangan berikut:
1. **Lab TJKT**: 50 komputer + 1 gateway = **51 host**
2. **Ruang Guru**: 20 laptop + 1 gateway = **21 host**
3. **Ruang Server**: 6 server + 1 gateway = **7 host**
4. **Link Router R1 ↔ R2**: **2 host**

### Hasil Perancangan VLSM (Urut Terbesar → Terkecil)

```mermaid
flowchart LR
    IND["Induk: 192.168.100.0/24 (256 IP)"]
    IND --> A["Lab TJKT: .0/26 (62 host)"]
    IND --> B["Ruang Guru: .64/27 (30 host)"]
    IND --> C["Ruang Server: .96/28 (14 host)"]
    IND --> D["Link R1-R2: .112/30 (2 host)"]
    IND --> E["Sisa Cadangan: .116 – .255"]
```

| Urutan | Ruangan | Kebutuhan | Prefix | Subnet Mask | Network ID | Range Host Usable | Broadcast ID |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | **Lab TJKT** | 51 host | `/26` (62) | `.192` | `192.168.100.0` | `.1` – `.62` | `.63` |
| 2 | **Ruang Guru** | 21 host | `/27` (30) | `.224` | `192.168.100.64` | `.65` – `.94` | `.95` |
| 3 | **Ruang Server** | 7 host | `/28` (14) | `.240` | `192.168.100.96` | `.97` – `.110` | `.111` |
| 4 | **Link R1 ↔ R2** | 2 host | `/30` (2) | `.252` | `192.168.100.112` | `.113` – `.114` | `.115` |

Perhatikan betapa hematnya VLSM: dari 256 alamat IP, kita hanya memakai 116 alamat IP dan masih menyisakan **140 alamat IP cadangan** untuk pengembangan gedung baru!

---

## Latihan & Evaluasi 2.4

Diberikan blok jaringan induk **`172.16.10.0/24`**. Buatlah tabel alokasi IP menggunakan metode **VLSM** (urutkan dari terbesar ke terkecil!) untuk kebutuhan berikut:
- **Ruang TU**: 12 host
- **Lab RPL**: 100 host
- **Ruang Kepala Sekolah & Staf**: 5 host
- **Lab Multimedia**: 28 host
- **Link Router Utama ↔ Router Cabang**: 2 host
