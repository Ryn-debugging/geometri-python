# File: kerucut_bola.py
import math


def gambar_kerucut():
    """Menampilkan gambar ASCII kerucut."""
    print(r"""
         /\
        /  \
       /    \
      /      \
     `.______.'
    """)


def hitung_kerucut(r, t):
    """Menghitung luas permukaan dan volume kerucut."""
    s = math.sqrt(r ** 2 + t ** 2)
    luas = math.pi * r * (r + s)
    volume = (1 / 3) * math.pi * (r ** 2) * t
    return luas, volume


def gambar_bola():
    """Menampilkan gambar ASCII bola."""
    print(r"""
       .----.
     .'  ..  '.
    /  .'  '.  \
    |  |    |  |
    \  '.  .'  /
     '.  ''  .'
       '----'
    """)


def hitung_bola(r):
    """Menghitung luas permukaan dan volume bola."""
    luas = 4 * math.pi * (r ** 2)
    volume = (4 / 3) * math.pi * (r ** 3)
    return luas, volume
