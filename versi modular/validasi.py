# File: validasi.py


def input_angka(pesan):
    """Meminta input angka positif (> 0) dari pengguna."""
    while True:
        try:
            nilai = float(input(pesan))
            if nilai <= 0:
                print("Nilai harus lebih besar dari 0! Coba lagi.")
                continue
            return nilai
        except ValueError:
            print("Input tidak valid! Masukkan angka yang benar.")


def input_pilihan(pesan, pilihan_valid):
    """Meminta pilihan menu hingga sesuai dengan daftar pilihan_valid."""
    while True:
        pilihan = input(pesan).strip()
        if pilihan in pilihan_valid:
            return pilihan
        print("Pilihan tidak tersedia! Coba lagi.")
