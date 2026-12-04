# File: validasi.py
import math


def validasi_nilai(raw_input, nama_field="Nilai"):
    """Memvalidasi string/angka agar berupa bilangan real hingga dan bernilai > 0."""
    teks = "" if raw_input is None else str(raw_input).strip()
    if not teks:
        raise ValueError(f"{nama_field} tidak boleh kosong.")

    # Izinkan pemisah desimal koma (mis. '3,5') namun tetap tolak karakter non-numerik
    if teks.count(",") == 1 and "." not in teks:
        teks_norm = teks.replace(",", ".")
    else:
        teks_norm = teks

    try:
        nilai = float(teks_norm)
    except ValueError as exc:
        raise ValueError(
            f"{nama_field} tidak valid ('{teks}'). Masukkan angka yang benar (bukan huruf/simbol)."
        ) from exc

    if not math.isfinite(nilai):
        raise ValueError(f"{nama_field} terlalu besar atau tidak terdefinisi (NaN/Infinity).")
    if nilai == 0:
        raise ValueError(f"{nama_field} tidak boleh bernilai 0! Masukkan angka lebih besar dari 0.")
    if nilai < 0:
        raise ValueError(f"{nama_field} tidak boleh negatif! Masukkan angka lebih besar dari 0.")

    return nilai


def input_angka(pesan):
    """Meminta input angka positif (> 0) dari pengguna secara interaktif."""
    while True:
        try:
            return validasi_nilai(input(pesan))
        except ValueError as err:
            print(err)


def input_pilihan(pesan, pilihan_valid):
    """Meminta pilihan menu hingga sesuai dengan daftar pilihan_valid."""
    while True:
        pilihan = input(pesan).strip()
        if pilihan in pilihan_valid:
            return pilihan
        print("Pilihan tidak tersedia! Coba lagi.")
