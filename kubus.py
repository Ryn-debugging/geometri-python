#gambar kubus
def gambar_kubus():
    print("""
      +------+
     /      /|
    +------+ |
    |      | +
    |      |/
    +------+
    """)

#rumus kubus
def kubus():
    print("\n--- PERHITUNGAN KUBUS ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        sisi = float(input("Masukkan panjang sisi: "))

        luas = 6 * sisi ** 2

        print("Luas permukaan kubus =", luas)

    elif pilihan == "2":
        sisi = float(input("Masukkan panjang sisi: "))

        volume = sisi ** 3

        print("Volume kubus =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")