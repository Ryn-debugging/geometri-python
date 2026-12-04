import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ========================================================
// 1. KONFIGURASI 7 BANGUN RUANG
// ========================================================
const SHAPES = {
    balok: {
        judul: "Balok",
        canUnfold: true,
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
        canUnfold: true,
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
        canUnfold: true,
        rumus: "<p><strong>Luas Permukaan:</strong> 6 &times; r&sup2;</p><p><strong>Volume:</strong> r&sup3;</p>",
        defaults: { r: 3 },
        inputs: [{ id: "r", label: "Panjang Rusuk / Sisi (r)", short: "r" }],
    },
    limas: {
        judul: "Limas Segi Empat (Alas Persegi)",
        canUnfold: true,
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
        canUnfold: false,
        rumus: "<p><strong>Luas Permukaan:</strong> 2 &times; &pi; &times; r &times; (r + t)</p><p><strong>Volume:</strong> &pi; &times; r&sup2; &times; t</p>",
        defaults: { r: 7, t: 10 },
        inputs: [
            { id: "r", label: "Jari-jari (r)", short: "r" },
            { id: "t", label: "Tinggi (t)", short: "t" },
        ],
    },
    kerucut: {
        judul: "Kerucut",
        canUnfold: false,
        rumus: "<p><strong>Luas Permukaan:</strong> &pi; &times; r &times; (r + s), s = &radic;(r&sup2; + t&sup2;)</p><p><strong>Volume:</strong> (1/3) &times; &pi; &times; r&sup2; &times; t</p>",
        defaults: { r: 3, t: 4 },
        inputs: [
            { id: "r", label: "Jari-jari (r)", short: "r" },
            { id: "t", label: "Tinggi (t)", short: "t" },
        ],
    },
    bola: {
        judul: "Bola",
        canUnfold: false,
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
let inputFlow = "wizard";
let wizardStepIndex = 0;
let pyReady = false;
let autoRotate = true;
let showLabels = true;
let unfoldMode = false;
let wireframeOnly = false;
const calcHistory = [];
const shapeValues = {
    balok: {},
    prisma: {},
    kubus: {},
    limas: {},
    tabung: {},
    kerucut: {},
    bola: {},
};

const pyStatusEl = document.getElementById("pyStatus");
const judulBangunEl = document.getElementById("judulBangun");
const infoRumusEl = document.getElementById("infoRumus");
const hudDimensiEl = document.getElementById("hudDimensi");
const hudGridScaleEl = document.getElementById("hudGridScale");
const execLogBoxEl = document.getElementById("execLogBox");
const execLogEl = document.getElementById("execLogText");
const execTimeBadgeEl = document.getElementById("execTimeBadge");
const pythonTerminalLogEl = document.getElementById("pythonTerminalLog");
const btnCopyLogEl = document.getElementById("btnCopyLog");
const modeHitungEl = document.getElementById("modeHitung");
const satuanUkuranEl = document.getElementById("satuanUkuran");
const wizardContainerEl = document.getElementById("wizardContainer");
const wizardStepLabelEl = document.getElementById("wizardStepLabel");
const wizardProgressBarEl = document.getElementById("wizardProgressBar");
const wizardStepChipsEl = document.getElementById("wizardStepChips");
const wizardTerminalPromptEl = document.getElementById("wizardTerminalPrompt");
const wizardQuestionLabelEl = document.getElementById("wizardQuestionLabel");
const wizardInputEl = document.getElementById("wizardInput");
const wizardUnitTagEl = document.getElementById("wizardUnitTag");
const btnWizardPrevEl = document.getElementById("btnWizardPrev");
const btnWizardNextEl = document.getElementById("btnWizardNext");
const btnFillStepEl = document.getElementById("btnFillStep");
const dynamicInputsEl = document.getElementById("dynamicInputs");
const pesanWarningEl = document.getElementById("pesanWarning");
const pesanErrorEl = document.getElementById("pesanError");
const formHitungEl = document.getElementById("formHitung");
const btnHitungEl = document.getElementById("btnHitung");
const btnResetEl = document.getElementById("btnReset");
const btnPresetEl = document.getElementById("btnPreset");
const btnAutoRotateEl = document.getElementById("btnAutoRotate");
const btnLabelsEl = document.getElementById("btnLabels");
const btnUnfoldEl = document.getElementById("btnUnfold");
const btnWireframeEl = document.getElementById("btnWireframe");
const btnResetCamEl = document.getElementById("btnResetCam");
const hasilContainerEl = document.getElementById("hasilContainer");
const resultBackendTagEl = document.getElementById("resultBackendTag");
const isiHasilEl = document.getElementById("isiHasil");
const langkahContainerEl = document.getElementById("langkahContainer");
const isiLangkahEl = document.getElementById("isiLangkah");
const historySectionEl = document.getElementById("historySection");
const historyListEl = document.getElementById("historyList");
const btnClearHistoryEl = document.getElementById("btnClearHistory");
const canvasContainer = document.getElementById("canvas3d");

function setPyReadyUI() {
    if (pyReady) return;
    pyReady = true;
    pyStatusEl.classList.remove("loading", "error");
    pyStatusEl.classList.add("ready");
    pyStatusEl.innerHTML = '<span class="dot"></span> Python WebAssembly Siap';

    btnHitungEl.disabled = false;
    btnHitungEl.classList.remove("is-loading");
    btnHitungEl.setAttribute("aria-busy", "false");
    btnHitungEl.innerHTML = '<span id="btnHitungLabel">Hitung dengan Python</span>';

    execLogBoxEl.classList.remove("is-error");
    execLogEl.textContent = "Python WebAssembly siap. Jawab parameter lalu jalankan Python.";
    renderInteractiveTerminalPreview();
}

window.onPyScriptReady = setPyReadyUI;
if (typeof window.pyBridge === "function") {
    setPyReadyUI();
}

// Fallback jika CDN PyScript gagal/lambat dimuat setelah 30 detik
setTimeout(() => {
    if (pyReady) return;
    pyStatusEl.classList.remove("loading");
    pyStatusEl.classList.add("error");
    pyStatusEl.innerHTML = '<span class="dot"></span> PyScript gagal dimuat';
    btnHitungEl.innerHTML = '<span id="btnHitungLabel">Python Belum Siap (Muat Ulang)</span>';
    execLogBoxEl.classList.add("is-error");
    execLogEl.textContent =
        "PyScript belum merespons. Pastikan dijalankan lewat HTTP server / GitHub Pages dengan koneksi internet.";
}, 30000);

// ========================================================
// 4. INISIALISASI THREE.JS SCENE
// ========================================================
const DEFAULT_CAM_POS = new THREE.Vector3(4.2, 3.2, 4.9);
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
controls.maxDistance = 15;

scene.add(new THREE.AmbientLight(0xffffff, 0.85));

const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.45);
keyLight.position.set(5, 8, 6);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x10b981, 0.95);
fillLight.position.set(-5, -3, -4);
scene.add(fillLight);

// Grid Lantai Referensi Proporsional & Ring Neon
const GRID_CELL_COUNT = 24;
const gridHelper = new THREE.GridHelper(GRID_CELL_COUNT, GRID_CELL_COUNT, 0x22d3ee, 0x132238);
gridHelper.material.transparent = true;
gridHelper.material.opacity = 0.36;
gridHelper.position.y = -1.6;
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
floorRing.position.y = -1.59;
scene.add(floorRing);

// Ambient Particle Dust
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
    opacity: 0.42,
});
const particles = new THREE.Points(particleGeom, particleMat);
scene.add(particles);

// State Animasi 3D (Scale Lerp, Unfold Lerp, Grid Lerp)
let activeMeshGroup = null;
let activeUnfoldUpdater = null;
let currentUnfoldProgress = 0;
let targetUnfoldProgress = 0;

let prevRenderedShape = null;
let prevWorldBox = new THREE.Vector3(2.2, 2.2, 2.2);
const targetGroupScale = new THREE.Vector3(1, 1, 1);
const currentGroupScale = new THREE.Vector3(1, 1, 1);

let targetGridCellSize = 0.6;
let currentGridCellSize = 0.6;
let targetFloorY = -1.5;
let currentFloorY = -1.5;
let isDragging = false;

controls.addEventListener("start", () => { isDragging = true; });
controls.addEventListener("end", () => { isDragging = false; });

function disposeGroup(group) {
    if (!group) return;
    group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => {
                if (m.map) m.map.dispose();
                m.dispose();
            });
        }
    });
    scene.remove(group);
}

// ========================================================
// 5. HELPER LABEL DIMENSI 3D & PEMBANGUN GEOMETRI + UNFOLD
// ========================================================
function formatShortNum(n) {
    if (!Number.isFinite(n)) return String(n);
    if (Math.abs(n) >= 1e6) return n.toExponential(2);
    if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
    return Number(n.toFixed(2)).toString();
}

function createTextSprite(text, colorHex = "#22d3ee") {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 84;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "700 28px 'JetBrains Mono', Consolas, monospace";
    const textWidth = ctx.measureText(text).width;
    const pillW = Math.min(canvas.width - 16, textWidth + 38);
    const pillH = 52;
    const x = (canvas.width - pillW) / 2;
    const y = (canvas.height - pillH) / 2;

    ctx.fillStyle = "rgba(4, 10, 24, 0.88)";
    ctx.strokeStyle = colorHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, pillW, pillH, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    const mat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.renderOrder = 20;
    return sprite;
}

function addDimensionLine(parentGroup, start, end, labelText, labelOffset, scaleFactor, colorHex = 0xfbbf24) {
    const lineGeom = new THREE.BufferGeometry().setFromPoints([start, end]);
    const lineMat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.95,
    });
    const line = new THREE.Line(lineGeom, lineMat);
    line.renderOrder = 10;
    parentGroup.add(line);

    const dotGeom = new THREE.SphereGeometry(0.032 / scaleFactor, 10, 10);
    const dotMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const d1 = new THREE.Mesh(dotGeom, dotMat);
    d1.position.copy(start);
    const d2 = new THREE.Mesh(dotGeom.clone(), dotMat.clone());
    d2.position.copy(end);
    parentGroup.add(d1, d2);

    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5).add(labelOffset);
    const hexCss = `#${colorHex.toString(16).padStart(6, "0")}`;
    const sprite = createTextSprite(labelText, hexCss);
    sprite.position.copy(mid);
    sprite.scale.set(0.86 / scaleFactor, 0.23 / scaleFactor, 1);
    parentGroup.add(sprite);
}

function createMaterials() {
    const isModular = backendMode === "modular";
    const fillMat = new THREE.MeshPhysicalMaterial({
        color: isModular ? 0x0ea5e9 : 0x10b981,
        emissive: isModular ? 0x064e3b : 0x065f46,
        emissiveIntensity: 0.36,
        transparent: true,
        opacity: wireframeOnly ? 0.06 : unfoldMode ? 0.45 : 0.36,
        roughness: 0.18,
        metalness: 0.12,
        side: THREE.DoubleSide,
    });
    const lineMat = new THREE.LineBasicMaterial({
        color: isModular ? 0x22d3ee : 0x34d399,
        transparent: true,
        opacity: wireframeOnly ? 1 : 0.92,
    });
    return { fillMat, lineMat };
}

function addPlanePanel(parent, w, h, fillMat, lineMat) {
    const geom = new THREE.PlaneGeometry(w, h);
    const mesh = new THREE.Mesh(geom, fillMat);
    const edges = new THREE.EdgesGeometry(geom);
    const wire = new THREE.LineSegments(edges, lineMat);
    parent.add(mesh, wire);
}

function addTrianglePanel(parent, baseW, slantH, fillMat, lineMat) {
    const shape = new THREE.Shape();
    shape.moveTo(-baseW / 2, 0);
    shape.lineTo(baseW / 2, 0);
    shape.lineTo(0, slantH);
    shape.closePath();

    const geom = new THREE.ShapeGeometry(shape);
    const mesh = new THREE.Mesh(geom, fillMat);
    const edges = new THREE.EdgesGeometry(geom);
    const wire = new THREE.LineSegments(edges, lineMat);
    parent.add(mesh, wire);
}

function buildBoxNetGroup(W, H, D, fillMat, lineMat) {
    const root = new THREE.Group();

    // Base (Bottom) di y = -H/2
    const bottom = new THREE.Group();
    bottom.position.set(0, -H / 2, 0);
    bottom.rotation.x = -Math.PI / 2;
    addPlanePanel(bottom, W, D, fillMat, lineMat);
    root.add(bottom);

    // Front face pivot di (0, -H/2, +D/2)
    const frontPivot = new THREE.Group();
    frontPivot.position.set(0, -H / 2, D / 2);
    const frontFace = new THREE.Group();
    frontFace.position.set(0, H / 2, 0);
    addPlanePanel(frontFace, W, H, fillMat, lineMat);
    frontPivot.add(frontFace);
    root.add(frontPivot);

    // Back face pivot di (0, -H/2, -D/2) + Top face menempel di tepi atas Back
    const backPivot = new THREE.Group();
    backPivot.position.set(0, -H / 2, -D / 2);
    const backFace = new THREE.Group();
    backFace.position.set(0, H / 2, 0);
    addPlanePanel(backFace, W, H, fillMat, lineMat);
    backPivot.add(backFace);

    const topPivot = new THREE.Group();
    topPivot.position.set(0, H, 0);
    const topFace = new THREE.Group();
    topFace.position.set(0, 0, D / 2);
    topFace.rotation.x = -Math.PI / 2;
    addPlanePanel(topFace, W, D, fillMat, lineMat);
    topPivot.add(topFace);
    backPivot.add(topPivot);
    root.add(backPivot);

    // Right face pivot di (+W/2, -H/2, 0)
    const rightPivot = new THREE.Group();
    rightPivot.position.set(W / 2, -H / 2, 0);
    const rightFace = new THREE.Group();
    rightFace.position.set(0, H / 2, 0);
    rightFace.rotation.y = Math.PI / 2;
    addPlanePanel(rightFace, D, H, fillMat, lineMat);
    rightPivot.add(rightFace);
    root.add(rightPivot);

    // Left face pivot di (-W/2, -H/2, 0)
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-W / 2, -H / 2, 0);
    const leftFace = new THREE.Group();
    leftFace.position.set(0, H / 2, 0);
    leftFace.rotation.y = -Math.PI / 2;
    addPlanePanel(leftFace, D, H, fillMat, lineMat);
    leftPivot.add(leftFace);
    root.add(leftPivot);

    const applyUnfold = (u) => {
        const angle = u * (Math.PI / 2);
        frontPivot.rotation.x = angle;
        backPivot.rotation.x = -angle;
        topPivot.rotation.x = -angle;
        rightPivot.rotation.z = -angle;
        leftPivot.rotation.z = angle;
    };

    return { root, applyUnfold };
}

function buildLimasNetGroup(s, h, fillMat, lineMat) {
    const root = new THREE.Group();

    const base = new THREE.Group();
    base.position.set(0, -h / 2, 0);
    base.rotation.x = -Math.PI / 2;
    addPlanePanel(base, s, s, fillMat, lineMat);
    root.add(base);

    const slantLen = Math.hypot(h, s / 2);
    const alpha = Math.atan2(h, s / 2);
    const foldedTilt = Math.PI / 2 - alpha;

    const frontPivot = new THREE.Group();
    frontPivot.position.set(0, -h / 2, s / 2);
    addTrianglePanel(frontPivot, s, slantLen, fillMat, lineMat);
    root.add(frontPivot);

    const backPivot = new THREE.Group();
    backPivot.position.set(0, -h / 2, -s / 2);
    addTrianglePanel(backPivot, s, slantLen, fillMat, lineMat);
    root.add(backPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(s / 2, -h / 2, 0);
    const rightTri = new THREE.Group();
    rightTri.rotation.y = Math.PI / 2;
    addTrianglePanel(rightTri, s, slantLen, fillMat, lineMat);
    rightPivot.add(rightTri);
    root.add(rightPivot);

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-s / 2, -h / 2, 0);
    const leftTri = new THREE.Group();
    leftTri.rotation.y = -Math.PI / 2;
    addTrianglePanel(leftTri, s, slantLen, fillMat, lineMat);
    leftPivot.add(leftTri);
    root.add(leftPivot);

    const applyUnfold = (u) => {
        frontPivot.rotation.x = THREE.MathUtils.lerp(-foldedTilt, Math.PI / 2, u);
        backPivot.rotation.x = THREE.MathUtils.lerp(foldedTilt, -Math.PI / 2, u);
        rightPivot.rotation.z = THREE.MathUtils.lerp(foldedTilt, -Math.PI / 2, u);
        leftPivot.rotation.z = THREE.MathUtils.lerp(-foldedTilt, Math.PI / 2, u);
    };

    return { root, applyUnfold };
}

function buildPrismaNetGroup(a, hTri, D, fillMat, lineMat) {
    const root = new THREE.Group();

    const base = new THREE.Group();
    base.position.set(0, -hTri / 2, 0);
    base.rotation.x = -Math.PI / 2;
    addPlanePanel(base, a, D, fillMat, lineMat);
    root.add(base);

    const slantSide = Math.hypot(a / 2, hTri);
    const beta = Math.atan2(hTri, a / 2);
    const foldedTilt = Math.PI / 2 - beta;

    const rightPivot = new THREE.Group();
    rightPivot.position.set(a / 2, -hTri / 2, 0);
    const rightFace = new THREE.Group();
    rightFace.position.set(0, slantSide / 2, 0);
    rightFace.rotation.y = Math.PI / 2;
    addPlanePanel(rightFace, D, slantSide, fillMat, lineMat);
    rightPivot.add(rightFace);
    root.add(rightPivot);

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-a / 2, -hTri / 2, 0);
    const leftFace = new THREE.Group();
    leftFace.position.set(0, slantSide / 2, 0);
    leftFace.rotation.y = -Math.PI / 2;
    addPlanePanel(leftFace, D, slantSide, fillMat, lineMat);
    leftPivot.add(leftFace);
    root.add(leftPivot);

    const frontPivot = new THREE.Group();
    frontPivot.position.set(0, -hTri / 2, D / 2);
    addTrianglePanel(frontPivot, a, hTri, fillMat, lineMat);
    root.add(frontPivot);

    const backPivot = new THREE.Group();
    backPivot.position.set(0, -hTri / 2, -D / 2);
    addTrianglePanel(backPivot, a, hTri, fillMat, lineMat);
    root.add(backPivot);

    const applyUnfold = (u) => {
        rightPivot.rotation.z = THREE.MathUtils.lerp(foldedTilt, -Math.PI / 2, u);
        leftPivot.rotation.z = THREE.MathUtils.lerp(-foldedTilt, Math.PI / 2, u);
        frontPivot.rotation.x = u * (Math.PI / 2);
        backPivot.rotation.x = -u * (Math.PI / 2);
    };

    return { root, applyUnfold };
}

function buildSolidGeometry(shapeKey, visDims) {
    if (shapeKey === "balok") {
        return new THREE.BoxGeometry(visDims.p, visDims.t, visDims.l);
    }
    if (shapeKey === "kubus") {
        return new THREE.BoxGeometry(visDims.r, visDims.r, visDims.r);
    }
    if (shapeKey === "prisma") {
        const a = visDims.alas;
        const h = visDims.tinggi_segitiga;
        const shape = new THREE.Shape();
        shape.moveTo(-a / 2, -h / 2);
        shape.lineTo(a / 2, -h / 2);
        shape.lineTo(0, h / 2);
        shape.closePath();

        const geom = new THREE.ExtrudeGeometry(shape, {
            depth: visDims.tinggi_prisma,
            bevelEnabled: false,
        });
        geom.center();
        return geom;
    }
    if (shapeKey === "limas") {
        const s = visDims.sisi_alas;
        const h = visDims.visualHeight;
        const radius = s / Math.SQRT2;
        const geom = new THREE.ConeGeometry(radius, h, 4);
        geom.rotateY(Math.PI / 4);
        return geom;
    }
    if (shapeKey === "tabung") {
        return new THREE.CylinderGeometry(visDims.r, visDims.r, visDims.t, 44);
    }
    if (shapeKey === "kerucut") {
        return new THREE.ConeGeometry(visDims.r, visDims.t, 44);
    }
    return new THREE.SphereGeometry(visDims.r, 36, 26);
}

// ========================================================
// 6. NORMALISASI SKALA EKSTREM, GRID PROPORSIONAL & ANOTASI
// ========================================================
function computeNormalizedVisuals(shapeKey, rawDims) {
    const defaults = SHAPES[shapeKey].defaults;
    const realDims = { ...defaults };
    for (const key of Object.keys(rawDims)) {
        if (Number.isFinite(rawDims[key]) && rawDims[key] > 0) {
            realDims[key] = rawDims[key];
        }
    }

    // Untuk Limas: jika mode Luas saja, hitung tinggi vertikal dari sisi miring
    if (shapeKey === "limas") {
        const half = realDims.sisi_alas / 2;
        if (modeHitungEl.value === "1" || !rawDims.tinggi_limas) {
            const tt = realDims.tinggi_sisi_tegak;
            realDims.visualHeight = tt > half ? Math.sqrt(tt ** 2 - half ** 2) : Math.max(tt * 0.8, 0.25 * realDims.sisi_alas);
        } else {
            realDims.visualHeight = realDims.tinggi_limas;
        }
    }

    // Clamp rasio ekstrem (mis. p=10000, l=1) agar mesh tidak menjadi garis tak terlihat
    const relevantKeys = Object.keys(defaults).filter((k) => k !== "sisi1" && k !== "sisi2" && k !== "sisi3");
    const vals = relevantKeys.map((k) => (k === "tinggi_limas" || k === "tinggi_sisi_tegak" ? realDims.visualHeight || realDims[k] : realDims[k]));
    const maxReal = Math.max(...vals, 0.0001);
    const defaultMax = Math.max(...Object.values(defaults));

    const visDims = { ...realDims };
    const minRatio = 0.06;
    for (const k of Object.keys(visDims)) {
        if (typeof visDims[k] === "number") {
            visDims[k] = Math.max(visDims[k], maxReal * minRatio);
        }
    }

    // Skala visual dibatasi aman di [1.45 .. 3.05] scene units (aman untuk r=10000)
    const ratioToDefault = maxReal / defaultMax;
    const visualSpan = THREE.MathUtils.clamp(
        2.15 * Math.pow(THREE.MathUtils.clamp(ratioToDefault, 0.2, 8), 0.16),
        1.45,
        3.05
    );

    const scaleFactor = visualSpan / maxReal;
    return { realDims, visDims, scaleFactor, maxReal };
}

function chooseProportionalGridStep(scaleFactor) {
    // Pilih kelipatan 1, 2, 5 × 10^k agar 1 kotak grid berada di 0.35 - 0.85 scene units
    const idealRealStep = 0.55 / scaleFactor;
    const mag = Math.pow(10, Math.floor(Math.log10(Math.max(idealRealStep, 1e-9))));
    for (const mult of [1, 2, 5, 10]) {
        const candidate = mult * mag;
        const cellScene = candidate * scaleFactor;
        if (cellScene >= 0.34) {
            return { stepReal: candidate, cellScene };
        }
    }
    return { stepReal: mag * 10, cellScene: mag * 10 * scaleFactor };
}

function addShapeAnnotations(group, shapeKey, realDims, visDims, scaleFactor, unit) {
    if (!showLabels) return;
    const off = 0.18 / scaleFactor;
    const calcMode = modeHitungEl.value;

    if (shapeKey === "balok") {
        const hw = visDims.p / 2;
        const hh = visDims.t / 2;
        const hd = visDims.l / 2;
        addDimensionLine(
            group,
            new THREE.Vector3(-hw, -hh - off, hd + off),
            new THREE.Vector3(hw, -hh - off, hd + off),
            `p = ${formatShortNum(realDims.p)} ${unit}`,
            new THREE.Vector3(0, -off * 0.9, 0),
            scaleFactor,
            0x22d3ee
        );
        addDimensionLine(
            group,
            new THREE.Vector3(hw + off, -hh - off, -hd),
            new THREE.Vector3(hw + off, -hh - off, hd),
            `l = ${formatShortNum(realDims.l)} ${unit}`,
            new THREE.Vector3(off * 1.1, -off * 0.6, 0),
            scaleFactor,
            0x34d399
        );
        addDimensionLine(
            group,
            new THREE.Vector3(hw + off, -hh, hd + off),
            new THREE.Vector3(hw + off, hh, hd + off),
            `t = ${formatShortNum(realDims.t)} ${unit}`,
            new THREE.Vector3(off * 1.2, 0, 0),
            scaleFactor,
            0xfbbf24
        );
    } else if (shapeKey === "kubus") {
        const hr = visDims.r / 2;
        addDimensionLine(
            group,
            new THREE.Vector3(-hr, -hr - off, hr + off),
            new THREE.Vector3(hr, -hr - off, hr + off),
            `r = ${formatShortNum(realDims.r)} ${unit}`,
            new THREE.Vector3(0, -off * 0.9, 0),
            scaleFactor,
            0x22d3ee
        );
        addDimensionLine(
            group,
            new THREE.Vector3(hr + off, -hr, hr + off),
            new THREE.Vector3(hr + off, hr, hr + off),
            `r = ${formatShortNum(realDims.r)} ${unit}`,
            new THREE.Vector3(off * 1.2, 0, 0),
            scaleFactor,
            0xfbbf24
        );
    } else if (shapeKey === "prisma") {
        const ha = visDims.alas / 2;
        const hh = visDims.tinggi_segitiga / 2;
        const hd = visDims.tinggi_prisma / 2;
        addDimensionLine(
            group,
            new THREE.Vector3(-ha, -hh - off, hd + off * 0.6),
            new THREE.Vector3(ha, -hh - off, hd + off * 0.6),
            `a = ${formatShortNum(realDims.alas)} ${unit}`,
            new THREE.Vector3(0, -off * 0.9, 0),
            scaleFactor,
            0x22d3ee
        );
        addDimensionLine(
            group,
            new THREE.Vector3(0, -hh, hd + off * 0.5),
            new THREE.Vector3(0, hh, hd + off * 0.5),
            `t_s = ${formatShortNum(realDims.tinggi_segitiga)} ${unit}`,
            new THREE.Vector3(off * 1.1, 0, off * 0.3),
            scaleFactor,
            0xfbbf24
        );
        addDimensionLine(
            group,
            new THREE.Vector3(ha + off, -hh - off * 0.4, -hd),
            new THREE.Vector3(ha + off, -hh - off * 0.4, hd),
            `t_p = ${formatShortNum(realDims.tinggi_prisma)} ${unit}`,
            new THREE.Vector3(off * 1.1, -off * 0.5, 0),
            scaleFactor,
            0x34d399
        );
    } else if (shapeKey === "limas") {
        const hs = visDims.sisi_alas / 2;
        const hh = visDims.visualHeight / 2;
        addDimensionLine(
            group,
            new THREE.Vector3(-hs, -hh - off, hs + off * 0.6),
            new THREE.Vector3(hs, -hh - off, hs + off * 0.6),
            `s = ${formatShortNum(realDims.sisi_alas)} ${unit}`,
            new THREE.Vector3(0, -off * 0.9, 0),
            scaleFactor,
            0x22d3ee
        );
        if (calcMode === "2" || calcMode === "3") {
            addDimensionLine(
                group,
                new THREE.Vector3(0, -hh, 0),
                new THREE.Vector3(0, hh, 0),
                `t_limas = ${formatShortNum(realDims.tinggi_limas)} ${unit}`,
                new THREE.Vector3(off * 1.4, 0, 0),
                scaleFactor,
                0xfbbf24
            );
        }
        if (calcMode === "1" || calcMode === "3") {
            addDimensionLine(
                group,
                new THREE.Vector3(0, -hh, hs + off * 0.35),
                new THREE.Vector3(0, hh, off * 0.35),
                `t_tegak = ${formatShortNum(realDims.tinggi_sisi_tegak)} ${unit}`,
                new THREE.Vector3(-off * 1.3, off * 0.3, off * 0.7),
                scaleFactor,
                0x34d399
            );
        }
    } else if (shapeKey === "tabung") {
        const r = visDims.r;
        const hh = visDims.t / 2;
        addDimensionLine(
            group,
            new THREE.Vector3(0, hh + off * 0.35, 0),
            new THREE.Vector3(r, hh + off * 0.35, 0),
            `r = ${formatShortNum(realDims.r)} ${unit}`,
            new THREE.Vector3(0, off * 0.9, 0),
            scaleFactor,
            0x22d3ee
        );
        addDimensionLine(
            group,
            new THREE.Vector3(r + off, -hh, 0),
            new THREE.Vector3(r + off, hh, 0),
            `t = ${formatShortNum(realDims.t)} ${unit}`,
            new THREE.Vector3(off * 1.2, 0, 0),
            scaleFactor,
            0xfbbf24
        );
    } else if (shapeKey === "kerucut") {
        const r = visDims.r;
        const hh = visDims.t / 2;
        const sVal = Math.hypot(realDims.r, realDims.t);
        addDimensionLine(
            group,
            new THREE.Vector3(0, -hh - off * 0.35, 0),
            new THREE.Vector3(r, -hh - off * 0.35, 0),
            `r = ${formatShortNum(realDims.r)} ${unit}`,
            new THREE.Vector3(0, -off * 0.9, 0),
            scaleFactor,
            0x22d3ee
        );
        addDimensionLine(
            group,
            new THREE.Vector3(0, -hh, 0),
            new THREE.Vector3(0, hh, 0),
            `t = ${formatShortNum(realDims.t)} ${unit}`,
            new THREE.Vector3(-off * 1.1, 0, 0),
            scaleFactor,
            0xfbbf24
        );
        addDimensionLine(
            group,
            new THREE.Vector3(r + off * 0.6, -hh, 0),
            new THREE.Vector3(off * 0.6, hh, 0),
            `s = ${formatShortNum(sVal)} ${unit}`,
            new THREE.Vector3(off * 1.2, off * 0.3, 0),
            scaleFactor,
            0x34d399
        );
    } else if (shapeKey === "bola") {
        const r = visDims.r;
        // Cincin ekuator agar bentuk bola terasa lebih jelas
        const eqGeom = new THREE.RingGeometry(r * 0.995, r * 1.01, 48);
        const eqMat = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.45,
            side: THREE.DoubleSide,
        });
        const eqRing = new THREE.Mesh(eqGeom, eqMat);
        eqRing.rotation.x = Math.PI / 2;
        group.add(eqRing);

        addDimensionLine(
            group,
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(r, 0, 0),
            `r = ${formatShortNum(realDims.r)} ${unit}`,
            new THREE.Vector3(0, off * 1.0, 0),
            scaleFactor,
            0xfbbf24
        );
    }
}

function updateHUD(shapeKey, realDims, gridStepReal) {
    const unit = satuanUkuranEl.value;
    const visible = getVisibleInputs(shapeKey, modeHitungEl.value);
    const activeField = inputFlow === "wizard" ? visible[wizardStepIndex] : null;
    hudDimensiEl.innerHTML = visible
        .map((f) => {
            const isActive = activeField && activeField.id === f.id ? " is-active" : "";
            return `<span class="hud-pill${isActive}">${f.short}: ${formatShortNum(realDims[f.id])} ${unit}</span>`;
        })
        .join("");
    hudGridScaleEl.textContent = `Grid: 1 kotak = ${formatShortNum(gridStepReal)} ${unit}`;
}

function updateUnfoldButtonState() {
    const supported = SHAPES[activeShape].canUnfold;
    if (!supported) {
        unfoldMode = false;
        targetUnfoldProgress = 0;
        currentUnfoldProgress = 0;
        btnUnfoldEl.disabled = true;
        btnUnfoldEl.classList.remove("active");
        btnUnfoldEl.textContent = "Unfold: Bangun Datar";
        btnUnfoldEl.title = "Jaring-jaring tersedia untuk Balok, Prisma Segitiga, Kubus, dan Limas Segi Empat";
    } else {
        btnUnfoldEl.disabled = false;
        btnUnfoldEl.classList.toggle("active", unfoldMode);
        btnUnfoldEl.textContent = `Jaring-Jaring: ${unfoldMode ? "ON" : "OFF"}`;
        btnUnfoldEl.title = "Buka/tutup jaring-jaring untuk melihat sisi Luas Permukaan";
    }
}

function update3DObject(shapeKey, rawDims, animatePop = false) {
    const unit = satuanUkuranEl.value;
    const { realDims, visDims, scaleFactor } = computeNormalizedVisuals(shapeKey, rawDims);
    const { stepReal, cellScene } = chooseProportionalGridStep(scaleFactor);

    const prevRotY = activeMeshGroup ? activeMeshGroup.rotation.y : 0;
    const oldBox = prevWorldBox.clone();
    const isSameShape = prevRenderedShape === shapeKey && !animatePop;

    disposeGroup(activeMeshGroup);
    activeUnfoldUpdater = null;

    const group = new THREE.Group();
    const { fillMat, lineMat } = createMaterials();
    let halfHeightScene = 1.0;

    if (SHAPES[shapeKey].canUnfold && (unfoldMode || currentUnfoldProgress > 0.01)) {
        let netObj;
        if (shapeKey === "balok") {
            netObj = buildBoxNetGroup(visDims.p, visDims.t, visDims.l, fillMat, lineMat);
            halfHeightScene = (visDims.t / 2) * scaleFactor;
        } else if (shapeKey === "kubus") {
            netObj = buildBoxNetGroup(visDims.r, visDims.r, visDims.r, fillMat, lineMat);
            halfHeightScene = (visDims.r / 2) * scaleFactor;
        } else if (shapeKey === "limas") {
            netObj = buildLimasNetGroup(visDims.sisi_alas, visDims.visualHeight, fillMat, lineMat);
            halfHeightScene = (visDims.visualHeight / 2) * scaleFactor;
        } else {
            netObj = buildPrismaNetGroup(visDims.alas, visDims.tinggi_segitiga, visDims.tinggi_prisma, fillMat, lineMat);
            halfHeightScene = (visDims.tinggi_segitiga / 2) * scaleFactor;
        }
        group.add(netObj.root);
        netObj.applyUnfold(currentUnfoldProgress);
        activeUnfoldUpdater = netObj.applyUnfold;
    } else {
        const geometry = buildSolidGeometry(shapeKey, visDims);
        geometry.computeBoundingBox();
        const boxSize = new THREE.Vector3();
        geometry.boundingBox.getSize(boxSize);
        halfHeightScene = (boxSize.y / 2) * scaleFactor;

        const mesh = new THREE.Mesh(geometry, fillMat);
        const edges = new THREE.EdgesGeometry(geometry, 15);
        const wireframe = new THREE.LineSegments(edges, lineMat);
        group.add(mesh, wireframe);
    }

    if (!unfoldMode && currentUnfoldProgress < 0.05) {
        addShapeAnnotations(group, shapeKey, realDims, visDims, scaleFactor, unit);
    }

    // Hitung bounding world baru untuk smooth scale lerp saat ukuran input berubah
    const newWorldBox = new THREE.Vector3(
        (shapeKey === "balok" ? visDims.p : shapeKey === "prisma" ? visDims.alas : shapeKey === "limas" ? visDims.sisi_alas : shapeKey === "kubus" ? visDims.r : visDims.r * 2) * scaleFactor,
        halfHeightScene * 2,
        (shapeKey === "balok" ? visDims.l : shapeKey === "prisma" ? visDims.tinggi_prisma : shapeKey === "limas" ? visDims.sisi_alas : shapeKey === "kubus" ? visDims.r : visDims.r * 2) * scaleFactor
    );

    targetGroupScale.setScalar(scaleFactor);
    if (animatePop) {
        currentGroupScale.setScalar(scaleFactor * 0.72);
    } else if (isSameShape && oldBox.x > 0.01 && oldBox.y > 0.01 && oldBox.z > 0.01) {
        currentGroupScale.set(
            scaleFactor * THREE.MathUtils.clamp(oldBox.x / Math.max(0.01, newWorldBox.x), 0.35, 2.8),
            scaleFactor * THREE.MathUtils.clamp(oldBox.y / Math.max(0.01, newWorldBox.y), 0.35, 2.8),
            scaleFactor * THREE.MathUtils.clamp(oldBox.z / Math.max(0.01, newWorldBox.z), 0.35, 2.8)
        );
    } else {
        currentGroupScale.setScalar(scaleFactor);
    }

    group.scale.copy(currentGroupScale);
    group.rotation.y = animatePop ? 0.35 : prevRotY;

    prevRenderedShape = shapeKey;
    prevWorldBox.copy(newWorldBox);
    activeMeshGroup = group;
    scene.add(activeMeshGroup);

    targetGridCellSize = cellScene;
    targetFloorY = -halfHeightScene - 0.12;
    if (animatePop) {
        currentGridCellSize = cellScene;
        currentFloorY = targetFloorY;
    }

    updateHUD(shapeKey, realDims, stepReal);
}

function animate() {
    requestAnimationFrame(animate);

    if (activeMeshGroup) {
        currentGroupScale.lerp(targetGroupScale, 0.16);
        activeMeshGroup.scale.copy(currentGroupScale);

        if (activeUnfoldUpdater && Math.abs(currentUnfoldProgress - targetUnfoldProgress) > 0.001) {
            currentUnfoldProgress += (targetUnfoldProgress - currentUnfoldProgress) * 0.12;
            activeUnfoldUpdater(currentUnfoldProgress);
            if (Math.abs(currentUnfoldProgress - targetUnfoldProgress) <= 0.002) {
                currentUnfoldProgress = targetUnfoldProgress;
                activeUnfoldUpdater(currentUnfoldProgress);
                if (!unfoldMode && currentUnfoldProgress === 0) {
                    update3DObject(activeShape, readCurrentNumbers(), false);
                }
            }
        }

        if (autoRotate && !isDragging) {
            activeMeshGroup.rotation.y += 0.0042;
        }
    }

    currentGridCellSize += (targetGridCellSize - currentGridCellSize) * 0.14;
    currentFloorY += (targetFloorY - currentFloorY) * 0.14;
    gridHelper.scale.set(currentGridCellSize, 1, currentGridCellSize);
    gridHelper.position.y = currentFloorY;
    floorRing.position.y = currentFloorY + 0.01;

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
// 7. MANIPULASI FORM INPUT DINAMIS, VALIDASI & RIWAYAT
// ========================================================
function getVisibleInputs(shapeKey, calcMode) {
    return SHAPES[shapeKey].inputs.filter((inp) => {
        if (inp.hanyaLuas && calcMode === "2") return false;
        if (inp.hanyaVolume && calcMode === "1") return false;
        return true;
    });
}

function parseNumericInput(rawStr) {
    const teks = (rawStr ?? "").trim();
    if (!teks) return NaN;
    const norm = teks.includes(",") && !teks.includes(".") && teks.split(",").length === 2
        ? teks.replace(",", ".")
        : teks;
    const num = Number(norm);
    return num;
}

function readCurrentNumbers() {
    const values = shapeValues[activeShape] || {};
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const result = {};
    fields.forEach((field) => {
        const parsed = parseNumericInput(values[field.id] ?? "");
        if (Number.isFinite(parsed) && parsed > 0) {
            result[field.id] = parsed;
        }
    });
    return result;
}

function checkGeometryWarnings() {
    if (activeShape === "prisma" && modeHitungEl.value !== "2") {
        const nums = readCurrentNumbers();
        if (nums.sisi1 && nums.sisi2 && nums.sisi3) {
            const validTri =
                nums.sisi1 + nums.sisi2 > nums.sisi3 &&
                nums.sisi1 + nums.sisi3 > nums.sisi2 &&
                nums.sisi2 + nums.sisi3 > nums.sisi1;
            if (!validTri) {
                pesanWarningEl.textContent =
                    "Catatan geometri: Pada segitiga nyata, jumlah dua sisi lebih besar dari sisi ketiga. Rumus keliling tetap dapat dihitung.";
                pesanWarningEl.classList.remove("hidden");
                return;
            }
        }
    }
    pesanWarningEl.classList.add("hidden");
}

function validateSingleField(field) {
    const raw = (shapeValues[activeShape][field.id] ?? "").trim();
    if (raw === "") {
        return { ok: false, error: `${field.label} tidak boleh kosong.` };
    }
    const num = parseNumericInput(raw);
    if (Number.isNaN(num)) {
        return {
            ok: false,
            error: `${field.label} tidak valid ('${raw}'). Masukkan angka yang benar (bukan huruf/simbol).`,
        };
    }
    if (!Number.isFinite(num)) {
        return {
            ok: false,
            error: `${field.label} terlalu besar atau tidak terdefinisi (NaN/Infinity).`,
        };
    }
    if (num === 0) {
        return {
            ok: false,
            error: `${field.label} tidak boleh bernilai 0! Masukkan angka lebih besar dari 0.`,
        };
    }
    if (num < 0) {
        return {
            ok: false,
            error: `${field.label} tidak boleh negatif! Masukkan angka lebih besar dari 0.`,
        };
    }
    return { ok: true, raw, num };
}

function renderInteractiveTerminalPreview() {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const unit = satuanUkuranEl.value;
    const modeMap = { "1": "1. Luas Permukaan", "2": "2. Volume", "3": "3. Keduanya" };
    const cmdLine =
        backendMode === "modular"
            ? '$ python "versi modular/main.py"'
            : '$ python "versi 1 File/Rumus_BR.py"';
    const inputFn = backendMode === "modular" ? "validasi.input_angka" : "input_angka";

    const lines = [
        cmdLine,
        `--- PERHITUNGAN ${SHAPES[activeShape].judul.toUpperCase()} ---`,
        `Pilih perhitungan (1/2/3): ${modeMap[modeHitungEl.value]}`,
        "",
    ];

    fields.forEach((field, idx) => {
        const raw = (shapeValues[activeShape][field.id] ?? "").trim();
        const prefix = `${field.id} = ${inputFn}("Masukkan ${field.label} (${unit}): ")`;
        if (inputFlow === "wizard" && idx === wizardStepIndex) {
            lines.push(`>>> ${prefix}  <-- [Aktif: ${raw || "menunggu input..."}]`);
        } else if (raw !== "") {
            lines.push(`    ${prefix}  -> ${raw} ${unit}`);
        } else {
            lines.push(`    ${prefix}  -> (belum diisi)`);
        }
    });

    pythonTerminalLogEl.textContent = lines.join("\n");
}

function renderWizard() {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const unit = satuanUkuranEl.value;
    if (wizardStepIndex >= fields.length) wizardStepIndex = Math.max(0, fields.length - 1);

    const currentField = fields[wizardStepIndex];
    const pct = ((wizardStepIndex + 1) / Math.max(1, fields.length)) * 100;
    wizardStepLabelEl.textContent = `Pertanyaan ${wizardStepIndex + 1} dari ${fields.length}`;
    wizardProgressBarEl.style.width = `${pct}%`;

    wizardStepChipsEl.innerHTML = fields
        .map((field, idx) => {
            const raw = (shapeValues[activeShape][field.id] ?? "").trim();
            const check = validateSingleField(field);
            const cls =
                idx === wizardStepIndex
                    ? "active"
                    : check.ok
                    ? "done"
                    : "";
            const text = check.ok ? `✓ ${field.short}=${raw}` : `${idx + 1}. ${field.short}`;
            return `<button type="button" class="wizard-chip ${cls}" data-step="${idx}">${text}</button>`;
        })
        .join("");

    wizardStepChipsEl.querySelectorAll(".wizard-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
            wizardStepIndex = Number(chip.dataset.step);
            pesanErrorEl.classList.add("hidden");
            renderWizard();
            renderInteractiveTerminalPreview();
            update3DObject(activeShape, readCurrentNumbers());
            wizardInputEl.focus();
        });
    });

    const inputFn = backendMode === "modular" ? "validasi.input_angka" : "input_angka";
    wizardTerminalPromptEl.textContent = `>>> ${currentField.id} = ${inputFn}("Masukkan ${currentField.label} (${unit}): ")`;
    wizardQuestionLabelEl.textContent = `Masukkan ${currentField.label}:`;
    wizardInputEl.placeholder = `Contoh: ${SHAPES[activeShape].defaults[currentField.id]}`;
    wizardInputEl.value = shapeValues[activeShape][currentField.id] ?? "";
    wizardUnitTagEl.textContent = unit;

    btnWizardPrevEl.disabled = wizardStepIndex === 0;
    btnWizardNextEl.textContent =
        wizardStepIndex === fields.length - 1 ? "Selesai & Hitung ▶" : "Lanjut →";
}

function renderDynamicInputs() {
    const calcMode = modeHitungEl.value;
    const unit = satuanUkuranEl.value;
    const fields = getVisibleInputs(activeShape, calcMode);
    dynamicInputsEl.innerHTML = "";

    fields.forEach((field) => {
        const wrap = document.createElement("div");
        wrap.className = "input-group";

        const label = document.createElement("label");
        label.setAttribute("for", `inp_${field.id}`);
        label.textContent = field.label;

        const inputWrap = document.createElement("div");
        inputWrap.className = "input-with-unit";

        const input = document.createElement("input");
        input.type = "text";
        input.inputMode = "decimal";
        input.autocomplete = "off";
        input.id = `inp_${field.id}`;
        input.dataset.key = field.id;
        input.placeholder = `Contoh: ${SHAPES[activeShape].defaults[field.id]}`;
        input.value = shapeValues[activeShape][field.id] ?? "";

        const unitTag = document.createElement("span");
        unitTag.className = "unit-tag";
        unitTag.textContent = unit;

        input.addEventListener("input", () => {
            shapeValues[activeShape][field.id] = input.value;
            pesanErrorEl.classList.add("hidden");
            checkGeometryWarnings();
            update3DObject(activeShape, readCurrentNumbers());
            renderWizard();
            renderInteractiveTerminalPreview();
        });

        inputWrap.appendChild(input);
        inputWrap.appendChild(unitTag);
        wrap.appendChild(label);
        wrap.appendChild(inputWrap);
        dynamicInputsEl.appendChild(wrap);
    });
}

function updateInputFlowUI() {
    document.querySelectorAll(".flow-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.flow === inputFlow);
    });
    wizardContainerEl.classList.toggle("hidden", inputFlow !== "wizard");
    dynamicInputsEl.classList.toggle("hidden", inputFlow !== "form");
    renderWizard();
    renderInteractiveTerminalPreview();
    update3DObject(activeShape, readCurrentNumbers());
}

function selectShape(shapeKey) {
    activeShape = shapeKey;
    wizardStepIndex = 0;
    document.querySelectorAll(".shape-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.shape === shapeKey);
    });

    judulBangunEl.textContent = SHAPES[shapeKey].judul;
    infoRumusEl.innerHTML = SHAPES[shapeKey].rumus;
    pesanErrorEl.classList.add("hidden");
    pesanWarningEl.classList.add("hidden");
    hasilContainerEl.classList.add("hidden");
    execLogBoxEl.classList.remove("is-error");
    execLogEl.textContent = pyReady
        ? "Python WebAssembly siap. Jawab parameter lalu jalankan Python."
        : "Menunggu runtime Python WebAssembly siap...";
    execTimeBadgeEl.classList.add("hidden");

    updateUnfoldButtonState();
    renderDynamicInputs();
    renderWizard();
    renderInteractiveTerminalPreview();
    update3DObject(shapeKey, readCurrentNumbers(), true);
}

function showError(msg, logMsg = null, terminalLog = null) {
    pesanErrorEl.textContent = msg;
    pesanErrorEl.classList.remove("hidden");
    hasilContainerEl.classList.add("hidden");
    execLogBoxEl.classList.add("is-error");
    execTimeBadgeEl.classList.add("hidden");
    execLogEl.textContent = logMsg || `Validasi ditolak: ${msg}`;
    if (terminalLog) {
        pythonTerminalLogEl.textContent = terminalLog;
    } else {
        const cmdLine =
            backendMode === "modular"
                ? '$ python "versi modular/main.py"'
                : '$ python "versi 1 File/Rumus_BR.py"';
        pythonTerminalLogEl.textContent = `${cmdLine}\n>>> [VALIDASI GAGAL] ${msg}`;
    }
}

function validateStrictInputs() {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const rawPayload = {};
    const labelMap = {};

    for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        labelMap[field.id] = field.label;
        const check = validateSingleField(field);
        if (!check.ok) {
            return { ok: false, error: check.error, failedIndex: i };
        }
        rawPayload[field.id] = check.raw;
    }

    return { ok: true, rawPayload, labelMap };
}

function formatResultNumber(val) {
    if (!Number.isFinite(val)) return String(val);
    if (Math.abs(val) >= 1e15) return val.toExponential(4);
    if (Math.abs(val - Math.round(val)) < 1e-9) {
        return Math.round(val).toLocaleString("en-US");
    }
    return val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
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
// 8. EKSEKUSI PYTHON & EVENT LISTENERS
// ========================================================
function executePythonCalculation() {
    if (!pyReady || typeof window.pyBridge !== "function") {
        showError(
            "PyScript (Python WebAssembly) masih dimuat. Tunggu beberapa detik hingga siap.",
            "Runtime PyScript belum siap."
        );
        return;
    }

    const validation = validateStrictInputs();
    if (!validation.ok) {
        if (inputFlow === "wizard" && typeof validation.failedIndex === "number") {
            wizardStepIndex = validation.failedIndex;
            renderWizard();
            wizardInputEl.focus();
        }
        showError(validation.error, `Validasi gagal (${backendMode}): ${validation.error}`);
        return;
    }

    let res;
    try {
        const rawResponse = window.pyBridge(
            backendMode,
            activeShape,
            modeHitungEl.value,
            satuanUkuranEl.value,
            JSON.stringify(validation.rawPayload),
            JSON.stringify(validation.labelMap)
        );
        res = JSON.parse(rawResponse);
    } catch {
        showError(
            "Gagal berkomunikasi dengan modul Python. Periksa kembali angka yang dimasukkan.",
            "Kesalahan bridge JS-Python ditangani."
        );
        return;
    }

    if (!res.ok) {
        showError(
            res.error || "Terjadi kesalahan saat validasi/eksekusi Python.",
            res.log_error || res.error,
            res.terminal_log || null
        );
        return;
    }

    pesanErrorEl.classList.add("hidden");
    execLogBoxEl.classList.remove("is-error");
    execLogEl.textContent = `Executing: ${res.executed}`;
    if (typeof res.elapsed_ms === "number") {
        execTimeBadgeEl.textContent = `${res.elapsed_ms.toFixed(2)} ms`;
        execTimeBadgeEl.classList.remove("hidden");
    }

    if (res.terminal_log) {
        pythonTerminalLogEl.textContent = res.terminal_log;
    }

    resultBackendTagEl.textContent = backendMode === "modular" ? "Mode 1: Modular" : "Mode 2: Rumus_BR.py";

    const u = res.unit || satuanUkuranEl.value;
    const rows = [];
    const summaryParts = [];
    if (res.garis_pelukis !== null && res.garis_pelukis !== undefined) {
        const val = formatResultNumber(Number(res.garis_pelukis));
        rows.push(`<div class="result-item"><span>Garis Pelukis (s)</span><strong>${val} ${u}</strong></div>`);
    }
    if (res.luas !== null && res.luas !== undefined) {
        const val = formatResultNumber(Number(res.luas));
        rows.push(`<div class="result-item"><span>Luas Permukaan</span><strong>${val} ${u}&sup2;</strong></div>`);
        summaryParts.push(`L=${val} ${u}²`);
    }
    if (res.volume !== null && res.volume !== undefined) {
        const val = formatResultNumber(Number(res.volume));
        rows.push(`<div class="result-item"><span>Volume</span><strong>${val} ${u}&sup3;</strong></div>`);
        summaryParts.push(`V=${val} ${u}³`);
    }

    isiHasilEl.innerHTML = rows.join("");

    if (Array.isArray(res.langkah) && res.langkah.length > 0) {
        isiLangkahEl.innerHTML = res.langkah
            .map(
                (step) => `
                <div class="step-card">
                    <div class="step-card-title">${step.judul}</div>
                    ${step.baris.map((b) => `<div class="step-line">${b}</div>`).join("")}
                </div>
            `
            )
            .join("");
        langkahContainerEl.classList.remove("hidden");
    } else {
        langkahContainerEl.classList.add("hidden");
    }

    hasilContainerEl.classList.remove("hidden");

    const paramSummary = Object.entries(validation.rawPayload)
        .map(([k, v]) => `${k}=${v}${u}`)
        .join(", ");
    calcHistory.unshift({
        shapeTitle: SHAPES[activeShape].judul,
        backendLabel: backendMode === "modular" ? "Modular" : "Rumus_BR.py",
        params: paramSummary,
        summary: summaryParts.join(" | "),
    });
    if (calcHistory.length > 5) calcHistory.pop();
    renderHistory();
}

function handleWizardNext() {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const currentField = fields[wizardStepIndex];
    const check = validateSingleField(currentField);
    if (!check.ok) {
        showError(check.error, `Validasi langkah ${wizardStepIndex + 1} gagal: ${check.error}`);
        wizardInputEl.focus();
        return;
    }

    pesanErrorEl.classList.add("hidden");
    execLogBoxEl.classList.remove("is-error");

    if (wizardStepIndex < fields.length - 1) {
        wizardStepIndex += 1;
        renderWizard();
        renderInteractiveTerminalPreview();
        update3DObject(activeShape, readCurrentNumbers());
        wizardInputEl.focus();
    } else {
        executePythonCalculation();
    }
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        backendMode = btn.dataset.backend;
        document.querySelectorAll(".mode-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.backend === backendMode);
        });
        execLogBoxEl.classList.remove("is-error");
        execTimeBadgeEl.classList.add("hidden");
        execLogEl.textContent =
            backendMode === "modular"
                ? "Mode 1 aktif: Siap memanggil modul terpisah (*.py)"
                : "Mode 2 aktif: Siap memanggil Rumus_BR.py";
        floorRing.material.color.setHex(backendMode === "modular" ? 0x22d3ee : 0x34d399);
        renderWizard();
        renderInteractiveTerminalPreview();
        update3DObject(activeShape, readCurrentNumbers());
    });
});

document.querySelectorAll(".flow-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        inputFlow = btn.dataset.flow;
        pesanErrorEl.classList.add("hidden");
        renderDynamicInputs();
        updateInputFlowUI();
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
        renderWizard();
        renderInteractiveTerminalPreview();
        checkGeometryWarnings();
        update3DObject(activeShape, readCurrentNumbers());
    });
});

satuanUkuranEl.addEventListener("change", () => {
    const unit = satuanUkuranEl.value;
    dynamicInputsEl.querySelectorAll(".unit-tag").forEach((tag) => {
        tag.textContent = unit;
    });
    renderWizard();
    renderInteractiveTerminalPreview();
    update3DObject(activeShape, readCurrentNumbers());
});

wizardInputEl.addEventListener("input", () => {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const currentField = fields[wizardStepIndex];
    if (!currentField) return;

    shapeValues[activeShape][currentField.id] = wizardInputEl.value;
    const formEl = document.getElementById(`inp_${currentField.id}`);
    if (formEl) formEl.value = wizardInputEl.value;

    pesanErrorEl.classList.add("hidden");
    execLogBoxEl.classList.remove("is-error");
    checkGeometryWarnings();
    update3DObject(activeShape, readCurrentNumbers());
    renderInteractiveTerminalPreview();
});

wizardInputEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        handleWizardNext();
    }
});

btnWizardPrevEl.addEventListener("click", () => {
    if (wizardStepIndex > 0) {
        wizardStepIndex -= 1;
        pesanErrorEl.classList.add("hidden");
        renderWizard();
        renderInteractiveTerminalPreview();
        update3DObject(activeShape, readCurrentNumbers());
        wizardInputEl.focus();
    }
});

btnWizardNextEl.addEventListener("click", handleWizardNext);

btnFillStepEl.addEventListener("click", () => {
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    const currentField = fields[wizardStepIndex];
    if (!currentField) return;
    const val = String(SHAPES[activeShape].defaults[currentField.id]);
    shapeValues[activeShape][currentField.id] = val;
    wizardInputEl.value = val;
    const formEl = document.getElementById(`inp_${currentField.id}`);
    if (formEl) formEl.value = val;

    pesanErrorEl.classList.add("hidden");
    checkGeometryWarnings();
    renderWizard();
    renderInteractiveTerminalPreview();
    update3DObject(activeShape, readCurrentNumbers());
});

btnAutoRotateEl.addEventListener("click", () => {
    autoRotate = !autoRotate;
    btnAutoRotateEl.classList.toggle("active", autoRotate);
    btnAutoRotateEl.textContent = `Auto-Rotate: ${autoRotate ? "ON" : "OFF"}`;
});

btnLabelsEl.addEventListener("click", () => {
    showLabels = !showLabels;
    btnLabelsEl.classList.toggle("active", showLabels);
    btnLabelsEl.textContent = `Label 3D: ${showLabels ? "ON" : "OFF"}`;
    update3DObject(activeShape, readCurrentNumbers());
});

btnUnfoldEl.addEventListener("click", () => {
    if (!SHAPES[activeShape].canUnfold) return;
    unfoldMode = !unfoldMode;
    targetUnfoldProgress = unfoldMode ? 1 : 0;
    updateUnfoldButtonState();
    if (unfoldMode) {
        update3DObject(activeShape, readCurrentNumbers());
    }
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
    const fields = getVisibleInputs(activeShape, modeHitungEl.value);
    fields.forEach((field) => {
        if (defaults[field.id] !== undefined) {
            shapeValues[activeShape][field.id] = String(defaults[field.id]);
        }
    });
    wizardStepIndex = Math.max(0, fields.length - 1);
    pesanErrorEl.classList.add("hidden");
    execLogBoxEl.classList.remove("is-error");
    renderDynamicInputs();
    renderWizard();
    renderInteractiveTerminalPreview();
    checkGeometryWarnings();
    update3DObject(activeShape, readCurrentNumbers());
});

btnResetEl.addEventListener("click", () => {
    shapeValues[activeShape] = {};
    wizardStepIndex = 0;
    pesanErrorEl.classList.add("hidden");
    pesanWarningEl.classList.add("hidden");
    hasilContainerEl.classList.add("hidden");
    execLogBoxEl.classList.remove("is-error");
    execLogEl.textContent = pyReady
        ? "Python WebAssembly siap. Jawab parameter lalu jalankan Python."
        : "Menunggu runtime Python WebAssembly siap...";
    execTimeBadgeEl.classList.add("hidden");
    renderDynamicInputs();
    renderWizard();
    renderInteractiveTerminalPreview();
    update3DObject(activeShape, {});
});

btnCopyLogEl.addEventListener("click", async () => {
    const teks = pythonTerminalLogEl.textContent || "";
    if (!teks) return;
    try {
        await navigator.clipboard.writeText(teks);
        const orig = btnCopyLogEl.textContent;
        btnCopyLogEl.textContent = "Tersalin!";
        setTimeout(() => {
            btnCopyLogEl.textContent = orig;
        }, 1200);
    } catch {
        // Abaikan jika clipboard API tidak tersedia di context non-HTTPS
    }
});

btnClearHistoryEl.addEventListener("click", () => {
    calcHistory.length = 0;
    renderHistory();
});

formHitungEl.addEventListener("submit", (event) => {
    event.preventDefault();
    executePythonCalculation();
});

// Render awal saat halaman dibuka
selectShape("balok");
