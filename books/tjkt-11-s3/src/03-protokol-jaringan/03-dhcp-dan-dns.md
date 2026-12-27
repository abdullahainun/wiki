# 3.3 Cara Kerja DHCP & DNS

> **Target Belajar**: Memahami proses 4 langkah **DORA** pada DHCP untuk mendapatkan IP otomatis, serta cara kerja hierarki **DNS** dalam menerjemahkan nama domain menjadi alamat IP.

## Cara Kerja DHCP: Proses DORA

Ketika laptop baru terhubung ke Wi-Fi sekolah atau kabel LAN tanpa IP statis, ia melakukan percakapan 4 tahap dengan DHCP Server yang disingkat **DORA**:

```mermaid
sequenceDiagram
    participant C as Client (Belum Punya IP)
    participant S as DHCP Server (Router/Server)

    C->>S: 1. DISCOVER (Broadcast: Ada DHCP Server di sini?)
    S-->>C: 2. OFFER (Saya tawarkan IP 192.168.10.50 + Gateway + DNS)
    C->>S: 3. REQUEST (Oke, saya ambil IP 192.168.10.50 ya!)
    S-->>C: 4. ACKNOWLEDGE / ACK (Sah! IP berlaku selama Lease Time)
```

Parameter yang biasa dibagikan DHCP Server sekaligus kepada klien:
1. **IP Address** & **Subnet Mask**
2. **Default Gateway** (IP Router)
3. **DNS Server**
4. **Lease Time** (masa sewa IP sebelum diperbarui)

## Cara Kerja DNS (*Domain Name System*)

**DNS** menerjemahkan nama domain yang mudah diingat manusia (`smkm.sch.id`) menjadi alamat IP komputer (`192.168.56.10`). Struktur DNS berbentuk pohon terbalik secara hierarkis:

```mermaid
flowchart TD
    R[". (Root DNS Server)"]
    R --> COM[".com"]
    R --> ID[".id (ccTLD Indonesia)"]
    ID --> SCH[".sch.id (Sekolah)"]
    SCH --> SMKM["smkm.sch.id"]
    SMKM --> WWW["www.smkm.sch.id"]
    SMKM --> PORTAL["portal.smkm.sch.id"]
```

### Jenis DNS Record Paling Umum
- **`A` Record**: Memetakan domain ke alamat **IPv4** (contoh: `www.smkm.local` → `192.168.56.10`).
- **`AAAA` Record**: Memetakan domain ke alamat **IPv6**.
- **`CNAME` Record**: Alias dari satu domain ke domain lain.
- **`MX` Record**: Menunjukkan alamat server penerima email (*Mail Exchange*).
- **`PTR` Record**: Memetakan alamat IP kembali ke nama domain (*Reverse DNS*).

---

## Latihan & Evaluasi 3.3

1. Sebutkan kepanjangan dan penjelasan singkat 4 tahap **DORA** pada protokol DHCP!
2. Apa yang terjadi jika masa sewa (**Lease Time**) sebuah IP pada klien hampir habis?
3. Sebutkan fungsi dari DNS record **`A`**, **`MX`**, dan **`PTR`**.
