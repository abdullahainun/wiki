# 1.1 Pengertian, Jenis, & Topologi Jaringan

> **Target Belajar**: Memahami manfaat jaringan komputer, klasifikasi jaringan berdasarkan luas cakupan (PAN, LAN, MAN, WAN), serta kelebihan dan kekurangan tiap topologi jaringan.

## Apa itu Jaringan Komputer?

**Jaringan Komputer** adalah dua atau lebih perangkat komputasi (PC, laptop, server, printer, smartphone) yang saling terhubung melalui media kabel maupun nirkabel untuk **bertukar data**, **berbagi sumber daya (*resource sharing*)**, dan **berkomunikasi**.

## Jenis Jaringan Berdasarkan Cakupan Geografis

| Jenis | Kepanjangan | Cakupan Area | Contoh Nyata |
| :--- | :--- | :--- | :--- |
| **PAN** | *Personal Area Network* | 1–10 meter | Bluetooth HP ke headset, tethering laptop |
| **LAN** | *Local Area Network* | 1 ruangan / 1 gedung / kampus sekolah | Jaringan Lab TJKT & Ruang Guru SMK Maskumambang |
| **MAN** | *Metropolitan Area Network* | 1 kota | Jaringan antar-cabang bank dalam satu kota |
| **WAN** | *Wide Area Network* | Antar kota, negara, hingga benua | Internet global, jaringan kantor pusat ke cabang luar pulau |

## Topologi Jaringan

**Topologi** adalah cara perangkat-perangkat dalam jaringan dihubungkan secara fisik maupun logis. Di dunia nyata, **Topologi Star** dan **Tree (Extended Star)** adalah yang paling sering digunakan di sekolah dan perkantoran.

```mermaid
flowchart TB
    subgraph STAR["Topologi Star (Paling Umum di Lab)"]
        SW["Switch Pusat"]
        SW --- PC1["PC-1"]
        SW --- PC2["PC-2"]
        SW --- PC3["PC-3"]
        SW --- PC4["PC-4"]
    end

    subgraph TREE["Topologi Tree / Hierarki (Skala Gedung)"]
        R["Router Utama"]
        R --- SW1["Switch Lantai 1"]
        R --- SW2["Switch Lantai 2"]
        SW1 --- G1["Lab A"]
        SW2 --- G2["Lab B"]
    end
```

| Topologi | Kelebihan | Kekurangan |
| :--- | :--- | :--- |
| **Bus** | Hemat kabel | Jika kabel utama putus, seluruh jaringan mati; rawan *collision* |
| **Ring** | Aliran data satu arah teratur | Jika satu node/kabel putus, seluruh cincin terganggu |
| **Star** | Mudah *troubleshooting*; 1 PC rusak tidak mengganggu PC lain | Bergantung pada perangkat pusat (*Switch*) |
| **Mesh** | Sangat andal (*redundancy* tinggi, banyak jalur cadangan) | Sangat mahal dan rumit pengkabelannya |
| **Tree** | Sangat cocok untuk skala gedung/kampus bertingkat | Jika *backbone* atau router pusat mati, cabang di bawahnya ikut mati |

---

## Latihan & Evaluasi 1.1

1. Mengapa **Topologi Star** lebih dipilih untuk laboratorium komputer sekolah dibandingkan Topologi Bus?
2. Gambarkan sketsa sederhana topologi jaringan di lab sekolahmu (mulai dari modem ISP → router → switch → komputer siswa) dan sebutkan termasuk jenis topologi apa.
