# 📐 Kalkulator Bangun Ruang 3D (Tugas Kelompok Dasprog)

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D%20Interactive-000000?logo=threedotjs&logoColor=white)
![PyScript](https://img.shields.io/badge/PyScript-WebAssembly-22d3ee)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages%20Ready-10b981)

Aplikasi web interaktif berbasis **Three.js** dan **PyScript (Python WebAssembly)** untuk menghitung **Luas Permukaan** dan **Volume** dari 7 bangun ruang, yang terhubung langsung dengan file-file Python asli di repository ini tanpa memerlukan server backend eksternal.

---

## ✨ Fitur Utama

- **🔄 Dual Mode Backend Python:**
  - **Mode 1 — Versi Modular:** Mengeksekusi fungsi perhitungan langsung dari [balok_prisma.py](versi%20modular/balok_prisma.py), [kubus.py](versi%20modular/kubus.py), [limas_tabung.py](versi%20modular/limas_tabung.py), [kerucut_bola.py](versi%20modular/kerucut_bola.py), dan [validasi.py](versi%20modular/validasi.py).
  - **Mode 2 — Versi Satu File:** Mengeksekusi fungsi dari [Rumus_BR.py](versi%201%20File/Rumus_BR.py) menggunakan simulasi input dan menangkap output terminal (`stdout`).
- **🧊 Visualisasi 3D Interaktif (Three.js):**
  - Geometri 3D berubah ukuran dengan transisi skala halus (*smooth lerp*) dan **grid lantai referensi proporsional** (aman hingga angka besar seperti `10000`).
  - Dilengkapi **garis ukur & label dimensi 3D** (`p`, `l`, `t`, `r`, `s`, `a`, `t_s`, `t_p`, `t_limas`, `t_tegak`) langsung di sekitar objek.
  - Mendukung `OrbitControls` (*drag* untuk putar, *scroll* untuk zoom, klik kanan untuk geser), tombol **Auto-Rotate**, **Label 3D**, **Jaring-Jaring (Unfold)** untuk bangun sisi datar (Kubus, Balok, Prisma Segitiga, Limas Segi Empat), **Mode Kaca / Rangka**, dan **Reset Kamera**.
- **🛡️ Alur Terminal Interaktif, Langkah Pengerjaan & Validasi Ketat:**
  - **Alur Terminal (Satu per Satu):** Menanyakan setiap parameter bangun ruang secara berurutan ala program Python interaktif (`Lanjut`, `Kembali`, `Enter`, serta `Isi contoh langkah ini`), lengkap dengan opsi **Form Cepat** yang selalu tersinkronisasi ke 3D Three.js secara *real-time*.
  - Pilihan satuan ukuran (`cm`, `m`, `unit`) otomatis diterapkan pada hasil (`cm²`/`cm³`, `m²`/`m³`, `unit²`/`unit³`) serta **Substitusi Rumus (Step-by-Step)**.
  - **Konsol Terminal Python (`PYTHON LOG`):** Menampilkan parameter input tervalidasi, rumus yang dipakai, substitusi langkah demi langkah, `stdout` asli `Rumus_BR.py`, serta hasil akhir secara runtut.
  - Validasi ketat angka positif (`> 0`) di `validasi.py` & `Rumus_BR.py` untuk input kosong, `0`, negatif, huruf/simbol, dan `NaN`/`Infinity` tanpa *raw traceback*.
  - Tombol hitung otomatis terkunci saat runtime PyScript sedang dimuat, dilengkapi tombol **Isi Semua Contoh**, tombol **Salin Log**, dan **Riwayat Terbaru**.

---

## 📊 Daftar 7 Bangun Ruang & Rumus

| No | Bangun Ruang | Luas Permukaan | Volume |
| :-: | :--- | :--- | :--- |
| 1 | **Balok** | $2 \times (p \cdot l + p \cdot t + l \cdot t)$ | $p \times l \times t$ |
| 2 | **Prisma Segitiga** | $(2 \times \frac{1}{2} \cdot a \cdot t_s) + ((s_1 + s_2 + s_3) \times t_p)$ | $(\frac{1}{2} \cdot a \cdot t_s) \times t_p$ |
| 3 | **Kubus** | $6 \times r^2$ | $r^3$ |
| 4 | **Limas Segi Empat** | $s^2 + 4 \times (\frac{1}{2} \cdot s \cdot t_{\text{tegak}})$ | $\frac{1}{3} \times s^2 \times t_{\text{limas}}$ |
| 5 | **Tabung** | $2 \pi r (r + t)$ | $\pi r^2 t$ |
| 6 | **Kerucut** | $\pi r (r + s)$, dengan $s = \sqrt{r^2 + t^2}$ | $\frac{1}{3} \pi r^2 t$ |
| 7 | **Bola** | $4 \pi r^2$ | $\frac{4}{3} \pi r^3$ |

---

## 📁 Struktur Proyek

```text
Tugas-kelompok-dasprog/
├── index.html                   # Halaman utama (Three.js, PyScript & konfigurasi file .py)
├── style.css                    # Desain modern glassmorphism dark theme & layout responsif
├── script.js                    # Scene 3D, kontrol HUD, form dinamis & bridge JS-Python
├── versi modular/               # Program Python versi modular
│   ├── main.py
│   ├── validasi.py
│   ├── balok_prisma.py
│   ├── kubus.py
│   ├── limas_tabung.py
│   └── kerucut_bola.py
├── versi 1 File/                # Program Python versi satu file (standalone)
│   └── Rumus_BR.py
└── README.md                    # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan

### 1. Menjalankan Versi Web 3D (Lokal / GitHub Pages)
Karena PyScript memuat file `.py` menggunakan `fetch()`, jalankan lewat server HTTP lokal (bukan dibuka langsung via `file://`):

```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000` di browser (atau gunakan ekstensi **Live Server** di VS Code). Untuk **GitHub Pages**, cukup aktifkan Pages pada branch `main` folder root (`/`).

### 2. Menjalankan Versi CLI Python di Terminal
```bash
# Versi Modular
python "versi modular/main.py"

# Versi Satu File
python "versi 1 File/Rumus_BR.py"
```

---

## 👥 Anggota Kelompok (5 Orang)
1. [Nama Anggota 1]
2. [Nama Anggota 2]
3. [Nama Anggota 3]
4. [Nama Anggota 4]
5. [Nama Anggota 5]
