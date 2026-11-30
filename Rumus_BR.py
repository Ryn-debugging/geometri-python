PI = 3.14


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


def limas():
    print("\n--- PERHITUNGAN LIMAS SEGI EMPAT (ALAS PERSEGI) ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        sisi_alas = float(input("Masukkan panjang sisi alas: "))
        tinggi_sisi_tegak = float(input("Masukkan tinggi sisi tegak (segitiga): "))

        luas_alas = sisi_alas ** 2
        luas_sisi_tegak = 4 * (0.5 * sisi_alas * tinggi_sisi_tegak)
        luas = luas_alas + luas_sisi_tegak

        print("Luas permukaan limas =", luas)

    elif pilihan == "2":
        sisi_alas = float(input("Masukkan panjang sisi alas: "))
        tinggi_limas = float(input("Masukkan tinggi limas: "))

        luas_alas = sisi_alas ** 2
        volume = (1 / 3) * luas_alas * tinggi_limas

        print("Volume limas =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")


def tabung():
    print("\n--- PERHITUNGAN TABUNG ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        jari_jari = float(input("Masukkan jari-jari: "))
        tinggi = float(input("Masukkan tinggi: "))

        luas = 2 * PI * jari_jari * (jari_jari + tinggi)

        print("Luas permukaan tabung =", luas)

    elif pilihan == "2":
        jari_jari = float(input("Masukkan jari-jari: "))
        tinggi = float(input("Masukkan tinggi: "))

        volume = PI * jari_jari ** 2 * tinggi

        print("Volume tabung =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")


def kerucut():
    print("\n--- PERHITUNGAN KERUCUT ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        jari_jari = float(input("Masukkan jari-jari: "))
        tinggi = float(input("Masukkan tinggi: "))

        # Garis pelukis dihitung otomatis dengan Pythagoras
        garis_pelukis = (jari_jari ** 2 + tinggi ** 2) ** 0.5
        luas = PI * jari_jari * (jari_jari + garis_pelukis)

        print("Garis pelukis =", garis_pelukis)
        print("Luas permukaan kerucut =", luas)

    elif pilihan == "2":
        jari_jari = float(input("Masukkan jari-jari: "))
        tinggi = float(input("Masukkan tinggi: "))

        volume = (1 / 3) * PI * jari_jari ** 2 * tinggi

        print("Volume kerucut =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")


def bola():
    print("\n--- PERHITUNGAN BOLA ---")
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ")

    if pilihan == "1":
        jari_jari = float(input("Masukkan jari-jari: "))

        luas = 4 * PI * jari_jari ** 2

        print("Luas permukaan bola =", luas)

    elif pilihan == "2":
        jari_jari = float(input("Masukkan jari-jari: "))

        volume = (4 / 3) * PI * jari_jari ** 3

        print("Volume bola =", volume)

    else:
        print("Pilihan perhitungan tidak tersedia!")


# Program utama
print("=" * 40)
print("   PROGRAM HITUNG BANGUN RUANG")
print("=" * 40)

print("Pilih Bangun Ruang:")
print("1. Balok")
print("2. Prisma Segitiga")
print("3. Kubus")
print("4. Limas Segi Empat")
print("5. Tabung")
print("6. Kerucut")
print("7. Bola")

bangun = input("Masukkan pilihan (1-7): ")

if bangun == "1":
    balok()
elif bangun == "2":
    prisma()
elif bangun == "3":
    kubus()
elif bangun == "4":
    limas()
elif bangun == "5":
    tabung()
elif bangun == "6":
    kerucut()
elif bangun == "7":
    bola()
else:
    print("Pilihan bangun ruang tidak tersedia!")
