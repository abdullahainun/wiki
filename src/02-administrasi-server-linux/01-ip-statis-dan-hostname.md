# 2.1 IP Statis & Hostname

> **Target Belajar**: Setelah menyelesaikan bab ini, kamu mampu mengganti *hostname* server dan mengatur alamat **IP Statis** secara permanen di Ubuntu Server menggunakan `netplan`.

## Mengapa Server Wajib Menggunakan IP Statis?

Berbeda dengan laptop/HP yang boleh menerima IP berubah-ubah lewat **DHCP**, sebuah **server** harus memiliki alamat **IP Statis (tetap)**. Bayangkan jika alamat IP Web Server atau DNS Server berubah setiap kali komputer dinyalakan ulang—seluruh klien di jaringan akan langsung gagal mengakses layanan tersebut.

## Mengatur Hostname Server

*Hostname* membantu administrator mengenali identitas server dengan cepat, terutama saat mengelola banyak server sekaligus lewat SSH.

```bash
# Mengecek hostname saat ini
hostnamectl

# Mengubah hostname menjadi srv-smkm
sudo hostnamectl set-hostname srv-smkm
```

Jangan lupa memperbarui file `/etc/hosts` agar nama `srv-smkm` dikenali secara lokal oleh sistem:

```bash
sudo nano /etc/hosts
```

Pastikan baris berikut ada di dalamnya:
```text
127.0.0.1   localhost
127.0.1.1   srv-smkm
```

## Konfigurasi IP Statis dengan Netplan (Ubuntu Server)

Ubuntu Server modern (18.04 ke atas) menggunakan **`netplan`** yang menyimpan konfigurasi jaringan dalam format **YAML** di direktori `/etc/netplan/`.

### Langkah 1: Cek Nama Interface Jaringan
```bash
ip -br a
```

Contoh output:
```text
lo               UNKNOWN        127.0.0.1/8
enp0s3           UP             10.0.2.15/24        # Adapter 1 (NAT - Internet)
enp0s8           DOWN                               # Adapter 2 (Host-Only / Internal)
```

### Langkah 2: Cek & Backup File Konfigurasi Netplan
```bash
ls -la /etc/netplan/
# Misal nama filenya 00-installer-config.yaml atau 50-cloud-init.yaml
sudo cp /etc/netplan/00-installer-config.yaml /etc/netplan/00-installer-config.yaml.bak
```

### Langkah 3: Edit Konfigurasi Netplan
```bash
sudo nano /etc/netplan/00-installer-config.yaml
```

Contoh konfigurasi dua adapter (`enp0s3` DHCP untuk internet, `enp0s8` IP Statis `192.168.56.10/24` untuk jaringan lab):

```yaml
network:
  version: 2
  renderer: networkd
  ethernets:
    enp0s3:
      dhcp4: true
    enp0s8:
      dhcp4: false
      addresses:
        - 192.168.56.10/24
      nameservers:
        addresses:
          - 8.8.8.8
          - 1.1.1.1
```

> **Peringatan Format YAML**:
> - YAML **sangat sensitif terhadap indentasi (spasi)**. Gunakan **2 spasi** secara konsisten dan **jangan pernah menggunakan tombol `Tab`**.
> - Atur izin file konfigurasi netplan menjadi `600` agar tidak muncul peringatan keamanan:
>   ```bash
>   sudo chmod 600 /etc/netplan/*.yaml
>   ```

### Langkah 4: Uji & Terapkan Konfigurasi

Gunakan `netplan try` terlebih dahulu! Jika konfigurasi error atau memutus koneksi SSH, Netplan akan otomatis mengembalikan konfigurasi lama dalam 120 detik.

```bash
# Uji coba aman (tekan Enter untuk konfirmasi jika berhasil)
sudo netplan try

# Atau terapkan langsung
sudo netplan apply
```

### Langkah 5: Verifikasi Hasil
```bash
ip -br a
ip r
ping -c 3 192.168.56.1
ping -c 3 8.8.8.8
```

---

## Latihan & Evaluasi 2.1

1. Mengapa perintah `sudo netplan try` lebih aman digunakan daripada `sudo netplan apply` saat mengonfigurasi server dari jarak jauh via SSH?
2. Ubah hostname VM Ubuntu Server milikmu menjadi `srv-<namamu>` (contoh: `srv-budi`).
3. Konfigurasikan adapter LAN (`enp0s8` atau sesuai VM-mu) dengan IP Statis `192.168.56.10/24`, terapkan dengan `netplan`, lalu uji `ping` dari komputer host/client ke `192.168.56.10`.
