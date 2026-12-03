# File: balok_prisma.py


def gambar_balok():
    """Menampilkan gambar ASCII balok."""
    print(r"""
      +------------+
     /            /|
    +------------+ |
    |            | +
    |            |/
    +------------+
    """)


def hitung_balok(p, l, t):
    """Menghitung luas permukaan dan volume balok."""
    luas = 2 * (p * l + p * t + l * t)
    volume = p * l * t
    return luas, volume


def gambar_prisma():
    """Menampilkan gambar ASCII prisma segitiga."""
    print(r"""
        /\
       /  \______
      /   /\     \
     /___/__\_____\
    """)


def hitung_prisma_luas(alas, tinggi_segitiga, sisi1, sisi2, sisi3, tinggi_prisma):
    """Menghitung luas permukaan prisma segitiga."""
    luas_alas = 0.5 * alas * tinggi_segitiga
    keliling_alas = sisi1 + sisi2 + sisi3
    return (2 * luas_alas) + (keliling_alas * tinggi_prisma)


def hitung_prisma_volume(alas, tinggi_segitiga, tinggi_prisma):
    """Menghitung volume prisma segitiga."""
    luas_alas = 0.5 * alas * tinggi_segitiga
    return luas_alas * tinggi_prisma
