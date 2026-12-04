import math


def validasi_nilai(raw_input, nama_field="Nilai"):
    """Memvalidasi input agar berupa angka hingga dan bernilai > 0."""
    teks = "" if raw_input is None else str(raw_input).strip()
    if not teks:
        raise ValueError(f"{nama_field} tidak boleh kosong.")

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
    """Meminta input angka positif (> 0) dari pengguna."""
    while True:
        try:
            return validasi_nilai(input(pesan))
        except ValueError as err:
            print(err)


def gambar_balok():
    print(r"""
      +------------+
     /            /|
    +------------+ |
    |            | +
    |            |/
    +------------+
    """)


def gambar_prisma():
    print(r"""
        /\
       /  \______
      /   /\     \
     /___/__\_____\
    """)


def gambar_kubus():
    print(r"""
      +------+
     /      /|
    +------+ |
    |      | +
    |      |/
    +------+
    """)


def gambar_limas():
    print(r"""
        /\
       /  \
      / /\ \
     / /  \ \
    /_/____\_\
    """)


def gambar_tabung():
    print(r"""
      .------.
     (        )
     |`------'|
     |        |
     |        |
     `.______.'
    """)


def gambar_kerucut():
    print(r"""
         /\
        /  \
       /    \
      /      \
     `.______.'
    """)


def gambar_bola():
    print(r"""
       .----.
     .'  ..  '.
    /  .'  '.  \
    |  |    |  |
    \  '.  .'  /
     '.  ''  .'
       '----'
    """)


def balok():
    print("\n--- PERHITUNGAN BALOK ---")
    gambar_balok()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        panjang = input_angka("Masukkan panjang: ")
        lebar = input_angka("Masukkan lebar: ")
        tinggi = input_angka("Masukkan tinggi: ")

        luas = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi)
        print(f"Luas permukaan balok = {luas:.2f}")

    elif pilihan == "2":
        panjang = input_angka("Masukkan panjang: ")
        lebar = input_angka("Masukkan lebar: ")
        tinggi = input_angka("Masukkan tinggi: ")

        volume = panjang * lebar * tinggi
        print(f"Volume balok = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def prisma():
    print("\n--- PERHITUNGAN PRISMA SEGITIGA ---")
    gambar_prisma()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        alas = input_angka("Masukkan alas segitiga: ")
        tinggi_segitiga = input_angka("Masukkan tinggi segitiga: ")
        sisi1 = input_angka("Masukkan sisi pertama: ")
        sisi2 = input_angka("Masukkan sisi kedua: ")
        sisi3 = input_angka("Masukkan sisi ketiga: ")
        tinggi_prisma = input_angka("Masukkan tinggi prisma: ")

        luas_alas = 0.5 * alas * tinggi_segitiga
        keliling_alas = sisi1 + sisi2 + sisi3
        luas = (2 * luas_alas) + (keliling_alas * tinggi_prisma)
        print(f"Luas permukaan prisma = {luas:.2f}")

    elif pilihan == "2":
        alas = input_angka("Masukkan alas segitiga: ")
        tinggi_segitiga = input_angka("Masukkan tinggi segitiga: ")
        tinggi_prisma = input_angka("Masukkan tinggi prisma: ")

        luas_alas = 0.5 * alas * tinggi_segitiga
        volume = luas_alas * tinggi_prisma
        print(f"Volume prisma = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def kubus():
    print("\n--- PERHITUNGAN KUBUS ---")
    gambar_kubus()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        sisi = input_angka("Masukkan panjang sisi: ")

        luas = 6 * (sisi ** 2)
        print(f"Luas permukaan kubus = {luas:.2f}")

    elif pilihan == "2":
        sisi = input_angka("Masukkan panjang sisi: ")

        volume = sisi ** 3
        print(f"Volume kubus = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def limas():
    print("\n--- PERHITUNGAN LIMAS SEGI EMPAT (ALAS PERSEGI) ---")
    gambar_limas()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        sisi_alas = input_angka("Masukkan panjang sisi alas: ")
        tinggi_sisi_tegak = input_angka("Masukkan tinggi sisi tegak (segitiga): ")

        luas_alas = sisi_alas ** 2
        luas_sisi_tegak = 4 * (0.5 * sisi_alas * tinggi_sisi_tegak)
        luas = luas_alas + luas_sisi_tegak
        print(f"Luas permukaan limas = {luas:.2f}")

    elif pilihan == "2":
        sisi_alas = input_angka("Masukkan panjang sisi alas: ")
        tinggi_limas = input_angka("Masukkan tinggi limas: ")

        luas_alas = sisi_alas ** 2
        volume = (1 / 3) * luas_alas * tinggi_limas
        print(f"Volume limas = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def tabung():
    print("\n--- PERHITUNGAN TABUNG ---")
    gambar_tabung()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        jari_jari = input_angka("Masukkan jari-jari: ")
        tinggi = input_angka("Masukkan tinggi: ")

        luas = 2 * math.pi * jari_jari * (jari_jari + tinggi)
        print(f"Luas permukaan tabung = {luas:.2f}")

    elif pilihan == "2":
        jari_jari = input_angka("Masukkan jari-jari: ")
        tinggi = input_angka("Masukkan tinggi: ")

        volume = math.pi * (jari_jari ** 2) * tinggi
        print(f"Volume tabung = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def kerucut():
    print("\n--- PERHITUNGAN KERUCUT ---")
    gambar_kerucut()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        jari_jari = input_angka("Masukkan jari-jari: ")
        tinggi = input_angka("Masukkan tinggi: ")

        garis_pelukis = math.sqrt(jari_jari ** 2 + tinggi ** 2)
        luas = math.pi * jari_jari * (jari_jari + garis_pelukis)

        print(f"Garis pelukis = {garis_pelukis:.2f}")
        print(f"Luas permukaan kerucut = {luas:.2f}")

    elif pilihan == "2":
        jari_jari = input_angka("Masukkan jari-jari: ")
        tinggi = input_angka("Masukkan tinggi: ")

        volume = (1 / 3) * math.pi * (jari_jari ** 2) * tinggi
        print(f"Volume kerucut = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def bola():
    print("\n--- PERHITUNGAN BOLA ---")
    gambar_bola()
    print("1. Luas Permukaan")
    print("2. Volume")

    pilihan = input("Pilih perhitungan (1/2): ").strip()

    if pilihan == "1":
        jari_jari = input_angka("Masukkan jari-jari: ")

        luas = 4 * math.pi * (jari_jari ** 2)
        print(f"Luas permukaan bola = {luas:.2f}")

    elif pilihan == "2":
        jari_jari = input_angka("Masukkan jari-jari: ")

        volume = (4 / 3) * math.pi * (jari_jari ** 3)
        print(f"Volume bola = {volume:.2f}")

    else:
        print("Pilihan perhitungan tidak tersedia!")


def main():
    while True:
        print("\n" + "=" * 40)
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
        print("0. Keluar")

        bangun = input("Masukkan pilihan (0-7): ").strip()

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
        elif bangun == "0":
            print("Terima kasih! Program selesai.")
            break
        else:
            print("Pilihan bangun ruang tidak tersedia!")


if __name__ == "__main__":
    main()
