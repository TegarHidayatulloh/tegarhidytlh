import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface LanyardProps {
  photoUrl?: string;
  anchor?: "left" | "center" | "right";
  intro?: boolean;
  className?: string;
}

const CARD_DIMS = { portrait: [1.6, 2.4] as const };
const ANCHOR_X = { left: 0.27, center: 0.5, right: 0.73 };
const CARD_THICK = 0.018;
const CARD_BEVEL = 0.007;
const NODE_COUNT = 4;
const INV_NODE_MASS = 20;
const SUBSTEP_DT = 1 / 960;
const SOLVER_ITERS = 2;
const STRAP_SEGS = 72;
const FOV_DEG = 24;
const STRAP_WIDTH = 0.36;
const RING_RADIUS = 0.095;
const RING_TUBE = 0.0135;
const SMALL_RING_R = 0.036;
const TEX_WIDTH = 1024;
const STRAP_U = [0, 0.07, 0.93, 1];
const STRAP_ANGLES = [-0.95, -0.28, 0.28, 0.95];

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function drawRoundedRectPath(
  path: THREE.Shape | THREE.Path,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  const k = rad * 0.4477;
  path.moveTo(x + rad, y);
  path.lineTo(x + w - rad, y);
  path.bezierCurveTo(x + w - k, y, x + w, y + k, x + w, y + rad);
  path.lineTo(x + w, y + h - rad);
  path.bezierCurveTo(x + w, y + h - k, x + w - k, y + h, x + w - rad, y + h);
  path.lineTo(x + rad, y + h);
  path.bezierCurveTo(x + k, y + h, x, y + h - k, x, y + h - rad);
  path.lineTo(x, y + rad);
  path.bezierCurveTo(x, y + k, x + k, y, x + rad, y);
}

function createCardLayout(cornerRadius: number) {
  const [width, height] = CARD_DIMS.portrait;
  const radius = lerp(0.03, Math.min(width, height) * 0.2, clamp(cornerRadius, 0, 1));
  const slot = { width: 0.34, height: 0.07, y: height / 2 - 0.13 };
  const ringY = height / 2 - 0.055;
  return { width, height, radius, slot, ringY, hangY: ringY + RING_RADIUS };
}

function createCardGeometry(layout: ReturnType<typeof createCardLayout>) {
  const { width, height, radius, slot } = layout;
  const shape = new THREE.Shape();
  drawRoundedRectPath(
    shape,
    -width / 2 + CARD_BEVEL,
    -height / 2 + CARD_BEVEL,
    width - CARD_BEVEL * 2,
    height - CARD_BEVEL * 2,
    Math.max(radius - CARD_BEVEL, 0.005)
  );
  const hole = new THREE.Path();
  drawRoundedRectPath(
    hole,
    -slot.width / 2 - CARD_BEVEL,
    slot.y - slot.height / 2 - CARD_BEVEL,
    slot.width + CARD_BEVEL * 2,
    slot.height + CARD_BEVEL * 2,
    slot.height / 2 + CARD_BEVEL
  );
  shape.holes.push(hole);

  const body = new THREE.ExtrudeGeometry(shape, {
    depth: CARD_THICK,
    bevelEnabled: true,
    bevelThickness: CARD_BEVEL,
    bevelSize: CARD_BEVEL,
    bevelSegments: 5,
    curveSegments: 24,
  });
  body.translate(0, 0, -CARD_THICK / 2);

  const face = new THREE.ShapeGeometry(shape, 24);
  const posAttr = face.getAttribute("position");
  const uvAttr = face.getAttribute("uv");
  for (let i = 0; i < posAttr.count; i++) {
    uvAttr.setXY(i, (posAttr.getX(i) + width / 2) / width, (posAttr.getY(i) + height / 2) / height);
  }
  uvAttr.needsUpdate = true;
  return { body, face };
}

function createClipGeometry(scale: number) {
  const shape = new THREE.Shape();
  const w = scale * 1.16;
  drawRoundedRectPath(shape, -w / 2 + 0.014, -0.061, w - 0.028, 0.122, 0.024);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 6,
    curveSegments: 10,
  });
  geo.translate(0, 0, -0.01);
  return geo;
}

function createStrapGeometry(segs: number) {
  const cols = STRAP_U.length;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(segs * cols * 3), 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(segs * cols * 3), 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(segs * cols * 2), 2));
  const indices: number[] = [];
  for (let i = 0; i < segs - 1; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const idx = i * cols + j;
      indices.push(idx, idx + cols, idx + 1, idx + 1, idx + cols, idx + cols + 1);
    }
  }
  geo.setIndex(indices);
  return geo;
}

function createStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.035, 0.035, 0.04);
  const planeGeo = new THREE.PlaneGeometry(1, 1);
  const mats: THREE.MeshBasicMaterial[] = [];

  const addPanel = (intensity: number, pos: [number, number, number], scale: [number, number], rotZ = 0) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(intensity, intensity, intensity),
      side: THREE.DoubleSide,
    });
    mats.push(mat);
    const mesh = new THREE.Mesh(planeGeo, mat);
    mesh.position.set(...pos);
    mesh.scale.set(scale[0], scale[1], 1);
    mesh.lookAt(0, 0, 0);
    mesh.rotateZ(rotZ);
    scene.add(mesh);
  };

  addPanel(2.6, [0, 4.5, 8], [9, 4]);
  addPanel(6, [-5.5, 0.5, 7], [0.9, 14]);
  addPanel(4, [5, -0.5, 8], [0.6, 14]);
  addPanel(3.5, [0, -1, 9], [24, 0.35], Math.PI / 3);
  addPanel(2.5, [1, 2.5, 9], [24, 0.2], Math.PI / 3);
  addPanel(1.4, [0, 6, -6], [12, 4]);
  addPanel(0.5, [0, -7, 1], [16, 6]);
  addPanel(0.9, [8, 0, -2], [4, 10]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.035);
  pmrem.dispose();
  planeGeo.dispose();
  mats.forEach((m) => m.dispose());
  return rt;
}

function createNoiseNormalTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  let seed = 7;
  const rand = () => {
    seed = (seed + 1831565813) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const grid = Float32Array.from({ length: 16384 }, () => rand());
  const sample = (x: number, y: number) => {
    let acc = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        acc += grid[((y + dy + 128) % 128) * 128 + ((x + dx + 128) % 128)];
      }
    }
    return (acc / 9) * 1.6;
  };

  const img = ctx.createImageData(128, 128);
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      const gx = sample((x - 1 + 128) % 128, y) - sample((x + 1) % 128, y);
      const gy = sample(x, (y - 1 + 128) % 128) - sample(x, (y + 1) % 128);
      const len = Math.hypot(gx, gy, 1);
      const idx = (y * 128 + x) * 4;
      img.data[idx] = ((gx / len) * 0.5 + 0.5) * 255;
      img.data[idx + 1] = ((gy / len) * 0.5 + 0.5) * 255;
      img.data[idx + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 7);
  return tex;
}

function createWeaveNormalTexture() {
  let seed = 19;
  const rand = () => {
    seed = (seed + 1831565813) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const noise = Float32Array.from({ length: 16384 }, () => rand());
  const bump = (t: number) => Math.sqrt(Math.max(0, 1 - 4 * t * t));
  const weave = (x: number, y: number) => {
    const ix = ((x % 128) + 128) % 128;
    const iy = ((y % 128) + 128) % 128;
    const fx = (ix / 128) * 8;
    const fy = (iy / 128) * 8;
    const cx = Math.floor(fx);
    const cy = Math.floor(fy);
    const dx = fx - cx - 0.5;
    const dy = fy - cy - 0.5;
    const even = (cx + cy) % 2 === 0;
    const hx = bump(dx) * (0.55 + 0.45 * Math.cos(dy * Math.PI * (even ? 1 : 0.6)));
    const hy = bump(dy) * (0.55 + 0.45 * Math.cos(dx * Math.PI * (even ? 0.6 : 1)));
    return (even ? Math.max(hx, hy * 0.7) : Math.max(hy, hx * 0.7)) + noise[iy * 128 + ix] * 0.08;
  };

  const data = new Uint8Array(65536);
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      const gx = (weave(x - 1, y) - weave(x + 1, y)) * 1.6;
      const gy = (weave(x, y - 1) - weave(x, y + 1)) * 1.6;
      const len = Math.hypot(gx, gy, 1);
      const idx = (y * 128 + x) * 4;
      data[idx] = ((gx / len) * 0.5 + 0.5) * 255;
      data[idx + 1] = ((gy / len) * 0.5 + 0.5) * 255;
      data[idx + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, 128, 128);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

function roundRectCtx(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawFrontIdCard(canvas: HTMLCanvasElement, photo: HTMLImageElement | null) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Deep dark cosmic backdrop matching alfari.my.id
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#050915");
  bg.addColorStop(0.55, "#0a142d");
  bg.addColorStop(1, "#03060f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Glowing radial highlights
  const rad1 = ctx.createRadialGradient(w * 0.8, h * 0.15, 20, w * 0.8, h * 0.15, 420);
  rad1.addColorStop(0, "rgba(44, 103, 237, 0.38)");
  rad1.addColorStop(1, "rgba(44, 103, 237, 0)");
  ctx.fillStyle = rad1;
  ctx.fillRect(0, 0, w, h);

  const rad2 = ctx.createRadialGradient(w * 0.2, h * 0.85, 20, w * 0.2, h * 0.85, 450);
  rad2.addColorStop(0, "rgba(56, 189, 248, 0.22)");
  rad2.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = rad2;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= w; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy <= h; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Top Header Row (below slot area)
  ctx.fillStyle = "#00f0ff";
  ctx.beginPath();
  ctx.arc(88, 186, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#93c5fd";
  ctx.font = "700 26px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("TEGAR.DEV // PORTFOLIO ID", 112, 195);

  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = "600 22px monospace";
  ctx.textAlign = "right";
  ctx.fillText("2026", w - 76, 195);

  // Portrait Box
  const px = 86;
  const py = 240;
  const pw = w - 172;
  const ph = 720;

  ctx.save();
  roundRectCtx(ctx, px, py, pw, ph, 42);
  ctx.fillStyle = "#0d1a35";
  ctx.fill();
  ctx.clip();

  if (photo) {
    const scale = Math.max(pw / photo.width, ph / photo.height) * 1.15;
    const dw = photo.width * scale;
    const dh = photo.height * scale;
    const dx = px + (pw - dw) / 2;
    const dy = py + (ph - dh) * 0.46;
    ctx.drawImage(photo, dx, dy, dw, dh);
  }

  // Bottom vignette inside portrait frame
  const vig = ctx.createLinearGradient(0, py + ph * 0.68, 0, py + ph);
  vig.addColorStop(0, "rgba(5, 9, 21, 0)");
  vig.addColorStop(1, "rgba(5, 9, 21, 0.8)");
  ctx.fillStyle = vig;
  ctx.fillRect(px, py, pw, ph);
  ctx.restore();

  // Portrait border stroke
  ctx.save();
  roundRectCtx(ctx, px, py, pw, ph, 42);
  ctx.strokeStyle = "rgba(96, 165, 250, 0.5)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Name & Role below portrait
  ctx.textAlign = "center";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 54px Inter, sans-serif";
  ctx.fillText("TEGAR HIDAYATULLOH", w / 2, 1052);

  // Role Gradient Pill
  const pillW = 680;
  const pillH = 64;
  const pillX = (w - pillW) / 2;
  const pillY = 1088;
  ctx.save();
  roundRectCtx(ctx, pillX, pillY, pillW, pillH, 32);
  ctx.fillStyle = "rgba(44, 103, 237, 0.25)";
  ctx.fill();
  ctx.strokeStyle = "rgba(96, 165, 250, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#93c5fd";
  ctx.font = "700 27px Inter, sans-serif";
  ctx.fillText("WEB DEV · NETWORK · DESIGN", w / 2, 1130);

  // Credentials
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 26px Inter, sans-serif";
  ctx.fillText("S1 Sistem Informasi · UNHASY (IPK 3.88)", w / 2, 1216);

  ctx.fillStyle = "#64748b";
  ctx.font = "500 23px monospace";
  ctx.fillText("JOMBANG · JAWA TIMUR · INDONESIA", w / 2, 1262);

  // Divider + Bottom Barcode Strip
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(86, 1320);
  ctx.lineTo(w - 86, 1320);
  ctx.stroke();

  let bx = 92;
  let barSeed = 42;
  while (bx < w - 340) {
    barSeed = (barSeed * 1664525 + 1013904223) >>> 0;
    const bw = 4 + (barSeed % 10);
    const gap = 5 + ((barSeed >> 4) % 7);
    ctx.fillStyle = "rgba(148, 163, 184, 0.5)";
    ctx.fillRect(bx, 1364, bw, 58);
    bx += bw + gap;
  }

  ctx.textAlign = "right";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 24px monospace";
  ctx.fillText("ID // TH-0388", w - 92, 1404);
}

function drawBackIdCard(canvas: HTMLCanvasElement) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#040712");
  bg.addColorStop(0.5, "#091329");
  bg.addColorStop(1, "#040712");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w / 2, h * 0.42, 40, w / 2, h * 0.42, 460);
  glow.addColorStop(0, "rgba(44, 103, 237, 0.32)");
  glow.addColorStop(1, "rgba(44, 103, 237, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Monogram Circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(w / 2, 420, 128, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(44, 103, 237, 0.16)";
  ctx.fill();
  ctx.strokeStyle = "rgba(96, 165, 250, 0.55)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = "center";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 92px Inter, sans-serif";
  ctx.fillText("TH", w / 2, 452);

  ctx.fillStyle = "#60a5fa";
  ctx.font = "700 28px monospace";
  ctx.fillText("CORE DISCIPLINES", w / 2, 640);

  const items = [
    "PHP · Laravel & CodeIgniter",
    "Network & MikroTik Engineer",
    "Brand Softfire & Graphic Design",
    "Social Media Management",
  ];
  items.forEach((txt, idx) => {
    const y = 710 + idx * 96;
    ctx.save();
    roundRectCtx(ctx, 130, y, w - 260, 72, 18);
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 28px Inter, sans-serif";
    ctx.fillText(txt, w / 2, y + 46);
  });

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 24px monospace";
  ctx.fillText("tegarhidayatulloh86@gmail.com", w / 2, 1240);
  ctx.fillStyle = "#38bdf8";
  ctx.fillText("IG: @tegarhidytlh_ · WA: 0857-8467-6647", w / 2, 1295);
}

function drawStrapTexture(canvas: HTMLCanvasElement) {
  canvas.width = 192;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return 512 / 192;
  ctx.fillStyle = "#0b1222";
  ctx.fillRect(0, 0, 192, 512);

  ctx.fillStyle = "rgba(96, 165, 250, 0.16)";
  for (let y = 0; y < 512; y += 16) {
    ctx.fillRect(14, y, 2, 9);
    ctx.fillRect(176, y, 2, 9);
  }

  ctx.save();
  ctx.translate(96, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "rgba(226, 232, 240, 0.72)";
  ctx.font = "700 24px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TEGAR HIDAYATULLOH  ·  TEGAR.DEV", 0, 0);
  ctx.restore();

  return 512 / 192;
}

export const Lanyard: React.FC<LanyardProps> = ({
  photoUrl = "/tegar-photo.jpg",
  anchor = "right",
  intro = true,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({ photoUrl, anchor, intro });
  propsRef.current = { photoUrl, anchor, intro };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;

    const canvas = renderer.domElement;
    canvas.className = "lanyard-canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const scene = new THREE.Scene();
    const envRt = createStudioEnvironment(renderer);
    scene.environment = envRt.texture;

    const camera = new THREE.PerspectiveCamera(FOV_DEG, 1, 0.1, 200);
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(-2.5, 4, 6);
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.35);
    fillLight.position.set(3, -1, 4);
    scene.add(keyLight, fillLight);

    const frontCanvas = document.createElement("canvas");
    frontCanvas.width = TEX_WIDTH;
    frontCanvas.height = Math.round((TEX_WIDTH * CARD_DIMS.portrait[1]) / CARD_DIMS.portrait[0]);
    const backCanvas = document.createElement("canvas");
    backCanvas.width = frontCanvas.width;
    backCanvas.height = frontCanvas.height;
    const strapCanvas = document.createElement("canvas");

    drawFrontIdCard(frontCanvas, null);
    drawBackIdCard(backCanvas);
    const strapAspect = drawStrapTexture(strapCanvas);

    const frontTex = new THREE.CanvasTexture(frontCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = maxAniso;

    const backTex = new THREE.CanvasTexture(backCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.anisotropy = maxAniso;

    const strapTex = new THREE.CanvasTexture(strapCanvas);
    strapTex.colorSpace = THREE.SRGBColorSpace;
    strapTex.anisotropy = maxAniso;
    strapTex.wrapS = THREE.ClampToEdgeWrapping;
    strapTex.wrapT = THREE.RepeatWrapping;

    const cardNormal = createNoiseNormalTexture();
    const strapNormal = createWeaveNormalTexture();
    strapNormal.repeat.set(2, 2 * strapAspect);

    const faceMatFront = new THREE.MeshPhysicalMaterial({
      map: frontTex,
      normalMap: cardNormal,
      normalScale: new THREE.Vector2(0.06, 0.06),
      roughness: 0.38,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });
    const faceMatBack = new THREE.MeshPhysicalMaterial({
      map: backTex,
      normalMap: cardNormal,
      normalScale: new THREE.Vector2(0.06, 0.06),
      roughness: 0.38,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0a1224"),
      roughness: 0.35,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: "#d9dce2",
      roughness: 0.16,
      metalness: 1,
    });
    const strapMat = new THREE.MeshPhysicalMaterial({
      map: strapTex,
      normalMap: strapNormal,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.68,
      sheen: 1,
      sheenRoughness: 0.42,
      sheenColor: new THREE.Color(0.32, 0.32, 0.34),
      side: THREE.DoubleSide,
    });

    const layout = createCardLayout(0.25);
    const cardGeo = createCardGeometry(layout);
    const cardGroup = new THREE.Group();
    const bodyMesh = new THREE.Mesh(cardGeo.body, bodyMat);
    const frontMesh = new THREE.Mesh(cardGeo.face, faceMatFront);
    frontMesh.position.z = 0.0166;
    const backMesh = new THREE.Mesh(cardGeo.face.clone(), faceMatBack);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -0.0166;

    const topRing = new THREE.Mesh(
      new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 18, 72),
      metalMat
    );
    topRing.rotation.y = Math.PI / 2 - 0.7;
    topRing.position.set(0, layout.ringY, 0);
    cardGroup.add(bodyMesh, frontMesh, backMesh, topRing);
    rootGroup.add(cardGroup);

    const strapScale = STRAP_WIDTH * 0.62;
    const strapGeo = createStrapGeometry(STRAP_SEGS);
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    strapMesh.frustumCulled = false;
    rootGroup.add(strapMesh);

    const clipGroup = new THREE.Group();
    const clipMesh = new THREE.Mesh(createClipGeometry(strapScale), metalMat);
    clipMesh.position.y = 0.107;
    const smallRing = new THREE.Mesh(
      new THREE.TorusGeometry(SMALL_RING_R, 0.0105, 14, 40),
      metalMat
    );
    clipGroup.add(clipMesh, smallRing);
    rootGroup.add(clipGroup);

    // Load Tegar's profile photo into front canvas
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      drawFrontIdCard(frontCanvas, img);
      frontTex.needsUpdate = true;
    };
    img.src = propsRef.current.photoUrl;

    // Physics State
    const phys = {
      nodes: Array.from({ length: NODE_COUNT + 1 }, () => new THREE.Vector3()),
      previous: Array.from({ length: NODE_COUNT + 1 }, () => new THREE.Vector3()),
      velocities: Array.from({ length: NODE_COUNT + 1 }, () => new THREE.Vector3()),
      lengths: new Float64Array(NODE_COUNT),
      impulses: new Float64Array(NODE_COUNT),
      rest: 1,
      anchor: new THREE.Vector3(),
      body: {
        position: new THREE.Vector3(),
        previous: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        quaternion: new THREE.Quaternion(),
        previousQuaternion: new THREE.Quaternion(),
        angular: new THREE.Vector3(),
        mass: 1,
        inverseInertia: new THREE.Vector3(
          12 / (layout.height * layout.height + 0.001024),
          12 / (layout.width * layout.width + 0.001024),
          12 / (layout.width * layout.width + layout.height * layout.height)
        ),
        hang: new THREE.Vector3(0, layout.hangY, 0),
      },
      grab: null as null | {
        local: THREE.Vector3;
        rotation: THREE.Quaternion;
        reach: number;
        from: THREE.Vector3;
        target: THREE.Vector3;
      },
      turn: 0,
      twist: 0,
      twistRaw: 0,
      calm: 0,
    };

    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    const tmpC = new THREE.Vector3();
    const tmpD = new THREE.Vector3();
    const tmpE = new THREE.Vector3();
    const tmpF = new THREE.Vector3();
    const tmpG = new THREE.Vector3();
    const tmpPin = new THREE.Vector3();
    const tmpQ = new THREE.Quaternion();
    const tmpR = new THREE.Quaternion();

    const applyInertia = (
      b: typeof phys.body,
      vec: THREE.Vector3,
      out: THREE.Vector3
    ) => {
      tmpR.copy(b.quaternion).invert();
      out.copy(vec).applyQuaternion(tmpR);
      out.set(
        out.x * b.inverseInertia.x,
        out.y * b.inverseInertia.y,
        out.z * b.inverseInertia.z
      );
      return out.applyQuaternion(b.quaternion);
    };

    const integrateQuat = (q: THREE.Quaternion, omega: THREE.Vector3) => {
      const { x, y, z, w } = q;
      q.x += 0.5 * (omega.x * w + omega.y * z - omega.z * y);
      q.y += 0.5 * (omega.y * w + omega.z * x - omega.x * z);
      q.z += 0.5 * (omega.z * w + omega.x * y - omega.y * x);
      q.w += 0.5 * (-omega.x * x - omega.y * y - omega.z * z);
      q.normalize();
    };

    const effectiveMass = (b: typeof phys.body, rVec: THREE.Vector3, dir: THREE.Vector3) => {
      const rxn = tmpC.crossVectors(rVec, dir);
      return 1 / b.mass + rxn.dot(applyInertia(b, rxn, tmpD));
    };

    const applyImpulse = (b: typeof phys.body, rVec: THREE.Vector3, imp: THREE.Vector3) => {
      b.position.addScaledVector(imp, 1 / b.mass);
      integrateQuat(b.quaternion, applyInertia(b, tmpE.crossVectors(rVec, imp), tmpF));
    };

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const view = { width: 1, height: 1 };
    let slideX = 0;
    let slideStart: number | null = null;
    let introDone = false;

    const resetPhysics = (dropIn: boolean) => {
      phys.nodes[0].copy(phys.anchor);
      for (let i = 1; i <= NODE_COUNT; i++) {
        phys.nodes[i].copy(phys.nodes[i - 1]);
        if (dropIn) phys.nodes[i].x += phys.rest;
        else phys.nodes[i].y -= phys.rest;
      }
      phys.body.quaternion.identity();
      if (dropIn) phys.body.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
      phys.body.hang.set(0, layout.hangY, 0);
      const offset = tmpA.copy(phys.body.hang).applyQuaternion(phys.body.quaternion);
      phys.body.position.copy(phys.nodes[NODE_COUNT]).sub(offset);
      phys.body.previous.copy(phys.body.position);
      phys.body.previousQuaternion.copy(phys.body.quaternion);
      phys.body.velocity.set(0, 0, 0);
      phys.body.angular.set(0, 0, 0);
      if (dropIn) {
        phys.body.velocity.set(-4.5, -1.5, 0);
        phys.body.angular.z = -5.5;
      }
      for (let i = 0; i <= NODE_COUNT; i++) {
        phys.previous[i].copy(phys.nodes[i]);
        phys.velocities[i].set(0, 0, 0);
      }
      phys.lengths.fill(phys.rest);
      phys.turn = 0;
      phys.twist = 0;
      phys.twistRaw = 0;
      phys.calm = 0;
    };

    const updateFraming = () => {
      const aspect = view.width / Math.max(1, view.height);
      let worldH = layout.height / clamp(0.62, 0.15, 0.9);
      const minW = layout.width / 0.72;
      if (worldH * aspect < minW) worldH = minW / aspect;
      const worldW = worldH * aspect;

      camera.aspect = aspect;
      camera.position.set(0, 0, worldH / 2 / Math.tan((FOV_DEG * Math.PI) / 360));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();

      const anchorFrac = ANCHOR_X[propsRef.current.anchor] ?? 0.73;
      const ax = (anchorFrac - 0.5) * worldW;
      if (!introDone && propsRef.current.intro && !reducedMotion) {
        slideX = worldW * 1.15;
        rootGroup.position.x = slideX;
      }
      const topY = worldH / 2 + 0.05;
      const hangTargetY =
        worldH / 2 - worldH * lerp(0.12, 0.42, 0.59) + (layout.hangY - layout.height / 2);
      phys.anchor.set(ax, topY, 0);
      phys.rest = (topY - hangTargetY) / NODE_COUNT;
      if (!introDone) {
        resetPhysics(propsRef.current.intro && !reducedMotion);
        introDone = true;
      }
    };

    const curvePts: THREE.Vector3[] = [];
    const curve = new THREE.CatmullRomCurve3(curvePts, false, "centripetal");
    const sampledPts = Array.from({ length: STRAP_SEGS }, () => new THREE.Vector3());
    const binormals = Array.from({ length: STRAP_SEGS }, () => new THREE.Vector3());
    const sectionCosSin = STRAP_ANGLES.map((a) => [Math.cos(a), Math.sin(a)] as const);
    const clipBasis = new THREE.Matrix4();
    const sTangent = new THREE.Vector3();
    const sToCam = new THREE.Vector3();
    const sAcross = new THREE.Vector3();
    const sFacing = new THREE.Vector3();
    const sEnd = new THREE.Vector3();
    const sUp = new THREE.Vector3();
    const endA = new THREE.Vector3();
    const endB = new THREE.Vector3();

    const updateStrapMesh = () => {
      const hangNode = phys.nodes[NODE_COUNT];
      let lastIdx = 3;
      while (lastIdx > 0 && phys.nodes[lastIdx].distanceTo(hangNode) < 0.236 * 1.1) lastIdx--;
      sUp.subVectors(phys.nodes[lastIdx], hangNode);
      if (sUp.lengthSq() < 1e-8) sUp.set(0, 1, 0).applyQuaternion(phys.body.quaternion);
      sUp.normalize();
      endA.copy(hangNode).addScaledVector(sUp, 0.236);
      endB.copy(hangNode).addScaledVector(sUp, 0.0885);

      curvePts.length = 0;
      for (let i = 0; i <= lastIdx; i++) curvePts.push(phys.nodes[i]);
      curvePts.push(endA, endB);
      curve.updateArcLengths();
      for (let i = 0; i < STRAP_SEGS; i++) curve.getPointAt(i / (STRAP_SEGS - 1), sampledPts[i]);

      const totalLen = curve.getLength();
      const fracSpan = 1 - endA.distanceTo(endB) / Math.max(totalLen, 0.001);
      const posAttr = strapGeo.getAttribute("position") as THREE.BufferAttribute;
      const normAttr = strapGeo.getAttribute("normal") as THREE.BufferAttribute;
      const uvAttr = strapGeo.getAttribute("uv") as THREE.BufferAttribute;
      const restLen = phys.rest * NODE_COUNT;
      const vRepeat = restLen / (strapScale * strapAspect);
      const widthScale = strapScale / Math.max(1, totalLen / Math.max(restLen, 0.001)) ** 0.35;

      for (let i = 0; i < STRAP_SEGS; i++) {
        sTangent.subVectors(sampledPts[Math.min(71, i + 1)], sampledPts[Math.max(0, i - 1)]);
        if (sTangent.lengthSq() < 1e-12) sTangent.set(0, -1, 0);
        sTangent.normalize();
        sToCam.subVectors(camera.position, sampledPts[i]).normalize();
        const bin = binormals[i].crossVectors(sToCam, sTangent);
        if (bin.lengthSq() < 1e-10) bin.copy(i > 0 ? binormals[i - 1] : tmpA.set(1, 0, 0));
        bin.normalize();
        if (i > 0 && bin.dot(binormals[i - 1]) < 0) bin.negate();

        const twistAngle = -phys.twist * Math.min(1, i / 71 / fracSpan) ** 1.3;
        sFacing.crossVectors(sTangent, bin);
        sAcross
          .copy(bin)
          .multiplyScalar(Math.cos(twistAngle))
          .addScaledVector(sFacing, Math.sin(twistAngle));
        sFacing.crossVectors(sTangent, sAcross);

        const pt = sampledPts[i];
        const vCoord = (1 - i / 71) * vRepeat;
        for (let c = 0; c < STRAP_U.length; c++) {
          const vIdx = i * STRAP_U.length + c;
          const off = (STRAP_U[c] - 0.5) * widthScale;
          const [cs, sn] = sectionCosSin[c];
          posAttr.setXYZ(vIdx, pt.x + sAcross.x * off, pt.y + sAcross.y * off, pt.z + sAcross.z * off);
          normAttr.setXYZ(
            vIdx,
            sFacing.x * cs + sAcross.x * sn,
            sFacing.y * cs + sAcross.y * sn,
            sFacing.z * cs + sAcross.z * sn
          );
          uvAttr.setXY(vIdx, STRAP_U[c], vCoord);
        }
      }

      sEnd.copy(sAcross);
      posAttr.needsUpdate = true;
      normAttr.needsUpdate = true;
      uvAttr.needsUpdate = true;

      sAcross.copy(sEnd).addScaledVector(sUp, -sEnd.dot(sUp)).normalize();
      sFacing.crossVectors(sAcross, sUp).normalize();
      clipBasis.makeBasis(sAcross, sUp, sFacing);
      clipGroup.quaternion.setFromRotationMatrix(clipBasis);
      clipGroup.position.copy(hangNode);
    };

    const stepPhysics = (dt: number, elapsed: number) => {
      const steps = Math.max(1, Math.ceil(dt / SUBSTEP_DT - 1e-6));
      const h = dt / steps;
      const g = 48;
      const hold = 48 * lerp(2.2, 5.5, 0.7);
      const stiff = 48 * 10 * NODE_COUNT;
      const spring = 48 * lerp(0.1, 0.4, 0.7) * NODE_COUNT;
      const bandDamp = 48 * lerp(0.3, 0.08, 0.7) * NODE_COUNT;
      const linDrag = Math.exp(-(0.25 * 16 ** 0.35) * h);
      const angDrag = Math.exp(-(0.5 * 12 ** 0.35) * h);
      const nodeDrag = Math.exp(-2 * h);
      const breeze = reducedMotion ? 0 : 0.1;
      const bx = breeze * (Math.sin(elapsed * 0.53) * 0.7 + Math.sin(elapsed * 1.31 + 1.7) * 0.3) * 3;
      const bz = breeze * Math.sin(elapsed * 0.37 + 0.6) * 2;
      const grab = phys.grab;

      for (let s = 0; s < steps; s++) {
        for (let i = 1; i < NODE_COUNT; i++) {
          const vel = phys.velocities[i];
          vel.y -= g * h;
          vel.x += bx * h;
          vel.z += bz * h;
          phys.previous[i].copy(phys.nodes[i]);
          phys.nodes[i].addScaledVector(vel, h);
        }

        const body = phys.body;
        body.previous.copy(body.position);
        body.previousQuaternion.copy(body.quaternion);

        if (grab) {
          const dq = tmpQ.copy(grab.rotation).multiply(tmpR.copy(body.quaternion).invert());
          if (dq.w < 0) dq.set(-dq.x, -dq.y, -dq.z, -dq.w);
          const torque = tmpA.set(dq.x, dq.y, dq.z).multiplyScalar(80);
          torque.addScaledVector(body.angular, -6);
          body.angular.addScaledVector(applyInertia(body, torque, tmpB), h);
        }

        const upAxis = tmpA.set(0, 1, 0).applyQuaternion(body.quaternion);
        const ref = tmpB.set(-upAxis.x * upAxis.z, -upAxis.y * upAxis.z, 1 - upAxis.z * upAxis.z);
        if (ref.lengthSq() > 0.001) {
          const fwd = tmpD.set(0, 0, 1).applyQuaternion(body.quaternion);
          const raw = Math.atan2(tmpE.crossVectors(ref, fwd).dot(upAxis), ref.dot(fwd));
          let delta = raw - phys.twistRaw;
          if (delta > Math.PI) delta -= Math.PI * 2;
          else if (delta < -Math.PI) delta += Math.PI * 2;
          phys.twist += delta;
          phys.twistRaw = raw;
        }

        if (!grab) {
          const spinComp = body.angular.dot(upAxis);
          body.angular.addScaledVector(upAxis, (30 * (phys.turn - phys.twist) - 3 * spinComp) * h);
        }

        body.velocity.y -= g * h;
        body.velocity.x += bx * 0.35 * h;
        body.velocity.z += bz * 0.35 * h;
        body.position.addScaledVector(body.velocity, h);
        integrateQuat(body.quaternion, tmpF.copy(body.angular).multiplyScalar(h));

        phys.impulses.fill(0);
        if (grab) tmpPin.lerpVectors(grab.from, grab.target, (s + 1) / steps);

        for (let iter = 0; iter < SOLVER_ITERS; iter++) {
          for (let i = 0; i < NODE_COUNT; i++) {
            const p0 = phys.nodes[i];
            const inv0 = i === 0 ? 0 : INV_NODE_MASS;
            const isCardEnd = i === NODE_COUNT - 1;
            const rVec = tmpG;
            let p1 = phys.nodes[i + 1];
            if (isCardEnd) {
              rVec.copy(body.hang).applyQuaternion(body.quaternion);
              p1 = tmpB.copy(body.position).add(rVec);
            }
            const diff = tmpA.subVectors(p1, p0);
            const dist = diff.length();
            const stretch = dist - phys.rest;
            if (stretch <= 0 || dist < 1e-9) continue;
            const dir = diff.divideScalar(dist);
            const inv1 = isCardEnd ? effectiveMass(body, rVec, dir) : INV_NODE_MASS;
            const velAlong = (dist - phys.lengths[i]) / h;
            const imp =
              (hold * Math.tanh((stiff * stretch) / hold) +
                spring * stretch +
                bandDamp * Math.max(0, velAlong)) *
                h *
                h -
              phys.impulses[i];
            if (imp <= 0) continue;
            const deltaImp = Math.min(stretch / (inv0 + inv1), imp);
            phys.impulses[i] += deltaImp;
            if (inv0) p0.addScaledVector(dir, deltaImp * inv0);
            if (isCardEnd) applyImpulse(body, rVec, dir.multiplyScalar(-deltaImp));
            else p1.addScaledVector(dir, -deltaImp * inv1);
          }

          if (grab) {
            const rVec = tmpG.copy(grab.local).applyQuaternion(body.quaternion);
            const diff = tmpA.copy(tmpPin).sub(body.position).sub(rVec);
            const dist = diff.length();
            if (dist >= 1e-9) {
              const dir = diff.divideScalar(dist);
              const imp = dist / effectiveMass(body, rVec, dir);
              applyImpulse(body, rVec, dir.multiplyScalar(imp));
            }
          }
        }

        for (let i = 1; i < NODE_COUNT; i++) {
          const vel = phys.velocities[i]
            .subVectors(phys.nodes[i], phys.previous[i])
            .divideScalar(h)
            .multiplyScalar(nodeDrag);
          vel.multiplyScalar(1 / (1 + 0.2 * vel.length() * h));
        }

        body.velocity.subVectors(body.position, body.previous).divideScalar(h);
        const dq = tmpQ.copy(body.previousQuaternion).invert().premultiply(body.quaternion);
        body.angular.set(dq.x, dq.y, dq.z).multiplyScalar((2 / h) * (dq.w < 0 ? -1 : 1));

        const cardNormalVec = tmpA.set(0, 0, 1).applyQuaternion(body.quaternion);
        const normalSpeed = body.velocity.dot(cardNormalVec);
        const tangVel = tmpB.copy(body.velocity).addScaledVector(cardNormalVec, -normalSpeed);
        tangVel.multiplyScalar(1 / (1 + 0.15 * tangVel.length() * h));
        body.velocity
          .copy(tangVel)
          .addScaledVector(cardNormalVec, normalSpeed / (1 + 0.5 * Math.abs(normalSpeed) * h))
          .multiplyScalar(linDrag);
        body.angular.multiplyScalar(angDrag / (1 + 0.03 * body.angular.length() * h));
        if (body.velocity.lengthSq() > 3600) body.velocity.setLength(60);
        if (body.angular.lengthSq() > 1600) body.angular.setLength(40);

        phys.nodes[NODE_COUNT].copy(body.hang).applyQuaternion(body.quaternion).add(body.position);
        for (let i = 0; i < NODE_COUNT; i++) {
          phys.lengths[i] = phys.nodes[i].distanceTo(phys.nodes[i + 1]);
        }
      }

      if (grab) grab.from.copy(grab.target);
    };

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let clickTrack: { x: number; y: number; time: number; point: THREE.Vector3 } | null = null;
    let hovering = false;

    const flipCard = (hitPoint: THREE.Vector3, impulse = 9) => {
      const up = tmpA.set(0, 1, 0).applyQuaternion(phys.body.quaternion);
      let dir = phys.turn > 0 ? -1 : 1;
      if (phys.turn === 0) {
        const toCam = tmpC.subVectors(hitPoint, camera.position).normalize();
        dir = tmpB.subVectors(hitPoint, phys.body.position).cross(toCam).dot(up) < 0 ? -1 : 1;
      }
      phys.turn = phys.turn === 0 ? Math.PI * dir : 0;
      phys.body.angular.addScaledVector(up, impulse * dir);
    };

    const updatePointer = (e: PointerEvent | Touch) => {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);
    };

    const intersectCard = () => {
      cardGroup.updateMatrixWorld();
      return raycaster.intersectObjects([bodyMesh, frontMesh, backMesh], false)[0] || null;
    };

    const setCursor = (c: string) => {
      if (canvas.style.cursor !== c) canvas.style.cursor = c;
    };

    let rafId = 0;
    let alive = true;
    let inView = true;
    let lastTs = performance.now();
    let elapsed = 0;
    let nextAutoFlip = 6 + Math.random() * 6;
    let autoFlipped = false;

    const renderFrame = () => {
      cardGroup.position.copy(phys.body.position);
      cardGroup.quaternion.copy(phys.body.quaternion);
      updateStrapMesh();
      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!alive) return;
      const dt = clamp((now - lastTs) / 1000, 1 / 240, 1 / 30);
      lastTs = now;
      elapsed += dt;

      if (slideX > 0) {
        if (slideStart === null) slideStart = now;
        const p = clamp((now - slideStart) / 100, 0, 1);
        const eased = 1 - (1 - p) ** 3;
        rootGroup.position.x = slideX * (1 - eased);
        if (p === 1) slideX = 0;
      }

      if (!reducedMotion && !phys.grab) {
        if (autoFlipped && phys.twist * Math.sign(phys.turn) >= Math.PI * 0.85) {
          autoFlipped = false;
          flipCard(phys.body.position, 3.5);
          nextAutoFlip = elapsed + 8 + Math.random() * 12;
        } else if (!autoFlipped && phys.turn === 0 && elapsed >= nextAutoFlip) {
          flipCard(phys.body.position, 3.5);
          autoFlipped = phys.turn !== 0;
        }
      }

      stepPhysics(dt, elapsed);
      if (!Number.isFinite(phys.body.position.x + phys.body.quaternion.w)) {
        phys.grab = null;
        resetPhysics(false);
      }
      renderFrame();

      if (inView && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId && inView && alive && !document.hidden) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      updatePointer(e);
      const hit = intersectCard();
      if (!hit) return;
      phys.grab = {
        local: hit.point
          .clone()
          .sub(phys.body.position)
          .applyQuaternion(phys.body.quaternion.clone().invert()),
        rotation: phys.body.quaternion.clone(),
        reach: hit.distance,
        from: hit.point.clone(),
        target: hit.point.clone(),
      };
      clickTrack = { x: e.clientX, y: e.clientY, time: performance.now(), point: hit.point.clone() };
      canvas.setPointerCapture?.(e.pointerId);
      setCursor("grabbing");
      e.preventDefault();
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      if (phys.grab) {
        if (clickTrack && Math.hypot(e.clientX - clickTrack.x, e.clientY - clickTrack.y) > 6) {
          clickTrack = null;
        }
        raycaster.ray.at(phys.grab.reach, phys.grab.target);
        startLoop();
      } else if (e.pointerType !== "touch") {
        hovering = !!intersectCard();
        setCursor(hovering ? "grab" : "");
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!phys.grab) return;
      phys.grab = null;
      if (clickTrack && e.type === "pointerup" && performance.now() - clickTrack.time < 450) {
        flipCard(clickTrack.point);
      }
      clickTrack = null;
      canvas.releasePointerCapture?.(e.pointerId);
      setCursor(hovering && e.pointerType !== "touch" ? "grab" : "");
      startLoop();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        updatePointer(e.touches[0]);
        if (intersectCard()) e.preventDefault();
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("lostpointercapture", onPointerUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });

    const handleResize = () => {
      view.width = Math.max(1, container.clientWidth);
      view.height = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(view.width, view.height, false);
      updateFraming();
      renderFrame();
      startLoop();
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) startLoop();
    });
    io.observe(container);
    const onVis = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", onVis);

    handleResize();

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("lostpointercapture", onPointerUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      [bodyMesh, frontMesh, backMesh, topRing, clipMesh, smallRing, strapMesh].forEach((m) =>
        m.geometry?.dispose()
      );
      [faceMatFront, faceMatBack, bodyMat, metalMat, strapMat].forEach((m) => m.dispose());
      [frontTex, backTex, strapTex, cardNormal, strapNormal].forEach((t) => t.dispose());
      envRt.dispose();
      renderer.dispose();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, [anchor]);

  return <div ref={containerRef} className={`lanyard ${className}`.trim()} />;
};
