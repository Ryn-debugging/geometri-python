#anggota kelompok
#1.	Muhammad Hanif abdullah 
#2.	Fernanda akhsanu taqwim
#3.	Mochammad alfarizi
#4.	Muhammad Reyhan ferdiansyah
#5.	Nurfitri


# File: main.py
import balok_prisma  # berisi Balok & Prisma
import kerucut_bola  # berisi Kerucut & Bola
import kubus  # berisi Kubus
import limas_tabung  # berisi Limas & Tabung
import validasi


def pilih_mode_hitung():
    """Menampilkan sub-menu perhitungan dan mengembalikan pilihan ('1', '2', atau '3')."""
    print("1. Luas Permukaan")
    print("2. Volume")
    print("3. Keduanya")
    return validasi.input_pilihan("Pilih perhitungan (1/2/3): ", ("1", "2", "3"))


def tampilkan_hasil(nama, mode, luas=None, volume=None):
    """Menampilkan hasil luas permukaan dan/atau volume."""
    if mode in ("1", "3") and luas is not None:
        print(f"Luas permukaan {nama} = {luas:.2f}")
    if mode in ("2", "3") and volume is not None:
        print(f"Volume {nama} = {volume:.2f}")


def menu_balok():
    print("\n--- PERHITUNGAN BALOK ---")
    balok_prisma.gambar_balok()
    mode = pilih_mode_hitung()
    p = validasi.input_angka("Masukkan panjang: ")
    l = validasi.input_angka("Masukkan lebar: ")
    t = validasi.input_angka("Masukkan tinggi: ")
    luas, volume = balok_prisma.hitung_balok(p, l, t)
    tampilkan_hasil("balok", mode, luas, volume)


def menu_prisma():
    print("\n--- PERHITUNGAN PRISMA SEGITIGA ---")
    balok_prisma.gambar_prisma()
    mode = pilih_mode_hitung()
    alas = validasi.input_angka("Masukkan alas segitiga: ")
    tinggi_segitiga = validasi.input_angka("Masukkan tinggi segitiga: ")

    luas = None
    volume = None
    if mode in ("1", "3"):
        sisi1 = validasi.input_angka("Masukkan sisi pertama segitiga: ")
        sisi2 = validasi.input_angka("Masukkan sisi kedua segitiga: ")
        sisi3 = validasi.input_angka("Masukkan sisi ketiga segitiga: ")
    tinggi_prisma = validasi.input_angka("Masukkan tinggi prisma: ")

    if mode in ("1", "3"):
        luas = balok_prisma.hitung_prisma_luas(
            alas, tinggi_segitiga, sisi1, sisi2, sisi3, tinggi_prisma
        )
    if mode in ("2", "3"):
        volume = balok_prisma.hitung_prisma_volume(alas, tinggi_segitiga, tinggi_prisma)
    tampilkan_hasil("prisma segitiga", mode, luas, volume)


def menu_kubus():
    print("\n--- PERHITUNGAN KUBUS ---")
    kubus.gambar_kubus()
    mode = pilih_mode_hitung()
    r = validasi.input_angka("Masukkan panjang rusuk/sisi: ")
    luas, volume = kubus.hitung_kubus(r)
    tampilkan_hasil("kubus", mode, luas, volume)


def menu_limas():
    print("\n--- PERHITUNGAN LIMAS SEGI EMPAT (ALAS PERSEGI) ---")
    limas_tabung.gambar_limas()
    mode = pilih_mode_hitung()
    sisi_alas = validasi.input_angka("Masukkan panjang sisi alas: ")

    luas = None
    volume = None
    if mode in ("1", "3"):
        tinggi_sisi_tegak = validasi.input_angka("Masukkan tinggi sisi tegak (segitiga): ")
        luas = limas_tabung.hitung_limas_luas(sisi_alas, tinggi_sisi_tegak)
    if mode in ("2", "3"):
        tinggi_limas = validasi.input_angka("Masukkan tinggi limas: ")
        volume = limas_tabung.hitung_limas_volume(sisi_alas, tinggi_limas)
    tampilkan_hasil("limas segi empat", mode, luas, volume)


def menu_tabung():
    print("\n--- PERHITUNGAN TABUNG ---")
    limas_tabung.gambar_tabung()
    mode = pilih_mode_hitung()
    r = validasi.input_angka("Masukkan jari-jari: ")
    t = validasi.input_angka("Masukkan tinggi: ")
    luas, volume = limas_tabung.hitung_tabung(r, t)
    tampilkan_hasil("tabung", mode, luas, volume)


def menu_kerucut():
    print("\n--- PERHITUNGAN KERUCUT ---")
    kerucut_bola.gambar_kerucut()
    mode = pilih_mode_hitung()
    r = validasi.input_angka("Masukkan jari-jari: ")
    t = validasi.input_angka("Masukkan tinggi: ")
    luas, volume = kerucut_bola.hitung_kerucut(r, t)
    tampilkan_hasil("kerucut", mode, luas, volume)


def menu_bola():
    print("\n--- PERHITUNGAN BOLA ---")
    kerucut_bola.gambar_bola()
    mode = pilih_mode_hitung()
    r = validasi.input_angka("Masukkan jari-jari: ")
    luas, volume = kerucut_bola.hitung_bola(r)
    tampilkan_hasil("bola", mode, luas, volume)


def main():
    menu_bangun = {
        "1": menu_balok,
        "2": menu_prisma,
        "3": menu_kubus,
        "4": menu_limas,
        "5": menu_tabung,
        "6": menu_kerucut,
        "7": menu_bola,
    }

    while True:
        print("\n" + "=" * 42)
        print("   PROGRAM HITUNG BANGUN RUANG (MODULAR)")
        print("=" * 42)
        print("Pilih Bangun Ruang:")
        print("1. Balok")
        print("2. Prisma Segitiga")
        print("3. Kubus")
        print("4. Limas Segi Empat")
        print("5. Tabung")
        print("6. Kerucut")
        print("7. Bola")
        print("0. Keluar")

        bangun = validasi.input_pilihan("Masukkan pilihan (0-7): ", tuple(menu_bangun) + ("0",))
        if bangun == "0":
            print("Terima kasih! Program selesai.")
            break
        menu_bangun[bangun]()


if __name__ == "__main__":
    main()
