# File: limas_tabung.py
import math


def gambar_limas():
    """Menampilkan gambar ASCII limas segi empat."""
    print(r"""
        /\
       /  \
      / /\ \
     / /  \ \
    /_/____\_\
    """)


def hitung_limas_luas(sisi_alas, tinggi_sisi_tegak):
    """Menghitung luas permukaan limas segi empat beralas persegi."""
    luas_alas = sisi_alas ** 2
    luas_sisi_tegak = 4 * (0.5 * sisi_alas * tinggi_sisi_tegak)
    return luas_alas + luas_sisi_tegak


def hitung_limas_volume(sisi_alas, tinggi_limas):
    """Menghitung volume limas segi empat beralas persegi."""
    luas_alas = sisi_alas ** 2
    return (1 / 3) * luas_alas * tinggi_limas


def gambar_tabung():
    """Menampilkan gambar ASCII tabung."""
    print(r"""
      .------.
     (        )
     |`------'|
     |        |
     |        |
     `.______.'
    """)


def hitung_tabung(r, t):
    """Menghitung luas permukaan dan volume tabung."""
    luas = 2 * math.pi * r * (r + t)
    volume = math.pi * (r ** 2) * t
    return luas, volume
