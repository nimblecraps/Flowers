// Default Gift Configuration
const GIFT_CONFIG = {
  recipientName: "To Shaz",
  message:
    "just to remind u how rare, wonderful, and appreciated u are—today and always. u're doing great, and am proud of u always : )",
  senderName: "— Shane",
  defaultTheme: "crimsonStargazer"
};

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

// Bouquet Palettes (Velvet Roses + Ivory-Blush Oriental Lilies)
const THEMES = {
  crimsonStargazer: {
    bgTop: "#090206",
    bgBottom: "#190611",
    roseCore: [48, 4, 16],
    roseShadow: [92, 10, 34],
    roseMid: [190, 18, 60],
    roseTip: [251, 113, 133],
    lilyGreen: [142, 186, 74],
    lilyCore: [252, 249, 252],
    lilyEdge: [204, 124, 172],
    lilyBack: [168, 92, 142],
    lilySpot: [88, 22, 54],
    anther: [68, 14, 22],
    pollen: [180, 95, 28],
    stem: [18, 62, 38],
    leafDark: [14, 48, 30],
    leafTip: [58, 112, 68],
    wrapBack: [52, 16, 36],
    wrapFront: [92, 28, 60],
    wrapEdge: [251, 207, 232],
    ribbon: [180, 18, 58],
    ribbonHighlight: [253, 164, 175],
    spark: [244, 144, 192]
  },
  blushPink: {
    bgTop: "#0c0409",
    bgBottom: "#1f0b16",
    roseCore: [131, 24, 67],
    roseShadow: [190, 24, 93],
    roseMid: [244, 114, 182],
    roseTip: [255, 228, 238],
    lilyGreen: [148, 192, 82],
    lilyCore: [255, 252, 254],
    lilyEdge: [224, 152, 196],
    lilyBack: [188, 114, 162],
    lilySpot: [112, 28, 68],
    anther: [76, 18, 28],
    pollen: [194, 108, 34],
    stem: [22, 72, 46],
    leafDark: [16, 56, 36],
    leafTip: [72, 126, 84],
    wrapBack: [64, 24, 46],
    wrapFront: [112, 44, 78],
    wrapEdge: [252, 231, 243],
    ribbon: [219, 39, 119],
    ribbonHighlight: [252, 231, 243],
    spark: [249, 168, 212]
  },
  rubyOrchid: {
    bgTop: "#08020b",
    bgBottom: "#180620",
    roseCore: [64, 5, 28],
    roseShadow: [112, 12, 52],
    roseMid: [219, 39, 119],
    roseTip: [249, 168, 212],
    lilyGreen: [138, 182, 72],
    lilyCore: [250, 245, 255],
    lilyEdge: [196, 118, 216],
    lilyBack: [154, 82, 178],
    lilySpot: [82, 20, 96],
    anther: [62, 12, 24],
    pollen: [180, 95, 28],
    stem: [18, 62, 42],
    leafDark: [14, 48, 32],
    leafTip: [58, 110, 72],
    wrapBack: [48, 14, 56],
    wrapFront: [86, 24, 98],
    wrapEdge: [245, 208, 254],
    ribbon: [192, 38, 134],
    ribbonHighlight: [251, 207, 232],
    spark: [240, 171, 252]
  },
  champagneRose: {
    bgTop: "#0d0604",
    bgBottom: "#200f09",
    roseCore: [154, 52, 18],
    roseShadow: [217, 119, 6],
    roseMid: [253, 186, 116],
    roseTip: [255, 247, 237],
    lilyGreen: [144, 188, 76],
    lilyCore: [255, 252, 248],
    lilyEdge: [222, 148, 182],
    lilyBack: [184, 110, 146],
    lilySpot: [98, 28, 58],
    anther: [74, 18, 22],
    pollen: [194, 108, 34],
    stem: [22, 70, 44],
    leafDark: [16, 54, 34],
    leafTip: [70, 120, 76],
    wrapBack: [64, 32, 22],
    wrapFront: [108, 56, 40],
    wrapEdge: [254, 215, 170],
    ribbon: [217, 119, 6],
    ribbonHighlight: [254, 215, 170],
    spark: [253, 186, 116]
  },
  midnightVelvet: {
    bgTop: "#050104",
    bgBottom: "#11030a",
    roseCore: [28, 2, 10],
    roseShadow: [68, 6, 24],
    roseMid: [136, 19, 55],
    roseTip: [225, 29, 72],
    lilyGreen: [132, 176, 68],
    lilyCore: [248, 242, 246],
    lilyEdge: [192, 108, 156],
    lilyBack: [148, 74, 118],
    lilySpot: [76, 14, 42],
    anther: [58, 10, 18],
    pollen: [168, 86, 24],
    stem: [16, 54, 36],
    leafDark: [12, 42, 28],
    leafTip: [50, 94, 62],
    wrapBack: [36, 8, 20],
    wrapFront: [68, 16, 40],
    wrapEdge: [244, 114, 182],
    ribbon: [159, 18, 57],
    ribbonHighlight: [251, 113, 133],
    spark: [251, 113, 133]
  }
};

// Organic Florist Arrangement
const BOUQUET_SPEC = [
  // 1. Ribbed blush-and-green lily buds reaching organically from the crown
  { type: "lilyBud", dx: -0.34, dy: -0.96, scale: 0.94, tilt: -0.32, delay: 0.14, seed: 0.4 },
  { type: "lilyBud", dx: 0.48, dy: -0.92, scale: 1.04, tilt: 0.44, delay: 0.16, seed: 0.9 },

  // 2. Large upper-left & hero upper-right Oriental Lilies
  { type: "lily", dx: -0.78, dy: -0.58, scale: 1.32, tilt: -0.46, perspX: 0.92, perspY: 0.88, delay: 0.12, seed: 1.1 },
  { type: "lily", dx: 0.78, dy: -0.52, scale: 1.42, tilt: 0.36, perspX: 0.95, perspY: 0.92, delay: 0.14, seed: 2.3 },

  // 3. Focal Triangle of Velvet Roses nestled in the heart
  { type: "rose", dx: -0.06, dy: -0.52, scale: 1.06, tilt: -0.08, delay: 0.0, seed: 7.2 },
  { type: "rose", dx: -0.54, dy: -0.10, scale: 0.94, tilt: -0.24, delay: 0.06, seed: 3.7 },
  { type: "rose", dx: 0.24, dy: -0.14, scale: 0.98, tilt: 0.18, delay: 0.08, seed: 4.9 },

  // 4. Lower cascading & side-profile Oriental Lilies
  { type: "lily", dx: -0.72, dy: 0.24, scale: 1.30, tilt: -0.62, perspX: 0.86, perspY: 0.94, delay: 0.18, seed: 5.5 },
  { type: "lily", dx: 0.82, dy: 0.12, scale: 1.28, tilt: 0.58, perspX: 0.84, perspY: 0.92, delay: 0.20, seed: 6.1 },
  { type: "lily", dx: 0.34, dy: 0.34, scale: 1.36, tilt: 0.32, perspX: 0.94, perspY: 0.86, delay: 0.22, seed: 6.8 },

  // 5. Lower-left foreground accent Velvet Rose
  { type: "rose", dx: -0.18, dy: 0.26, scale: 0.90, tilt: -0.14, delay: 0.10, seed: 8.4 }
];

const state = {
  width: 0,
  height: 0,
  themeKey: GIFT_CONFIG.defaultTheme,
  isBloomed: false,
  bloomStart: 0,
  bloomDuration: 3200,
  uiHidden: false,
  mouse: { x: -9999, y: -9999, active: false }
};

const rgba = (rgb, a) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;

function lerpColor(c1, c2, t) {
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * t),
    Math.round(c1[1] + (c2[1] - c1[1]) * t),
    Math.round(c1[2] + (c2[2] - c1[2]) * t)
  ];
}

function loadGiftFromURL() {
  const params = new URLSearchParams(window.location.search);
  const to = params.get("to") || GIFT_CONFIG.recipientName;
  const msg = params.get("msg") || GIFT_CONFIG.message;
  const from = params.get("from") || GIFT_CONFIG.senderName;
  const theme = params.get("theme");

  document.getElementById("card-to").textContent = to;
  document.getElementById("card-msg").textContent = msg;
  document.getElementById("card-from").textContent = from;

  document.getElementById("input-to").value = to;
  document.getElementById("input-msg").value = msg;
  document.getElementById("input-from").value = from;

  if (theme && THEMES[theme]) {
    state.themeKey = theme;
  }
  document.getElementById("theme-select").value = state.themeKey;
  document.getElementById("input-theme").value = state.themeKey;
}
loadGiftFromURL();

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  canvas.width = state.width * dpr;
  canvas.height = state.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// ---------------------------------------------------------
// REALISTIC CUPPED VELVET ROSE RENDERER
// ---------------------------------------------------------
function drawRosePetal(radius, width, bloom, tierRatio, seed, theme) {
  const spreadFactor = 1.0 - tierRatio * 0.42;
  const R = radius * (0.28 + 0.72 * bloom) * spreadFactor;
  const W = width * (0.38 + 0.62 * bloom) * (1.0 - tierRatio * 0.34);

  const cBase = lerpColor(theme.roseShadow, theme.roseCore, tierRatio * 0.75);
  const cBody = lerpColor(theme.roseMid, theme.roseShadow, tierRatio * 0.45);
  const cLip = lerpColor(theme.roseMid, theme.roseTip, (1.0 - tierRatio * 0.55) * 0.85);

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.52)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  const grad = ctx.createRadialGradient(0, -R * 0.1, R * 0.05, 0, -R * 0.35, R * 1.05);
  grad.addColorStop(0.0, rgba(cBase, 0.98));
  grad.addColorStop(0.58, rgba(cBody, 0.97));
  grad.addColorStop(0.88, rgba(cLip, 0.98));
  grad.addColorStop(1.0, rgba(theme.roseTip, 0.95));

  const lipIndent = Math.sin(seed * 3.7) * R * 0.06;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-W * 0.85, -R * 0.12, -W * 1.18, -R * 0.68, -W * 0.52, -R * 0.96);
  ctx.quadraticCurveTo(0, -R * 1.05 + lipIndent, W * 0.52, -R * 0.96);
  ctx.bezierCurveTo(W * 1.18, -R * 0.68, W * 0.85, -R * 0.12, 0, 0);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Rolled upper satin lip highlight
  ctx.beginPath();
  ctx.moveTo(-W * 0.66, -R * 0.84);
  ctx.quadraticCurveTo(-W * 0.52, -R * 0.96, 0, -R * 1.02 + lipIndent);
  ctx.quadraticCurveTo(W * 0.52, -R * 0.96, W * 0.66, -R * 0.84);
  ctx.lineWidth = Math.max(1.1, R * 0.032);
  ctx.lineCap = "round";
  ctx.strokeStyle = rgba(theme.roseTip, (0.55 - tierRatio * 0.25) * bloom);
  ctx.stroke();

  // Subtle vertical petal crease
  ctx.beginPath();
  ctx.moveTo(0, -R * 0.12);
  ctx.quadraticCurveTo(W * 0.08 * Math.sin(seed), -R * 0.55, 0, -R * 0.88);
  ctx.lineWidth = 0.7;
  ctx.strokeStyle = rgba(theme.roseCore, 0.25 * bloom);
  ctx.stroke();
}

function drawRealisticRose(x, y, maxRadius, rawProgress, bloom, tilt, seed, theme) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  // Green calyx sepals peeking behind outer petals
  for (let s = 0; s < 5; s++) {
    const sAngle = (Math.PI * 2 * s) / 5 + seed * 0.5;
    const sLen = maxRadius * 1.06 * bloom;
    const sWid = maxRadius * 0.14 * bloom;

    ctx.save();
    ctx.rotate(sAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-sWid, -sLen * 0.55, 0, -sLen);
    ctx.quadraticCurveTo(sWid, -sLen * 0.55, 0, 0);
    ctx.fillStyle = rgba(theme.stem, 0.95);
    ctx.fill();
    ctx.restore();
  }

  // 8 Fibonacci-spiral petal tiers
  const totalTiers = 8;
  const goldenAngle = 2.39996323;

  for (let tier = 0; tier < totalTiers; tier++) {
    const tierRatio = tier / (totalTiers - 1);
    const tierDelay = tier * 0.05;
    const tierBloom = easeOutCubic(
      Math.min(1, Math.max(0.08, (rawProgress - tierDelay) / (1 - tierDelay)))
    );

    const petalCount = tier < 4 ? 6 : 5;
    const petalRadius = maxRadius * (1.02 - tierRatio * 0.52);
    const petalWidth = petalRadius * (0.76 - tierRatio * 0.16);
    const tierOffset = tier * goldenAngle + seed;

    for (let i = 0; i < petalCount; i++) {
      const angle = (Math.PI * 2 * i) / petalCount + tierOffset;

      ctx.save();
      ctx.rotate(angle);
      drawRosePetal(petalRadius, petalWidth, tierBloom, tierRatio, seed + i + tier * 2.1, theme);
      ctx.restore();
    }
  }

  // Tightly furled central rosebud swirl
  const budRadius = maxRadius * 0.24 * bloom;
  if (budRadius > 1) {
    const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, budRadius);
    coreGrad.addColorStop(0, rgba(theme.roseCore, 1));
    coreGrad.addColorStop(0.7, rgba(theme.roseShadow, 0.96));
    coreGrad.addColorStop(1, rgba(theme.roseMid, 0.9));

    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, budRadius, 0, Math.PI * 2);
    ctx.fill();

    for (let c = 0; c < 4; c++) {
      const startAng = c * (Math.PI * 0.5) + seed;
      ctx.beginPath();
      ctx.arc(0, 0, budRadius * (0.35 + c * 0.15), startAng, startAng + Math.PI * 1.15);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = rgba(theme.roseTip, 0.45 * bloom);
      ctx.stroke();
    }
  }

  ctx.restore();
}

// ---------------------------------------------------------
// IVORY-BLUSH ORIENTAL LILY RENDERER
// ---------------------------------------------------------
function traceOrientalTepal(L, W, curlSide, seed, bloom) {
  const steps = 18;
  const ruffleAmp = W * 0.055 * bloom;
  const tipHook = curlSide * W * 0.22 * bloom;

  ctx.beginPath();
  ctx.moveTo(0, 0);

  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const envelope = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const wave =
      Math.sin(t * Math.PI * 4.5 + seed * 2.7) * ruffleAmp * Math.sin(t * Math.PI);
    const bend = Math.pow(t, 2.4) * tipHook;
    ctx.lineTo(-(W * envelope + wave) + bend, -L * t);
  }

  for (let i = steps - 1; i >= 1; i--) {
    const t = i / steps;
    const envelope = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const wave =
      Math.sin(t * Math.PI * 4.5 + seed * 2.7 + 1.3) * ruffleAmp * Math.sin(t * Math.PI);
    const bend = Math.pow(t, 2.4) * tipHook;
    ctx.lineTo(W * envelope + wave + bend, -L * t);
  }

  ctx.closePath();
}

function drawOrientalTepal(length, width, bloom, isInner, curlSide, seed, theme) {
  const L = length * (0.28 + 0.72 * bloom);
  const W = width * (0.38 + 0.62 * bloom) * (isInner ? 1.18 : 0.96);
  const tipHook = curlSide * W * 0.22 * bloom;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.56)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 5;

  const baseGrad = ctx.createRadialGradient(0, -L * 0.16, L * 0.04, 0, -L * 0.42, L * 0.88);
  baseGrad.addColorStop(0.0, rgba(theme.lilyGreen, 0.98));
  baseGrad.addColorStop(0.22, rgba(theme.lilyCore, 0.99));
  baseGrad.addColorStop(0.64, rgba(theme.lilyCore, 0.97));
  baseGrad.addColorStop(0.88, rgba(theme.lilyEdge, 0.97));
  baseGrad.addColorStop(1.0, rgba(theme.lilyBack, 0.98));

  traceOrientalTepal(L, W, curlSide, seed, bloom);
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.restore();

  ctx.save();
  traceOrientalTepal(L, W, curlSide, seed, bloom);
  ctx.clip();

  const edgeBlush = ctx.createLinearGradient(-W * 1.1, -L * 0.5, W * 1.1, -L * 0.5);
  edgeBlush.addColorStop(0.0, rgba(theme.lilyEdge, 0.58));
  edgeBlush.addColorStop(0.26, rgba(theme.lilyCore, 0.0));
  edgeBlush.addColorStop(0.74, rgba(theme.lilyCore, 0.0));
  edgeBlush.addColorStop(1.0, rgba(theme.lilyEdge, 0.58));
  ctx.fillStyle = edgeBlush;
  ctx.fillRect(-W * 1.5, -L * 1.1, W * 3.0, L * 1.2);

  for (let v = -2; v <= 2; v++) {
    if (v === 0) continue;
    ctx.beginPath();
    ctx.moveTo(v * W * 0.05, -L * 0.1);
    ctx.quadraticCurveTo(
      v * W * 0.36 + tipHook * 0.3,
      -L * 0.5,
      v * W * 0.16 + tipHook * 0.85,
      -L * 0.9
    );
    ctx.lineWidth = 0.75;
    ctx.strokeStyle = rgba(theme.lilyEdge, 0.24 * bloom);
    ctx.stroke();
  }

  // Lime-Green Central Nectar Groove
  const ribGrad = ctx.createLinearGradient(0, 0, tipHook * 0.85, -L * 0.85);
  ribGrad.addColorStop(0.0, rgba(theme.lilyGreen, 0.98));
  ribGrad.addColorStop(0.52, rgba(theme.lilyGreen, 0.72));
  ribGrad.addColorStop(0.85, rgba(theme.lilyCore, 0.35));
  ribGrad.addColorStop(1.0, rgba(theme.lilyEdge, 0.0));

  ctx.beginPath();
  ctx.moveTo(0, -L * 0.02);
  ctx.quadraticCurveTo(tipHook * 0.25, -L * 0.48, tipHook * 0.85, -L * 0.85);
  ctx.lineWidth = Math.max(2.1, W * 0.085);
  ctx.lineCap = "round";
  ctx.strokeStyle = ribGrad;
  ctx.stroke();

  // Subtle dark-plum papillae near the throat
  if (bloom > 0.3) {
    for (let s = 0; s < 10; s++) {
      const h1 = Math.abs(Math.sin(seed * 17.3 + s * 37.1));
      const h2 = Math.sin(seed * 9.1 + s * 23.7);
      const dist = L * (0.14 + h1 * 0.24);
      const spread = W * 0.28 * h2 * (1 - h1 * 0.35);
      const r = (0.85 + (s % 2) * 0.45) * bloom;

      ctx.fillStyle = rgba(theme.lilySpot, 0.72 * bloom);
      ctx.beginPath();
      ctx.ellipse(spread, -dist, r * 0.8, r * 1.15, h2 * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();

  // Recurved Tip Curl Fold
  if (bloom > 0.35) {
    ctx.save();
    ctx.translate(tipHook, -L * 0.96);
    ctx.rotate(curlSide * 0.48);

    const curlGrad = ctx.createLinearGradient(0, 0, curlSide * W * 0.26, L * 0.14);
    curlGrad.addColorStop(0, rgba(theme.lilyEdge, 0.96));
    curlGrad.addColorStop(1, rgba(theme.lilyBack, 0.96));

    ctx.beginPath();
    ctx.moveTo(-W * 0.16, 0);
    ctx.quadraticCurveTo(0, -L * 0.05, W * 0.16, 0);
    ctx.quadraticCurveTo(curlSide * W * 0.26, L * 0.11, curlSide * W * 0.06, L * 0.15);
    ctx.quadraticCurveTo(-curlSide * W * 0.08, L * 0.09, -W * 0.16, 0);
    ctx.closePath();

    ctx.fillStyle = curlGrad;
    ctx.fill();
    ctx.restore();
  }

  traceOrientalTepal(L, W, curlSide, seed, bloom);
  ctx.lineWidth = 0.95;
  ctx.strokeStyle = rgba(theme.lilyCore, 0.58 * bloom);
  ctx.stroke();
}

function drawOrientalLily(x, y, radius, bloom, tilt, perspX, perspY, seed, theme) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(perspX || 0.94, perspY || 0.9);

  for (let pass = 0; pass < 2; pass++) {
    const isInner = pass === 1;
    const baseOffset = isInner ? Math.PI / 3 : 0;
    for (let i = 0; i < 3; i++) {
      const angle = baseOffset + (Math.PI * 2 * i) / 3 + seed * 0.35;
      const curlSide = ((i + pass) % 2 === 0 ? 1 : -1) * (0.75 + 0.35 * Math.sin(seed + i));

      ctx.save();
      ctx.rotate(angle);
      drawOrientalTepal(
        radius * (isInner ? 1.0 : 0.97),
        radius * 0.4,
        bloom,
        isInner,
        curlSide,
        seed + i * 1.7 + pass * 3.3,
        theme
      );
      ctx.restore();
    }
  }

  // Deep Lime-Green Nectar Cup
  const throatGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.24 * bloom);
  throatGrad.addColorStop(0, rgba(theme.leafDark, 0.95));
  throatGrad.addColorStop(0.55, rgba(theme.lilyGreen, 0.88));
  throatGrad.addColorStop(1, rgba(theme.lilyGreen, 0));
  ctx.fillStyle = throatGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.24 * bloom, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(1 / (perspX || 0.94), 1 / (perspY || 0.9));

  // 6 Graceful Pale-Green Filaments with Deep Mahogany Anthers
  const stamenCount = 6;
  for (let i = 0; i < stamenCount; i++) {
    const angle = (Math.PI * 2 * i) / stamenCount + seed * 0.35 + 0.26;
    const len = radius * 0.58 * bloom;
    const tipX = Math.cos(angle) * len;
    const tipY = Math.sin(angle) * len - radius * 0.08 * bloom;

    const filGrad = ctx.createLinearGradient(0, 0, tipX, tipY);
    filGrad.addColorStop(0.0, rgba(theme.lilyGreen, 0.98));
    filGrad.addColorStop(0.65, rgba(theme.lilyCore, 0.95));
    filGrad.addColorStop(1.0, rgba(theme.lilyEdge, 0.92));

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      tipX * 0.36,
      tipY * 0.26 + 6 * bloom,
      tipX * 0.72,
      tipY * 0.85 - 10 * bloom,
      tipX,
      tipY
    );
    ctx.lineWidth = Math.max(1.4, radius * 0.017);
    ctx.lineCap = "round";
    ctx.strokeStyle = filGrad;
    ctx.stroke();

    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(angle + 0.78);

    const aLen = Math.max(5.8, radius * 0.08) * bloom;
    const aWid = Math.max(2.3, radius * 0.032) * bloom;

    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 4;

    ctx.fillStyle = rgba(theme.anther, 0.98);
    ctx.beginPath();
    ctx.ellipse(0, 0, aLen, aWid, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(theme.pollen, 0.85);
    ctx.beginPath();
    ctx.ellipse(0, 0, aLen * 0.84, aWid * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Long Pale Lime-Green Pistil Style & Creamy 3-Lobed Stigma
  const pistilAngle = seed * 0.35 - 0.52;
  const pLen = radius * 0.68 * bloom;
  const px = Math.cos(pistilAngle) * pLen;
  const py = Math.sin(pistilAngle) * pLen - radius * 0.1 * bloom;

  const styleGrad = ctx.createLinearGradient(0, 0, px, py);
  styleGrad.addColorStop(0, rgba(theme.lilyGreen, 0.98));
  styleGrad.addColorStop(1, rgba(theme.lilyCore, 0.96));

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(px * 0.52, py * 0.45 - 8 * bloom, px, py);
  ctx.lineWidth = Math.max(2.1, radius * 0.023);
  ctx.lineCap = "round";
  ctx.strokeStyle = styleGrad;
  ctx.stroke();

  ctx.save();
  ctx.translate(px, py);
  for (let lobe = 0; lobe < 3; lobe++) {
    const la = (Math.PI * 2 * lobe) / 3 + pistilAngle;
    ctx.fillStyle = rgba(theme.lilyCore, 0.98);
    ctx.beginPath();
    ctx.arc(Math.cos(la) * 1.9 * bloom, Math.sin(la) * 1.9 * bloom, 2.2 * bloom, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

function drawLilyBud(x, y, size, bloom, tilt, theme) {
  const L = size * (0.48 + 0.52 * bloom);
  const W = L * 0.23;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  const grad = ctx.createLinearGradient(0, 0, 0, -L);
  grad.addColorStop(0.0, rgba(theme.lilyGreen, 0.98));
  grad.addColorStop(0.45, rgba(theme.lilyCore, 0.95));
  grad.addColorStop(0.85, rgba(theme.lilyEdge, 0.96));
  grad.addColorStop(1.0, rgba(theme.lilyBack, 0.98));

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-W * 1.15, -L * 0.28, -W * 0.95, -L * 0.72, 0, -L);
  ctx.bezierCurveTo(W * 0.95, -L * 0.72, W * 1.15, -L * 0.28, 0, 0);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -L * 0.04);
  ctx.quadraticCurveTo(-W * 0.36, -L * 0.5, 0, -L * 0.96);
  ctx.moveTo(0, -L * 0.04);
  ctx.quadraticCurveTo(W * 0.36, -L * 0.5, 0, -L * 0.96);
  ctx.lineWidth = 0.95;
  ctx.strokeStyle = rgba(theme.lilyGreen, 0.75);
  ctx.stroke();

  ctx.restore();
}

// ---------------------------------------------------------
// BOUQUET WRAP, GLOSSY DARK FOLIAGE, FILLERS & SILK RIBBON
// ---------------------------------------------------------
function drawFloristWrapBack(centerX, centerY, tieX, tieY, unit, bloom, theme) {
  const spread = 0.55 + 0.45 * bloom;
  const topY = centerY - unit * 1.06 * spread;
  const halfW = unit * 1.46 * spread;

  ctx.save();
  const backGrad = ctx.createLinearGradient(centerX, topY, tieX, tieY + 35);
  backGrad.addColorStop(0, rgba(theme.wrapFront, 0.32));
  backGrad.addColorStop(0.65, rgba(theme.wrapBack, 0.48));
  backGrad.addColorStop(1, rgba(theme.roseCore, 0.74));

  ctx.beginPath();
  ctx.moveTo(tieX, tieY + 28);
  ctx.quadraticCurveTo(centerX - halfW * 1.05, centerY + unit * 0.1, centerX - halfW, topY + unit * 0.22);
  ctx.quadraticCurveTo(centerX - halfW * 0.45, topY - unit * 0.12, centerX, topY);
  ctx.quadraticCurveTo(centerX + halfW * 0.45, topY - unit * 0.12, centerX + halfW, topY + unit * 0.22);
  ctx.quadraticCurveTo(centerX + halfW * 1.05, centerY + unit * 0.1, tieX, tieY + 28);
  ctx.closePath();

  ctx.fillStyle = backGrad;
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = rgba(theme.wrapEdge, 0.26 * bloom);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(tieX, tieY + 15);
  ctx.lineTo(centerX - halfW * 0.42, topY + unit * 0.04);
  ctx.moveTo(tieX, tieY + 15);
  ctx.lineTo(centerX + halfW * 0.42, topY + unit * 0.04);
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = rgba(theme.wrapEdge, 0.14 * bloom);
  ctx.stroke();

  ctx.restore();
}

function drawFloristWrapFront(centerX, centerY, tieX, tieY, baseY, unit, bloom, theme) {
  const spread = 0.55 + 0.45 * bloom;
  const collarY = centerY + unit * 0.44;
  const halfW = unit * 1.12 * spread;

  ctx.save();
  [-1, 1].forEach((side) => {
    const wingGrad = ctx.createLinearGradient(
      centerX + side * halfW,
      collarY,
      tieX,
      tieY + 35
    );
    wingGrad.addColorStop(0, rgba(theme.wrapFront, 0.42));
    wingGrad.addColorStop(1, rgba(theme.wrapBack, 0.74));

    ctx.beginPath();
    ctx.moveTo(tieX, tieY + 24);
    ctx.quadraticCurveTo(
      centerX + side * halfW * 1.05,
      collarY + unit * 0.22,
      centerX + side * halfW,
      collarY
    );
    ctx.lineTo(centerX - side * unit * 0.18, tieY - 6);
    ctx.closePath();

    ctx.fillStyle = wingGrad;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(theme.wrapEdge, 0.28 * bloom);
    ctx.stroke();
  });

  const skirtGrad = ctx.createLinearGradient(tieX, tieY, tieX, baseY);
  skirtGrad.addColorStop(0, rgba(theme.wrapBack, 0.78));
  skirtGrad.addColorStop(1, rgba(theme.roseCore, 0.2));

  ctx.beginPath();
  ctx.moveTo(tieX - 16, tieY + 4);
  ctx.lineTo(tieX + 16, tieY + 4);
  ctx.lineTo(tieX + 54, baseY);
  ctx.lineTo(tieX - 54, baseY);
  ctx.closePath();
  ctx.fillStyle = skirtGrad;
  ctx.fill();

  ctx.restore();
}

function drawLilyLeaf(side, length, bloom, theme) {
  const L = length * (0.35 + 0.65 * bloom);
  const W = L * 0.2;
  const grad = ctx.createLinearGradient(0, 0, side * L, -L * 0.45);
  grad.addColorStop(0, rgba(theme.leafDark, 0.98));
  grad.addColorStop(0.55, rgba(theme.stem, 0.96));
  grad.addColorStop(1, rgba(theme.leafTip, 0.86));

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(side * L * 0.45, -L * 0.36 - W, side * L, -L * 0.42);
  ctx.quadraticCurveTo(side * L * 0.5, -L * 0.12 + W * 0.7, 0, 0);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(side * L * 0.48, -L * 0.24, side * L * 0.94, -L * 0.4);
  ctx.lineWidth = 0.85;
  ctx.strokeStyle = rgba(theme.lilyCore, 0.24);
  ctx.stroke();
}

function drawRoseLeaf(side, size, bloom, theme) {
  const s = size * Math.min(1, 0.35 + bloom * 0.85);
  const grad = ctx.createLinearGradient(0, 0, side * s, -s * 0.32);
  grad.addColorStop(0, rgba(theme.leafDark, 0.98));
  grad.addColorStop(1, rgba(theme.leafTip, 0.82));

  ctx.beginPath();
  ctx.moveTo(side * s * 0.28, -s * 0.08);
  ctx.bezierCurveTo(side * s * 0.45, -s * 0.34, side * s * 0.82, -s * 0.3, side * s, -s * 0.12);
  ctx.bezierCurveTo(side * s * 0.8, s * 0.1, side * s * 0.45, s * 0.1, side * s * 0.28, -s * 0.08);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  [-1, 1].forEach((branch) => {
    ctx.save();
    ctx.translate(side * s * 0.32, -s * 0.08);
    ctx.rotate(branch * 0.68);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(side * s * 0.14, -s * 0.18, side * s * 0.36, -s * 0.16, side * s * 0.46, 0);
    ctx.bezierCurveTo(side * s * 0.36, s * 0.16, side * s * 0.14, s * 0.18, 0, 0);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  });

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(side * s * 0.5, -s * 0.08, side * s * 0.95, -s * 0.12);
  ctx.lineWidth = 1.0;
  ctx.strokeStyle = rgba(theme.lilyCore, 0.22);
  ctx.stroke();
}

function drawFillerSprigs(centerX, centerY, unit, bloom, theme) {
  const sprigs = [
    { dx: -0.82, dy: -0.32 },
    { dx: 0.84, dy: -0.28 },
    { dx: -0.34, dy: -0.76 },
    { dx: 0.32, dy: -0.74 },
    { dx: -0.82, dy: 0.16 },
    { dx: 0.82, dy: 0.18 },
    { dx: 0.04, dy: 0.06 }
  ];

  sprigs.forEach((sp, idx) => {
    const sx = centerX + sp.dx * unit * bloom;
    const sy = centerY + sp.dy * unit * bloom;

    for (let b = 0; b < 5; b++) {
      const ang = (Math.PI * 2 * b) / 5 + idx;
      const dist = (10 + (b % 2) * 7) * bloom;
      const bx = sx + Math.cos(ang) * dist;
      const by = sy + Math.sin(ang) * dist;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(bx, by);
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = rgba(theme.leafTip, 0.48 * bloom);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bx, by, 2.2 * bloom, 0, Math.PI * 2);
      ctx.fillStyle = rgba(theme.lilyCore, 0.85 * bloom);
      ctx.fill();
    }
  });
}

function drawSilkRibbon(tieX, tieY, theme) {
  ctx.save();
  ctx.translate(tieX, tieY);

  const bandGrad = ctx.createLinearGradient(-18, -7, 18, 7);
  bandGrad.addColorStop(0, rgba(theme.roseCore, 0.95));
  bandGrad.addColorStop(0.5, rgba(theme.ribbon, 0.98));
  bandGrad.addColorStop(1, rgba(theme.roseCore, 0.95));

  ctx.fillStyle = bandGrad;
  ctx.beginPath();
  ctx.roundRect(-17, -7, 34, 14, 5);
  ctx.fill();

  [-1, 1].forEach((side) => {
    ctx.beginPath();
    ctx.moveTo(side * 4, 4);
    ctx.quadraticCurveTo(side * 24, 38, side * 36, 72);
    ctx.lineTo(side * 25, 68);
    ctx.quadraticCurveTo(side * 15, 36, 0, 4);
    ctx.closePath();
    ctx.fillStyle = rgba(theme.ribbon, 0.9);
    ctx.fill();
  });

  [-1, 1].forEach((side) => {
    const loopGrad = ctx.createLinearGradient(0, 0, side * 38, -12);
    loopGrad.addColorStop(0, rgba(theme.ribbon, 0.96));
    loopGrad.addColorStop(1, rgba(theme.ribbonHighlight, 0.88));

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(side * 18, -24, side * 44, -18, side * 40, 2);
    ctx.bezierCurveTo(side * 36, 18, side * 15, 13, 0, 0);
    ctx.closePath();
    ctx.fillStyle = loopGrad;
    ctx.fill();
    ctx.lineWidth = 0.85;
    ctx.strokeStyle = rgba(theme.lilyCore, 0.38);
    ctx.stroke();
  });

  ctx.fillStyle = rgba(theme.ribbonHighlight, 0.96);
  ctx.beginPath();
  ctx.roundRect(-6.5, -6.5, 13, 13, 4);
  ctx.fill();

  ctx.restore();
}

function drawBouquet(time, theme) {
  let rawProgress = 0.12;
  if (state.isBloomed) {
    const elapsed = time - state.bloomStart;
    rawProgress = Math.min(1, Math.max(0.12, elapsed / state.bloomDuration));
  }
  const masterBloom = easeOutCubic(rawProgress);

  const baseX = state.width * 0.5;
  const baseY = state.height + 10;
  const tieY = state.height * 0.56;
  const tieX = baseX;

  const centerY = state.height * 0.31;
  const centerX = baseX;
  const unit = Math.min(state.width * 0.31, state.height * 0.195);

  // Soft romantic ambient aura behind bouquet
  const auraRadius = unit * 2.05 * (0.65 + 0.35 * masterBloom);
  const aura = ctx.createRadialGradient(
    centerX,
    centerY - unit * 0.12,
    12,
    centerX,
    centerY - unit * 0.12,
    auraRadius
  );
  aura.addColorStop(0, rgba(theme.lilyEdge, 0.22 * masterBloom));
  aura.addColorStop(0.6, rgba(theme.roseMid, 0.11 * masterBloom));
  aura.addColorStop(1, rgba(theme.roseCore, 0));
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(centerX, centerY - unit * 0.12, auraRadius, 0, Math.PI * 2);
  ctx.fill();

  // 1. Back translucent florist wrapping paper
  drawFloristWrapBack(centerX, centerY, tieX, tieY, unit, masterBloom, theme);

  // Compute live flower coordinates
  const flowers = BOUQUET_SPEC.map((spec) => {
    const spread = 0.32 + 0.68 * masterBloom;
    const fx = centerX + spec.dx * unit * spread;
    const fy = centerY + spec.dy * unit * spread;
    const fProgress = Math.min(1, Math.max(0.08, (rawProgress - spec.delay) / (1 - spec.delay)));
    const fBloom = easeOutCubic(fProgress);
    return { ...spec, fx, fy, fProgress, fBloom };
  });

  // 2. Draw all stems passing through the tie point
  flowers.forEach((f, idx) => {
    const footX = baseX + (f.fx - tieX) * -0.18 + (idx - 5) * 2.4;
    const stemGrad = ctx.createLinearGradient(footX, baseY, f.fx, f.fy);
    stemGrad.addColorStop(0, rgba(theme.stem, 0.35));
    stemGrad.addColorStop(0.55, rgba(theme.stem, 0.92));
    stemGrad.addColorStop(1, rgba(theme.leafTip, 0.88));

    ctx.beginPath();
    ctx.moveTo(footX, baseY);
    ctx.quadraticCurveTo(tieX, tieY, f.fx, f.fy);
    ctx.lineWidth = f.type === "rose" ? 5.0 : f.type === "lilyBud" ? 3.2 : 4.6;
    ctx.lineCap = "round";
    ctx.strokeStyle = stemGrad;
    ctx.stroke();
  });

  // 3. Lush layered foliage
  const foliage = [
    { side: -1, angle: -0.42, size: unit * 0.98, kind: "lily", ox: -0.18, oy: -0.22 },
    { side: 1, angle: 0.42, size: unit * 0.98, kind: "lily", ox: 0.18, oy: -0.22 },
    { side: -1, angle: -0.18, size: unit * 0.84, kind: "lily", ox: -0.26, oy: -0.48 },
    { side: 1, angle: 0.18, size: unit * 0.84, kind: "lily", ox: 0.26, oy: -0.48 },
    { side: -1, angle: 0.14, size: unit * 0.78, kind: "rose", ox: -0.12, oy: 0.08 },
    { side: 1, angle: -0.14, size: unit * 0.78, kind: "rose", ox: 0.12, oy: 0.08 },
    { side: -1, angle: 0.46, size: unit * 0.74, kind: "lily", ox: -0.14, oy: 0.26 },
    { side: 1, angle: -0.46, size: unit * 0.74, kind: "lily", ox: 0.14, oy: 0.26 }
  ];

  foliage.forEach((lf) => {
    ctx.save();
    ctx.translate(tieX + lf.ox * unit, tieY - unit * (0.34 - lf.oy));
    ctx.rotate(lf.angle);
    if (lf.kind === "lily") {
      drawLilyLeaf(lf.side, lf.size, masterBloom, theme);
    } else {
      drawRoseLeaf(lf.side, lf.size, masterBloom, theme);
    }
    ctx.restore();
  });

  // 4. Delicate baby's-breath filler sprigs
  drawFillerSprigs(centerX, centerY, unit, masterBloom, theme);

  // 5. Draw all Roses, Ivory-Blush Oriental Lilies & Buds in depth order
  const baseBloomRadius = unit * 0.55;
  flowers.forEach((f) => {
    const r = baseBloomRadius * f.scale;
    if (f.type === "rose") {
      drawRealisticRose(f.fx, f.fy, r, f.fProgress, f.fBloom, f.tilt, f.seed, theme);
    } else if (f.type === "lilyBud") {
      drawLilyBud(f.fx, f.fy, r * 0.68, f.fBloom, f.tilt, theme);
    } else {
      drawOrientalLily(
        f.fx,
        f.fy,
        r,
        f.fBloom,
        f.tilt,
        f.perspX,
        f.perspY,
        f.seed,
        theme
      );
    }
  });

  // 6. Front folded florist paper collar + Silk ribbon bow
  drawFloristWrapFront(centerX, centerY, tieX, tieY, baseY, unit, masterBloom, theme);
  drawSilkRibbon(tieX, tieY, theme);
}

// ---------------------------------------------------------
// AMBIENT PARTICLES, HEART-SPARKS & INTERACTIONS
// ---------------------------------------------------------
class Firefly {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * state.width;
    this.y = initial ? Math.random() * state.height : state.height + 20;
    this.size = 1.2 + Math.random() * 3.2;
    this.speedY = 0.22 + Math.random() * 0.6;
    this.driftOffset = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.002 + Math.random() * 0.004;
    this.isBokeh = Math.random() < 0.24;
    if (this.isBokeh) this.size *= 3;
  }

  update() {
    this.y -= this.speedY;

    if (state.mouse.active) {
      const dx = this.x - state.mouse.x;
      const dy = this.y - state.mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130 && dist > 1) {
        this.x += (dx / dist) * 0.75;
        this.y += (dy / dist) * 0.75;
      }
    }

    if (this.y < -30) this.reset(false);
  }

  draw(time, theme) {
    const pulse = 0.45 + 0.55 * Math.sin(time * this.pulseSpeed + this.driftOffset);
    const alpha = (this.isBokeh ? 0.13 : 0.75) * pulse;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5);
    grad.addColorStop(0, rgba(theme.spark, alpha));
    grad.addColorStop(0.5, rgba(theme.roseMid, alpha * 0.45));
    grad.addColorStop(1, rgba(theme.spark, 0));

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

const shockwaves = [];
const heartSparks = [];

function drawHeartShape(x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.3);
  ctx.bezierCurveTo(x, y, x - size, y, x - size, y + size * 0.6);
  ctx.bezierCurveTo(x - size, y + size * 1.1, x, y + size * 1.45, x, y + size * 1.75);
  ctx.bezierCurveTo(x, y + size * 1.45, x + size, y + size * 1.1, x + size, y + size * 0.6);
  ctx.bezierCurveTo(x + size, y, x, y, x, y + size * 0.3);
  ctx.closePath();
  ctx.fill();
}

function triggerBurst(x, y) {
  shockwaves.push({ x, y, radius: 6, alpha: 0.85 });
  for (let i = 0; i < 24; i++) {
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.35;
    const speed = 1.4 + Math.random() * 3.6;
    heartSparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.9,
      life: 1,
      decay: 0.011 + Math.random() * 0.012,
      size: 2.2 + Math.random() * 2.4
    });
  }
}

function startBloom() {
  state.isBloomed = true;
  state.bloomStart = performance.now();
  document.getElementById("intro-overlay").classList.add("hidden");

  triggerBurst(state.width * 0.5, state.height * 0.31);

  setTimeout(() => {
    if (!state.uiHidden) {
      document.getElementById("gift-card").classList.remove("hidden");
      document.getElementById("controls").classList.remove("hidden");
    }
  }, 1600);
}

// UI & Pointer Listeners
document.getElementById("bloom-trigger").addEventListener("click", startBloom);

document.getElementById("replay-btn").addEventListener("click", () => {
  state.bloomStart = performance.now();
  triggerBurst(state.width * 0.5, state.height * 0.31);
});

document.getElementById("theme-select").addEventListener("change", (e) => {
  state.themeKey = e.target.value;
});

document.getElementById("toggle-ui").addEventListener("click", () => {
  state.uiHidden = !state.uiHidden;
  document.getElementById("gift-card").classList.toggle("hidden", state.uiHidden || !state.isBloomed);
  document.getElementById("controls").classList.toggle("hidden", state.uiHidden || !state.isBloomed);
});

const modal = document.getElementById("gift-modal");
document.getElementById("customize-btn").addEventListener("click", () => {
  document.getElementById("copy-status").textContent = "";
  modal.classList.remove("hidden");
});
document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

document.getElementById("apply-gift").addEventListener("click", () => {
  const to = document.getElementById("input-to").value.trim() || GIFT_CONFIG.recipientName;
  const msg = document.getElementById("input-msg").value.trim() || GIFT_CONFIG.message;
  const from = document.getElementById("input-from").value.trim() || GIFT_CONFIG.senderName;
  const theme = document.getElementById("input-theme").value;

  document.getElementById("card-to").textContent = to;
  document.getElementById("card-msg").textContent = msg;
  document.getElementById("card-from").textContent = from;

  state.themeKey = theme;
  document.getElementById("theme-select").value = theme;

  modal.classList.add("hidden");
  startBloom();
});

document.getElementById("copy-link").addEventListener("click", async () => {
  const url = new URL(window.location.href);
  url.searchParams.set("to", document.getElementById("input-to").value.trim() || GIFT_CONFIG.recipientName);
  url.searchParams.set("msg", document.getElementById("input-msg").value.trim() || GIFT_CONFIG.message);
  url.searchParams.set("from", document.getElementById("input-from").value.trim() || GIFT_CONFIG.senderName);
  url.searchParams.set("theme", document.getElementById("input-theme").value);

  try {
    await navigator.clipboard.writeText(url.toString());
    document.getElementById("copy-status").textContent = "Shareable gift link copied!";
  } catch {
    document.getElementById("copy-status").textContent = "Link updated in address bar — copy from your browser!";
    window.history.replaceState({}, "", url.toString());
  }
});

window.addEventListener("pointermove", (e) => {
  state.mouse.x = e.clientX;
  state.mouse.y = e.clientY;
  state.mouse.active = true;
});

canvas.addEventListener("pointerdown", (e) => {
  if (!state.isBloomed) {
    startBloom();
    return;
  }
  triggerBurst(e.clientX, e.clientY);
});

const fireflies = Array.from({ length: 65 }, () => new Firefly());

function animate(time) {
  const theme = THEMES[state.themeKey];

  const bgGrad = ctx.createLinearGradient(0, 0, 0, state.height);
  bgGrad.addColorStop(0, theme.bgTop);
  bgGrad.addColorStop(1, theme.bgBottom);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, state.width, state.height);

  for (const f of fireflies) {
    f.update();
    f.draw(time, theme);
  }

  drawBouquet(time, theme);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.radius += 4;
    sw.alpha *= 0.95;

    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(theme.spark, sw.alpha);
    ctx.stroke();

    if (sw.alpha < 0.02) shockwaves.splice(i, 1);
  }

  for (let i = heartSparks.length - 1; i >= 0; i--) {
    const s = heartSparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vx *= 0.96;
    s.vy *= 0.96;
    s.vy += 0.025;
    s.life -= s.decay;

    ctx.fillStyle = rgba(theme.spark, s.life);
    drawHeartShape(s.x, s.y - s.size, s.size * s.life);

    if (s.life <= 0) heartSparks.splice(i, 1);
  }

  ctx.restore();
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

// Envelope open / close toggle
const giftCardEl = document.getElementById("gift-card");
const envToEl = document.getElementById("env-to");
const cardToEl = document.getElementById("card-to");

function syncEnvelopeName() {
  if (envToEl && cardToEl) envToEl.textContent = cardToEl.textContent;
}
syncEnvelopeName();

giftCardEl.addEventListener("click", (e) => {
  if (e.target.closest("#env-close")) {
    giftCardEl.classList.remove("open");
    return;
  }
  if (!giftCardEl.classList.contains("open")) {
    giftCardEl.classList.add("open");
  }
});

document.getElementById("replay-btn")?.addEventListener("click", () => {
  giftCardEl.classList.remove("open");
});

document.getElementById("apply-gift")?.addEventListener("click", () => {
  giftCardEl.classList.remove("open");
  setTimeout(syncEnvelopeName, 0);
});