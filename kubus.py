# File: kubus.py


def gambar_kubus():
    """Menampilkan gambar ASCII kubus."""
    print(r"""
      +------+
     /      /|
    +------+ |
    |      | +
    |      |/
    +------+
    """)


def hitung_kubus(r):
    """Menghitung luas permukaan dan volume kubus."""
    luas = 6 * (r ** 2)
    volume = r ** 3
    return luas, volume
