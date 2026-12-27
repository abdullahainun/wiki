# 2.2 Dasar Python: Variabel & Percabangan

> **Target Belajar**: Menjalankan program Python pertama, memahami variabel & tipe data dasar, menerima input dari pengguna, serta membuat logika percabangan (`if / elif / else`).

## Kenapa Belajar Python di Jurusan TJKT?

**Python** punya sintaks yang paling bersih dan mudah dibaca seperti bahasa Inggris. Di dunia kerja IT, Python menjadi bahasa nomor satu untuk **Network Automation** (otomasi router/switch), **Cybersecurity**, dan **DevOps**.

## Variabel, Tipe Data, & Input/Output

Simpan kode berikut sebagai `biodata.py`, lalu jalankan dengan `python3 biodata.py`:

```python
# Variabel & Tipe Data
nama = input("Masukkan namamu: ")
kelas = "10 TJKT"              # String (teks)
tahun_masuk = 2026             # Integer (bilangan bulat)
rata_rata = 88.5               # Float (bilangan desimal)
lulus = True                   # Boolean (True / False)

print(f"Halo {nama}, selamat datang di {kelas} SMK Maskumambang!")
print(f"Tahun masuk: {tahun_masuk} | Rata-rata: {rata_rata}")
```

## Percabangan (`if / elif / else`)

Perhatikan bahwa Python menggunakan **indentasi (4 spasi)** untuk menandai blok kode di dalam `if`:

```python
nilai = int(input("Masukkan nilai praktikum (0-100): "))

if nilai >= 90:
    predikat = "A (Sangat Baik)"
elif nilai >= 75:
    predikat = "B (Kompeten / Lulus)"
else:
    predikat = "C (Perlu Remedial)"

print(f"Hasil: {predikat}")
```

---

## Latihan & Evaluasi 2.2

1. Mengapa pada contoh kedua di atas kita membungkus `input(...)` dengan fungsi `int(...)`? Apa yang terjadi jika `int(...)` dihilangkan?
2. Buat program Python `cek_ping.py` yang meminta input nilai **latency ping (dalam `ms`)**, lalu mencetak:
   - `"Koneksi Sangat Cepat"` jika `ms < 20`
   - `"Koneksi Normal"` jika `20 <= ms <= 100`
   - `"Koneksi Lambat / Lag"` jika `ms > 100`
