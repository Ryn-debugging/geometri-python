// ========================================================
// 1. DATA KONFIGURASI 7 BANGUN RUANG (ASCII, INPUT & RUMUS)
// Adaptasi dari: balok_prisma.py, kubus.py, limas_tabung.py, kerucut_bola.py
// ========================================================
const dataBangun = {
    balok: {
        judul: "--- PERHITUNGAN BALOK ---",
        nama: "balok",
        ascii: `      +------------+
     /            /|
    +------------+ |
    |            | +
    |            |/
    +------------+`,
        rumus: "<p><strong>Luas Permukaan:</strong> 2 × (p×l + p×t + l×t)</p><p><strong>Volume:</strong> p × l × t</p>",
        inputs: [
            { id: "p", label: "Masukkan panjang (p):" },
            { id: "l", label: "Masukkan lebar (l):" },
            { id: "t", label: "Masukkan tinggi (t):" }
        ],
        hitung: (val) => ({
            luas: 2 * (val.p * val.l + val.p * val.t + val.l * val.t),
            volume: val.p * val.l * val.t
        })
    },
    prisma: {
        judul: "--- PERHITUNGAN PRISMA SEGITIGA ---",
        nama: "prisma segitiga",
        ascii: `        /\\
       /  \\______
      /   /\\     \\
     /___/__\\_____\\`,
        rumus: "<p><strong>Luas Permukaan:</strong> (2 × Luas Alas) + (Keliling Alas × t_prisma)</p><p><strong>Volume:</strong> (0.5 × alas × t_segitiga) × t_prisma</p>",
        inputs: [
            { id: "alas", label: "Masukkan alas segitiga:" },
            { id: "tinggi_segitiga", label: "Masukkan tinggi segitiga:" },
            { id: "sisi1", label: "Masukkan sisi pertama segitiga:", hanyaLuas: true },
            { id: "sisi2", label: "Masukkan sisi kedua segitiga:", hanyaLuas: true },
            { id: "sisi3", label: "Masukkan sisi ketiga segitiga:", hanyaLuas: true },
            { id: "tinggi_prisma", label: "Masukkan tinggi prisma:" }
        ],
        hitung: (val, mode) => {
            const luasAlas = 0.5 * val.alas * val.tinggi_segitiga;
            let luas = null;
            let volume = null;
            if (mode === "1" || mode === "3") {
                const kelilingAlas = val.sisi1 + val.sisi2 + val.sisi3;
                luas = (2 * luasAlas) + (kelilingAlas * val.tinggi_prisma);
            }
            if (mode === "2" || mode === "3") {
                volume = luasAlas * val.tinggi_prisma;
            }
            return { luas, volume };
        }
    },
    kubus: {
        judul: "--- PERHITUNGAN KUBUS ---",
        nama: "kubus",
        ascii: `      +------+
     /      /|
    +------+ |
    |      | +
    |      |/
    +------+`,
        rumus: "<p><strong>Luas Permukaan:</strong> 6 × r²</p><p><strong>Volume:</strong> r³</p>",
        inputs: [
            { id: "r", label: "Masukkan panjang rusuk/sisi (r):" }
        ],
        hitung: (val) => ({
            luas: 6 * Math.pow(val.r, 2),
            volume: Math.pow(val.r, 3)
        })
    },
    limas: {
        judul: "--- PERHITUNGAN LIMAS SEGI EMPAT (ALAS PERSEGI) ---",
        nama: "limas segi empat",
        ascii: `        /\\
       /  \\
      / /\\ \\
     / /  \\ \\
    /_/____\\_\\`,
        rumus: "<p><strong>Luas Permukaan:</strong> s² + 4 × (0.5 × s × t_sisi_tegak)</p><p><strong>Volume:</strong> (1/3) × s² × t_limas</p>",
        inputs: [
            { id: "sisi_alas", label: "Masukkan panjang sisi alas:" },
            { id: "tinggi_sisi_tegak", label: "Masukkan tinggi sisi tegak (segitiga):", hanyaLuas: true },
            { id: "tinggi_limas", label: "Masukkan tinggi limas:", hanyaVolume: true }
        ],
        hitung: (val, mode) => {
            const luasAlas = Math.pow(val.sisi_alas, 2);
            let luas = null;
            let volume = null;
            if (mode === "1" || mode === "3") {
                const luasSisiTegak = 4 * (0.5 * val.sisi_alas * val.tinggi_sisi_tegak);
                luas = luasAlas + luasSisiTegak;
            }
            if (mode === "2" || mode === "3") {
                volume = (1 / 3) * luasAlas * val.tinggi_limas;
            }
            return { luas, volume };
        }
    },
    tabung: {
        judul: "--- PERHITUNGAN TABUNG ---",
        nama: "tabung",
        ascii: `      .------.
     (        )
     |\`------'|
     |        |
     |        |
     \`.______.'`,
        rumus: "<p><strong>Luas Permukaan:</strong> 2 × π × r × (r + t)</p><p><strong>Volume:</strong> π × r² × t</p>",
        inputs: [
            { id: "r", label: "Masukkan jari-jari (r):" },
            { id: "t", label: "Masukkan tinggi (t):" }
        ],
        hitung: (val) => ({
            luas: 2 * Math.PI * val.r * (val.r + val.t),
            volume: Math.PI * Math.pow(val.r, 2) * val.t
        })
    },
    kerucut: {
        judul: "--- PERHITUNGAN KERUCUT ---",
        nama: "kerucut",
        ascii: `         /\\
        /  \\
       /    \\
      /      \\
     \`.______.'`,
        rumus: "<p><strong>Garis Pelukis (s):</strong> √(r² + t²)</p><p><strong>Luas Permukaan:</strong> π × r × (r + s)</p><p><strong>Volume:</strong> (1/3) × π × r² × t</p>",
        inputs: [
            { id: "r", label: "Masukkan jari-jari (r):" },
            { id: "t", label: "Masukkan tinggi (t):" }
        ],
        hitung: (val) => {
            const s = Math.sqrt(Math.pow(val.r, 2) + Math.pow(val.t, 2));
            return {
                luas: Math.PI * val.r * (val.r + s),
                volume: (1 / 3) * Math.PI * Math.pow(val.r, 2) * val.t,
                ekstra: `Garis pelukis (s) = ${s.toFixed(2)}`
            };
        }
    },
    bola: {
        judul: "--- PERHITUNGAN BOLA ---",
        nama: "bola",
        ascii: `       .----.
     .'  ..  '.
    /  .'  '.  \\
    |  |    |  |
    \\  '.  .'  /
     '.  ''  .'
       '----'`,
        rumus: "<p><strong>Luas Permukaan:</strong> 4 × π × r²</p><p><strong>Volume:</strong> (4/3) × π × r³</p>",
        inputs: [
            { id: "r", label: "Masukkan jari-jari (r):" }
        ],
        hitung: (val) => ({
            luas: 4 * Math.PI * Math.pow(val.r, 2),
            volume: (4 / 3) * Math.PI * Math.pow(val.r, 3)
        })
    }
};

// ========================================================
// 2. STATE & ELEMEN DOM
// ========================================================
let bangunAktif = "balok";

const menuBangun = document.getElementById("menuBangun");
const judulBangun = document.getElementById("judulBangun");
const asciiArt = document.getElementById("asciiArt");
const infoRumus = document.getElementById("infoRumus");
const modeHitung = document.getElementById("modeHitung");
const dynamicInputs = document.getElementById("dynamicInputs");
const formHitung = document.getElementById("formHitung");
const pesanError = document.getElementById("pesanError");
const hasilContainer = document.getElementById("hasilContainer");
const isiHasil = document.getElementById("isiHasil");
const btnReset = document.getElementById("btnReset");

// ========================================================
// 3. FUNGSI RENDER FORM & ASCII ART
// ========================================================
function renderBangun() {
    const bangun = dataBangun[bangunAktif];
    const mode = modeHitung.value;

    judulBangun.textContent = bangun.judul;
    asciiArt.textContent = bangun.ascii;
    infoRumus.innerHTML = bangun.rumus;

    // Render input sesuai bangun & mode perhitungan (1: Luas, 2: Volume, 3: Keduanya)
    dynamicInputs.innerHTML = "";
    bangun.inputs.forEach((inp) => {
        if (inp.hanyaLuas && mode === "2") return;
        if (inp.hanyaVolume && mode === "1") return;

        const group = document.createElement("div");
        group.className = "input-group";
        group.innerHTML = `
            <label for="${inp.id}">${inp.label}</label>
            <input type="number" step="any" id="${inp.id}" placeholder="Masukkan angka > 0">
        `;
        dynamicInputs.appendChild(group);
    });

    sembunyikanPesan();
}

// ========================================================
// 4. VALIDASI INPUT (Adaptasi dari validasi.py)
// ========================================================
function validasiAngkaPositif(nilaiStr, namaField) {
    if (nilaiStr.trim() === "" || isNaN(nilaiStr)) {
        return { valid: false, pesan: `Input "${namaField}" tidak valid! Masukkan angka yang benar.` };
    }
    const nilai = parseFloat(nilaiStr);
    if (nilai <= 0) {
        return { valid: false, pesan: `Nilai "${namaField}" harus lebih besar dari 0! Coba lagi.` };
    }
    return { valid: true, nilai: nilai };
}

function sembunyikanPesan() {
    pesanError.classList.add("hidden");
    hasilContainer.classList.add("hidden");
}

// ========================================================
// 5. EVENT LISTENERS
// ========================================================
menuBangun.addEventListener("click", (e) => {
    if (e.target.classList.contains("shape-btn")) {
        document.querySelectorAll(".shape-btn").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        bangunAktif = e.target.dataset.shape;
        renderBangun();
    }
});

modeHitung.addEventListener("change", renderBangun);

btnReset.addEventListener("click", () => {
    formHitung.reset();
    renderBangun();
});

formHitung.addEventListener("submit", (e) => {
    e.preventDefault();
    sembunyikanPesan();

    const bangun = dataBangun[bangunAktif];
    const mode = modeHitung.value;
    const nilaiInput = {};

    // Validasi seluruh input yang tampil
    for (const inp of bangun.inputs) {
        if (inp.hanyaLuas && mode === "2") continue;
        if (inp.hanyaVolume && mode === "1") continue;

        const elemenInput = document.getElementById(inp.id);
        const cek = validasiAngkaPositif(elemenInput.value, inp.label.replace(":", ""));

        if (!cek.valid) {
            pesanError.textContent = cek.pesan;
            pesanError.classList.remove("hidden");
            elemenInput.focus();
            return;
        }
        nilaiInput[inp.id] = cek.nilai;
    }

    // Lakukan perhitungan
    const hasil = bangun.hitung(nilaiInput, mode);
    let htmlHasil = "";

    if (hasil.ekstra && (mode === "1" || mode === "3")) {
        htmlHasil += `<div class="result-item" style="color:#94a3b8; font-size:0.95rem;">${hasil.ekstra}</div>`;
    }
    if ((mode === "1" || mode === "3") && hasil.luas !== null) {
        htmlHasil += `<div class="result-item">Luas permukaan ${bangun.nama} = <span style="color:#38bdf8;">${hasil.luas.toFixed(2)}</span></div>`;
    }
    if ((mode === "2" || mode === "3") && hasil.volume !== null) {
        htmlHasil += `<div class="result-item">Volume ${bangun.nama} = <span style="color:#10b981;">${hasil.volume.toFixed(2)}</span></div>`;
    }

    isiHasil.innerHTML = htmlHasil;
    hasilContainer.classList.remove("hidden");
});

// Inisialisasi tampilan awal
renderBangun();