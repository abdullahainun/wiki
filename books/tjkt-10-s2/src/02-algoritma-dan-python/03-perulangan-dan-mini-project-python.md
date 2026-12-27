# 2.3 Perulangan & Mini Project Python

> **Target Belajar**: Menggunakan perulangan **`for`** dan **`while`** untuk menghemat penulisan kode berulang, serta membangun mini project generator daftar IP lab.

## Perulangan `for` (Jumlah Pengulangan Sudah Diketahui)

Contoh: Mencetak daftar alamat IP untuk 5 komputer di Lab TJKT secara otomatis:

```python
subnet = "192.168.10"

for nomor in range(1, 6):
    print(f"PC-0{nomor} -> IP: {subnet}.{nomor + 10}/24")
```

Output yang dihasilkan:
```text
PC-01 -> IP: 192.168.10.11/24
PC-02 -> IP: 192.168.10.12/24
PC-03 -> IP: 192.168.10.13/24
PC-04 -> IP: 192.168.10.14/24
PC-05 -> IP: 192.168.10.15/24
```

## Perulangan `while` (Berulang Selama Kondisi Benar)

Contoh: Meminta password login hingga benar (maksimal 3 kali percobaan):

```python
password_benar = "smkm2026"
percobaan = 0

while percobaan < 3:
    tebakan = input("Masukkan password lab: ")
    if tebakan == password_benar:
        print("[OK] Akses diterima!")
        break
    else:
        percobaan += 1
        print(f"[GAGAL] Password salah. Sisa percobaan: {3 - percobaan}")
```

## Mini Project: Generator Tabel IP & Konverter Biner

Buat file `tools_tjkt.py` yang menggabungkan menu `while`, percabangan `if`, dan fungsi `bin()`:

```python
while True:
    print("\n=== MINI TOOLS KELAS 10 TJKT ===")
    print("1. Konversi Desimal ke Biner (8-bit)")
    print("2. Generate Daftar IP Lab")
    print("3. Keluar")

    pilihan = input("Pilih menu (1/2/3): ")

    if pilihan == "1":
        angka = int(input("Masukkan angka (0-255): "))
        print(f"Biner 8-bit: {angka:08b}")
    elif pilihan == "2":
        jumlah = int(input("Jumlah PC di lab: "))
        for i in range(1, jumlah + 1):
            print(f"PC-{i:02d} -> 192.168.10.{i + 10}/24")
    elif pilihan == "3":
        print("Sampai jumpa!")
        break
    else:
        print("Pilihan tidak valid.")
```

---

## Latihan & Evaluasi 2.3

1. Apa perbedaan kapan kita memilih perulangan **`for`** vs **`while`**?
2. Modifikasi program `tools_tjkt.py` di atas dengan menambahkan menu **4. Konversi Desimal ke Heksadesimal** (petunjuk: di Python gunakan format `{angka:X}`).
