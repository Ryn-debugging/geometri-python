def balok():
    print("\n--- PERHITUNGAN BALOK ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        panjang = float(input("Masukkan panjang: "))
        lebar = float(input("Masukkan lebar: "))
        tinggi = float(input("Masukkan tinggi: "))

        luas = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi)

        print("Luas permukaan balok =", luas)

    elif pilihan == "2":
        panjang = float(input("Masukkan panjang: "))
        lebar = float(input("Masukkan lebar: "))
        tinggi = float(input("Masukkan tinggi: "))

        volume = panjang * lebar * tinggi

        print("Volume balok =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")

def prisma():
    print("\n--- PERHITUNGAN PRISMA SEGITIGA ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        alas = float(input("Masukkan alas segitiga: "))
        tinggi_segitiga = float(input("Masukkan tinggi segitiga: "))
        sisi1 = float(input("Masukkan sisi pertama: "))
        sisi2 = float(input("Masukkan sisi kedua: "))
        sisi3 = float(input("Masukkan sisi ketiga: "))
        tinggi_prisma = float(input("Masukkan tinggi prisma: "))

        luas_alas = 0.5 * alas * tinggi_segitiga
        keliling_alas = sisi1 + sisi2 + sisi3
        luas = (2 * luas_alas) + (keliling_alas * tinggi_prisma)

        print("Luas permukaan prisma =", luas)

    elif pilihan == "2":
        alas = float(input("Masukkan alas segitiga: "))
        tinggi_segitiga = float(input("Masukkan tinggi segitiga: "))
        tinggi_prisma = float(input("Masukkan tinggi prisma: "))

        luas_alas = 0.5 * alas * tinggi_segitiga
        volume = luas_alas * tinggi_prisma

        print("Volume prisma =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")
