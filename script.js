import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ========================================================
// 1. KONFIGURASI 7 BANGUN RUANG
// ========================================================
const SHAPES = {
    balok: {
        judul: "Balok",
        rumus: "<p><strong>Luas Permukaan:</strong> 2 &times; (p&times;l + p&times;t + l&times;t)</p><p><strong>Volume:</strong> p &times; l &times; t</p>",
        defaults: { p: 4, l: 2.5, t: 2 },
        inputs: [
            { id: "p", label: "Panjang (p)", short: "p" },
            { id: "l", label: "Lebar (l)", short: "l" },
            { id: "t", label: "Tinggi (t)", short: "t" },
        ],
    },
    prisma: {
        judul: "Prisma Segitiga",
        rumus: "<p><strong>Luas Permukaan:</strong> (2 &times; Luas Alas) + (Keliling Alas &times; t_prisma)</p><p><strong>Volume:</strong> (0.5 &times; alas &times; t_segitiga) &times; t_prisma</p>",
        defaults: { alas: 6, tinggi_segitiga: 4, sisi1: 5, sisi2: 5, sisi3: 6, tinggi_prisma: 10 },
        inputs: [
            { id: "alas", label: "Alas Segitiga", short: "a" },
            { id: "tinggi_segitiga", label: "Tinggi Segitiga", short: "t_s" },
            { id: "sisi1", label: "Sisi Pertama Segitiga", short: "s1", hanyaLuas: true },
            { id: "sisi2", label: "Sisi Kedua Segitiga", short: "s2", hanyaLuas: true },
            { id: "sisi3", label: "Sisi Ketiga Segitiga", short: "s3", hanyaLuas: true },
            { id: "tinggi_prisma", label: "Tinggi Prisma", short: "t_p" },
        ],
    },
    kubus: {
        judul: "Kubus",
        rumus: "<p><strong>Luas Permukaan:</strong> 6 &times; r&sup2;</p><p><strong>Volume:</strong> r&sup3;</p>",
        defaults: { r: 3 },
        inputs: [{ id: "r", label: "Panjang Rusuk / Sisi (r)", short: "r" }],
    },
    limas: {
        judul: "Limas Segi Empat (Alas Persegi)",
        rumus: "<p><strong>Luas Permukaan:</strong> s&sup2; + 4 &times; (0.5 &times; s &times; t_sisi_tegak)</p><p><strong>Volume:</strong> (1/3) &times; s&sup2; &times; t_limas</p>",
        defaults: { sisi_alas: 6, tinggi_sisi_tegak: 5, tinggi_limas: 4 },
        inputs: [
            { id: "sisi_alas", label: "Panjang Sisi Alas", short: "s" },
            { id: "tinggi_sisi_tegak", label: "Tinggi Sisi Tegak (Segitiga)", short: "t_tegak", hanyaLuas: true },
            { id: "tinggi_limas", label: "Tinggi Limas", short: "t_limas", hanyaVolume: true },
        ],
    },
    tabung: {
        judul: "Tabung",
        rumus: "<p><strong>Luas Permukaan:</strong> 2 &times; &pi; &times; r &times; (r + t)</p><p><strong>Volume:</strong> &pi; &times; r&sup2; &times; t</p>",
        defaults: { r: 7, t: 10 },
        inputs: [
            { id: "r", label: "Jari-jari (r)", short: "r" },
            { id: "t", label: "Tinggi (t)", short: "t" },
        ],
    },
    kerucut: {
        judul: "Kerucut",
        rumus: "<p><strong>Luas Permukaan:</strong> &pi; &times; r &times; (r + s), s = &radic;(r&sup2; + t&sup2;)</p><p><strong>Volume:</strong> (1/3) &times; &pi; &times; r&sup2; &times; t</p>",
        defaults: { r: 3, t: 4 },
        inputs: [
            { id: "r", label: "Jari-jari (r)", short: "r" },
            { id: "t", label: "Tinggi (t)", short: "t" },
        ],
    },
    bola: {
        judul: "Bola",
        rumus: "<p><strong>Luas Permukaan:</strong> 4 &times; &pi; &times; r&sup2;</p><p><strong>Volume:</strong> (4/3) &times; &pi; &times; r&sup3;</p>",
        defaults: { r: 3 },
        inputs: [{ id: "r", label: "Jari-jari (r)", short: "r" }],
    },
};

// ========================================================
// 2. STATE & REFERENSI DOM
// ========================================================
let backendMode = "modular";
let activeShape = "balok";
let pyReady = false;
let autoRotate = true;
let wireframeOnly = false;
const calcHistory = [];

const pyStatusEl = document.getElementById("pyStatus");
const judulBangunEl = document.getElementById("judulBangun");
const infoRumusEl = document.getElementById("infoRumus");
const hudDimensiEl = document.getElementById("hudDimensi");
const execLogEl = document.getElementById("execLogText");
const execTimeBadgeEl = document.getElementById("execTimeBadge");
const modeHitungEl = document.getElementById("modeHitung");
const dynamicInputsEl = document.getElementById("dynamicInputs");
const pesanErrorEl = document.getElementById("pesanError");
const formHitungEl = document.getElementById("formHitung");
const btnResetEl = document.getElementById("btnReset");
const btnPresetEl = document.getElementById("btnPreset");
const btnAutoRotateEl = document.getElementById("btnAutoRotate");
const btnWireframeEl = document.getElementById("btnWireframe");
const btnResetCamEl = document.getElementById("btnResetCam");
const hasilContainerEl = document.getElementById("hasilContainer");
const resultBackendTagEl = document.getElementById("resultBackendTag");
const isiHasilEl = document.getElementById("isiHasil");
const stdoutDetailsEl = document.getElementById("stdoutDetails");
const pythonStdoutEl = document.getElementById("pythonStdout");
const historySectionEl = document.getElementById("historySection");
const historyListEl = document.getElementById("historyList");
const btnClearHistoryEl = document.getElementById("btnClearHistory");
const canvasContainer = document.getElementById("canvas3d");

window.onPyScriptReady = () => {
    pyReady = true;
    pyStatusEl.classList.remove("loading");
    pyStatusEl.classList.add("ready");
    pyStatusEl.innerHTML = '<span class="dot"></span> Python WebAssembly Siap';
};

// ========================================================
// 3. INISIALISASI THREE.JS SCENE
// ========================================================
const DEFAULT_CAM_POS = new THREE.Vector3(4.2, 3.1, 4.8);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    45,
    canvasContainer.clientWidth / Math.max(1, canvasContainer.clientHeight),
    0.1,
    100
);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
canvasContainer.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 2.2;
controls.maxDistance = 14;

scene.add(new THREE.AmbientLight(0xffffff, 0.8));

const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
keyLight.position.set(5, 8, 6);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x10b981, 1.0);
fillLight.position.set(-5, -3, -4);
scene.add(fillLight);

// Grid & Glowing Floor Ring
const gridHelper = new THREE.GridHelper(10, 14, 0x1e3a5f, 0x0f172a);
gridHelper.position.y = -1.75;
scene.add(gridHelper);

const ringGeom = new THREE.RingGeometry(1.55, 1.62, 64);
const ringMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
});
const floorRing = new THREE.Mesh(ringGeom, ringMat);
floorRing.rotation.x = -Math.PI / 2;
floorRing.position.y = -1.74;
scene.add(floorRing);

// Ambient Particle Dust for Depth
const particleCount = 90;
const particlePositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 14;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
}
const particleGeom = new THREE.BufferGeometry();
particleGeom.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
const particleMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.045,
    transparent: true,
    opacity: 0.45,
});
const particles = new THREE.Points(particleGeom, particleMat);
scene.add(particles);

let activeMeshGroup = null;
let targetScale = 1;
let currentAnimScale = 1;
let isDragging = false;
controls.addEventListener("start", () => { isDragging = true; });
controls.addEventListener("end", () => { isDragging = false; });

function disposeGroup(group) {
    if (!group) return;
    group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
            if (Array.isArray(obj.material)) {
                obj.material.forEach((m) => m.dispose());
            } else {
                obj.material.dispose();
            }
        }
    });
    scene.remove(group);
}

function createGeometryForShape(shapeKey, dims) {
    if (shapeKey === "balok") {
        return new THREE.BoxGeometry(dims.p, dims.t, dims.l);
    }
    if (shapeKey === "kubus") {
        return new THREE.BoxGeometry(dims.r, dims.r, dims.r);
    }
    if (shapeKey === "prisma") {
        const a = dims.alas;
        const h = dims.tinggi_segitiga;
        const shape = new THREE.Shape();
        shape.moveTo(-a / 2, -h / 2);
        shape.lineTo(a / 2, -h / 2);
        shape.lineTo(0, h / 2);
        shape.closePath();

        const geom = new THREE.ExtrudeGeometry(shape, {
            depth: dims.tinggi_prisma,
            bevelEnabled: false,
        });
        geom.center();
        return geom;
    }
    if (shapeKey === "limas") {
        const s = dims.sisi_alas;
        let h = dims.tinggi_limas;
        if (!h && dims.tinggi_sisi_tegak) {
            const half = s / 2;
            h = dims.tinggi_sisi_tegak > half
                ? Math.sqrt(dims.tinggi_sisi_tegak ** 2 - half ** 2)
                : dims.tinggi_sisi_tegak;
        }
        const radius = s / Math.SQRT2;
        const geom = new THREE.ConeGeometry(radius, h || 2, 4);
        geom.rotateY(Math.PI / 4);
        return geom;
    }
    if (shapeKey === "tabung") {
        return new THREE.CylinderGeometry(dims.r, dims.r, dims.t, 40);
    }
    if (shapeKey === "kerucut") {
        return new THREE.ConeGeometry(dims.r, dims.t, 40);
    }
    return new THREE.SphereGeometry(dims.r, 36, 24);
}

function updateHUD(shapeKey, dims) {
    const visible = getVisibleInputs(shapeKey, modeHitungEl.value);
    hudDimensiEl.innerHTML = visible
        .map((field) => `<span class="hud-pill">${field.short}: ${dims[field.id]}</span>`)
        .join("");
}

function update3DObject(shapeKey, rawDims, animatePop = false) {
    const defaults = SHAPES[shapeKey].defaults;
    const dims = { ...defaults };
    for (const key of Object.keys(rawDims)) {
        if (Number.isFinite(rawDims[key]) && rawDims[key] > 0) {
            dims[key] = rawDims[key];
        }
    }

    const prevRotationY = activeMeshGroup ? activeMeshGroup.rotation.y : 0;
    disposeGroup(activeMeshGroup);

    const geometry = createGeometryForShape(shapeKey, dims);
    geometry.computeBoundingBox();
    const size = new THREE.Vector3();
    geometry.boundingBox.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    targetScale = 2.45 / maxDim;
    currentAnimScale = animatePop ? targetScale * 0.72 : targetScale;

    const group = new THREE.Group();
    const fillMaterial = new THREE.MeshPhysicalMaterial({
        color: backendMode === "modular" ? 0x0ea5e9 : 0x10b981,
        emissive: backendMode === "modular" ? 0x064e3b : 0x065f46,
        emissiveIntensity: 0.38,
        transparent: true,
        opacity: wireframeOnly ? 0.06 : 0.36,
        roughness: 0.18,
        metalness: 0.12,
        side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, fillMaterial);
    const edges = new THREE.EdgesGeometry(geometry, 15);
    const lineMaterial = new THREE.LineBasicMaterial({
        color: backendMode === "modular" ? 0x22d3ee : 0x34d399,
        transparent: true,
        opacity: wireframeOnly ? 1 : 0.92,
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);

    group.add(mesh);
    group.add(wireframe);
    group.scale.setScalar(currentAnimScale);
    group.rotation.y = animatePop ? 0.35 : prevRotationY;

    activeMeshGroup = group;
    scene.add(activeMeshGroup);
    updateHUD(shapeKey, dims);
}

function animate() {
    requestAnimationFrame(animate);
    if (activeMeshGroup) {
        if (Math.abs(currentAnimScale - targetScale) > 0.001) {
            currentAnimScale += (targetScale - currentAnimScale) * 0.14;
            activeMeshGroup.scale.setScalar(currentAnimScale);
        }
        if (autoRotate && !isDragging) {
            activeMeshGroup.rotation.y += 0.0045;
        }
    }
    particles.rotation.y += 0.0004;
    controls.update();
    renderer.render(scene, camera);
}
animate();

const resizeObserver = new ResizeObserver(() => {
    const w = canvasContainer.clientWidth;
    const h = Math.max(1, canvasContainer.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
});
resizeObserver.observe(canvasContainer);

// ========================================================
// 4. MANIPULASI FORM INPUT DINAMIS, VALIDASI & RIWAYAT
// ========================================================
function getVisibleInputs(shapeKey, calcMode) {
    return SHAPES[shapeKey].inputs.filter((inp) => {
        if (inp.hanyaLuas && calcMode === "2") return false;
        if (inp.hanyaVolume && calcMode === "1") return false;
        return true;
    });
}

function readCurrentNumbers() {
    const inputs = dynamicInputsEl.querySelectorAll("input");
    const result = {};
    inputs.forEach((el) => {
        const parsed = Number.parseFloat(el.value);
        if (Number.isFinite(parsed) && parsed > 0) {
            result[el.dataset.key] = parsed;
        }
    });
    return result;
}

function renderDynamicInputs() {
    const calcMode = modeHitungEl.value;
    const existing = {};
    dynamicInputsEl.querySelectorAll("input").forEach((el) => {
        existing[el.dataset.key] = el.value;
    });

    const fields = getVisibleInputs(activeShape, calcMode);
    dynamicInputsEl.innerHTML = "";

    fields.forEach((field) => {
        const wrap = document.createElement("div");
        wrap.className = "input-group";

        const label = document.createElement("label");
        label.setAttribute("for", `inp_${field.id}`);
        label.textContent = field.label;

        const input = document.createElement("input");
        input.type = "number";
        input.step = "any";
        input.min = "0";
        input.id = `inp_${field.id}`;
        input.dataset.key = field.id;
        input.placeholder = `Contoh: ${SHAPES[activeShape].defaults[field.id]}`;
        input.value = existing[field.id] ?? "";

        input.addEventListener("input", () => {
            pesanErrorEl.classList.add("hidden");
            update3DObject(activeShape, readCurrentNumbers());
        });

        wrap.appendChild(label);
        wrap.appendChild(input);
        dynamicInputsEl.appendChild(wrap);
    });
}

function selectShape(shapeKey) {
    activeShape = shapeKey;
    document.querySelectorAll(".shape-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.shape === shapeKey);
    });

    judulBangunEl.textContent = SHAPES[shapeKey].judul;
    infoRumusEl.innerHTML = SHAPES[shapeKey].rumus;
    pesanErrorEl.classList.add("hidden");
    hasilContainerEl.classList.add("hidden");
    execLogEl.textContent = "Menunggu eksekusi...";
    execTimeBadgeEl.classList.add("hidden");

    renderDynamicInputs();
    update3DObject(shapeKey, readCurrentNumbers(), true);
}

function showError(msg) {
    pesanErrorEl.textContent = msg;
    pesanErrorEl.classList.remove("hidden");
    hasilContainerEl.classList.add("hidden");
}

function validateStrictInputs() {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const payload = {};

    for (const field of fields) {
        const el = document.getElementById(`inp_${field.id}`);
        const raw = el ? el.value.trim() : "";
        if (raw === "") {
            return { ok: false, error: `Kolom "${field.label}" tidak boleh kosong.` };
        }
        const num = Number(raw);
        if (!Number.isFinite(num) || num <= 0) {
            return {
                ok: false,
                error: `Nilai "${field.label}" harus berupa angka yang lebih besar dari 0 (sesuai validasi.py).`,
            };
        }
        payload[field.id] = num;
    }

    return { ok: true, payload };
}

function renderHistory() {
    if (calcHistory.length === 0) {
        historySectionEl.classList.add("hidden");
        return;
    }
    historySectionEl.classList.remove("hidden");
    historyListEl.innerHTML = calcHistory
        .map(
            (item) => `
            <li class="history-item">
                <div class="history-meta">
                    <strong>${item.shapeTitle}</strong>
                    <span>${item.backendLabel} &bull; ${item.params}</span>
                </div>
                <div class="history-vals">${item.summary}</div>
            </li>
        `
        )
        .join("");
}

// ========================================================
// 5. EVENT LISTENERS & JEMBATAN PYSCRIPT
// ========================================================
document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        backendMode = btn.dataset.backend;
        document.querySelectorAll(".mode-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.backend === backendMode);
        });
        execTimeBadgeEl.classList.add("hidden");
        execLogEl.textContent =
            backendMode === "modular"
                ? "Mode 1 aktif: Siap memanggil modul terpisah (*.py)"
                : "Mode 2 aktif: Siap memanggil Rumus_BR.py";
        floorRing.material.color.setHex(backendMode === "modular" ? 0x22d3ee : 0x34d399);
        update3DObject(activeShape, readCurrentNumbers());
    });
});

document.querySelectorAll(".shape-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectShape(btn.dataset.shape));
});

document.querySelectorAll(".calc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        modeHitungEl.value = tab.dataset.calc;
        document.querySelectorAll(".calc-tab").forEach((t) => {
            t.classList.toggle("active", t === tab);
        });
        pesanErrorEl.classList.add("hidden");
        renderDynamicInputs();
        update3DObject(activeShape, readCurrentNumbers());
    });
});

btnAutoRotateEl.addEventListener("click", () => {
    autoRotate = !autoRotate;
    btnAutoRotateEl.classList.toggle("active", autoRotate);
    btnAutoRotateEl.textContent = `Auto-Rotate: ${autoRotate ? "ON" : "OFF"}`;
});

btnWireframeEl.addEventListener("click", () => {
    wireframeOnly = !wireframeOnly;
    btnWireframeEl.classList.toggle("active", wireframeOnly);
    btnWireframeEl.textContent = wireframeOnly ? "Mode: Rangka" : "Mode: Kaca";
    update3DObject(activeShape, readCurrentNumbers());
});

btnResetCamEl.addEventListener("click", () => {
    camera.position.copy(DEFAULT_CAM_POS);
    controls.target.set(0, 0, 0);
    controls.update();
});

btnPresetEl.addEventListener("click", () => {
    const defaults = SHAPES[activeShape].defaults;
    dynamicInputsEl.querySelectorAll("input").forEach((el) => {
        if (defaults[el.dataset.key] !== undefined) {
            el.value = defaults[el.dataset.key];
        }
    });
    pesanErrorEl.classList.add("hidden");
    update3DObject(activeShape, readCurrentNumbers());
});

btnResetEl.addEventListener("click", () => {
    dynamicInputsEl.querySelectorAll("input").forEach((el) => {
        el.value = "";
    });
    pesanErrorEl.classList.add("hidden");
    hasilContainerEl.classList.add("hidden");
    execLogEl.textContent = "Menunggu eksekusi...";
    execTimeBadgeEl.classList.add("hidden");
    update3DObject(activeShape, {});
});

btnClearHistoryEl.addEventListener("click", () => {
    calcHistory.length = 0;
    renderHistory();
});

formHitungEl.addEventListener("submit", (event) => {
    event.preventDefault();

    const validation = validateStrictInputs();
    if (!validation.ok) {
        showError(validation.error);
        return;
    }

    if (!pyReady || typeof window.pyBridge !== "function") {
        showError("PyScript (Python WebAssembly) masih dimuat. Tunggu beberapa detik lalu coba lagi.");
        return;
    }

    const rawResponse = window.pyBridge(
        backendMode,
        activeShape,
        modeHitungEl.value,
        JSON.stringify(validation.payload)
    );
    const res = JSON.parse(rawResponse);

    if (!res.ok) {
        showError(res.error || "Terjadi kesalahan saat eksekusi Python.");
        return;
    }

    pesanErrorEl.classList.add("hidden");
    execLogEl.textContent = `Executing: ${res.executed}`;
    if (typeof res.elapsed_ms === "number") {
        execTimeBadgeEl.textContent = `${res.elapsed_ms.toFixed(2)} ms`;
        execTimeBadgeEl.classList.remove("hidden");
    }

    resultBackendTagEl.textContent = backendMode === "modular" ? "Mode 1: Modular" : "Mode 2: Rumus_BR.py";

    const rows = [];
    const summaryParts = [];
    if (res.garis_pelukis !== null && res.garis_pelukis !== undefined) {
        const val = Number(res.garis_pelukis).toFixed(2);
        rows.push(`<div class="result-item"><span>Garis Pelukis (s)</span><strong>${val}</strong></div>`);
    }
    if (res.luas !== null && res.luas !== undefined) {
        const val = Number(res.luas).toFixed(2);
        rows.push(`<div class="result-item"><span>Luas Permukaan</span><strong>${val}</strong></div>`);
        summaryParts.push(`L=${val}`);
    }
    if (res.volume !== null && res.volume !== undefined) {
        const val = Number(res.volume).toFixed(2);
        rows.push(`<div class="result-item"><span>Volume</span><strong>${val}</strong></div>`);
        summaryParts.push(`V=${val}`);
    }

    isiHasilEl.innerHTML = rows.join("");
    if (res.stdout) {
        pythonStdoutEl.textContent = res.stdout;
        stdoutDetailsEl.classList.remove("hidden");
    } else {
        stdoutDetailsEl.classList.add("hidden");
    }
    hasilContainerEl.classList.remove("hidden");

    const paramSummary = Object.entries(validation.payload)
        .map(([k, v]) => `${k}=${v}`)
        .join(", ");
    calcHistory.unshift({
        shapeTitle: SHAPES[activeShape].judul,
        backendLabel: backendMode === "modular" ? "Modular" : "Rumus_BR.py",
        params: paramSummary,
        summary: summaryParts.join(" | "),
    });
    if (calcHistory.length > 5) calcHistory.pop();
    renderHistory();
});

// Render awal saat halaman dibuka
selectShape("balok");
