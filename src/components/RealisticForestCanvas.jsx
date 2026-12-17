import React, { useEffect, useRef, useState } from "react";

function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

// Deterministic PRNG for organic, consistent forest composition
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Draws a lush, full-bodied, natural asymmetric spruce/pine tree with
// filled curved drooping boughs and feathered needle clusters (never stiff triangles!)
function drawLushSpruce(ctx, x, baseY, height, maxRadius, fillColor, rng, rimColor = null) {
  const topY = baseY - height;
  const treeSeed = Math.floor(rng() * 0xffffffff);
  const lean = (rng() - 0.5) * height * 0.04;

  const renderTreeShape = (offsetX, offsetY, color) => {
    const localRng = createRng(treeSeed);
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.fillStyle = color;

    // 1) Solid tapered trunk & inner foliage core so tree never looks hollow or thin
    const coreW = maxRadius * 0.34;
    ctx.beginPath();
    ctx.moveTo(x + lean, topY);
    ctx.quadraticCurveTo(x + lean * 0.5 + coreW * 0.55, topY + height * 0.45, x + coreW, baseY);
    ctx.lineTo(x - coreW, baseY);
    ctx.quadraticCurveTo(x + lean * 0.5 - coreW * 0.55, topY + height * 0.45, x + lean, topY);
    ctx.closePath();
    ctx.fill();

    // 2) Organic irregular top spire sprigs
    for (let i = 0; i < 6; i++) {
      const t = i / 6;
      const sy = topY + height * (0.015 + t * 0.11);
      const sx = x + lean * (1 - t * 0.12);
      const dir = i % 2 === 0 ? 1 : -1;
      const w = maxRadius * (0.12 + t * 0.22) * (0.8 + localRng() * 0.45);
      const h = Math.max(5, height * 0.025);
      ctx.beginPath();
      ctx.moveTo(sx, sy - h * 0.4);
      ctx.quadraticCurveTo(sx + dir * w * 0.6, sy - h * 0.1, sx + dir * w, sy + h * 0.6);
      ctx.quadraticCurveTo(sx + dir * w * 0.45, sy + h * 0.9, sx, sy + h * 0.45);
      ctx.closePath();
      ctx.fill();
    }

    // 3) Dense layered asymmetric drooping pine boughs (filled organic shapes!)
    const rows = Math.max(10, Math.round(height / 24));
    for (let r = 0; r < rows; r++) {
      const p = 0.09 + (r / rows) * 0.87;
      const cy = topY + height * p;
      const cx = x + lean * (1 - p);
      const env = Math.pow(p, 0.78) * (1 - 0.08 * Math.pow(p, 4));

      for (const dir of [-1, 1]) {
        const bLen = maxRadius * env * (0.72 + localRng() * 0.46);
        const bThick = Math.max(7, height * (0.032 + 0.024 * env) * (0.8 + localRng() * 0.4));
        const droop = bLen * (0.16 + p * 0.22 + localRng() * 0.12);
        const tipX = cx + dir * bLen;
        const tipY = cy + droop;

        ctx.beginPath();
        ctx.moveTo(cx, cy - bThick * 0.45);
        ctx.quadraticCurveTo(
          cx + dir * bLen * 0.52,
          cy - bThick * 0.2 + droop * 0.25,
          tipX,
          tipY
        );
        const midX2 = cx + dir * bLen * 0.68;
        const midY2 = cy + droop * 0.72 + bThick * 0.68;
        const midX1 = cx + dir * bLen * 0.34;
        const midY1 = cy + droop * 0.35 + bThick * 0.82;
        ctx.quadraticCurveTo(midX2, midY2, midX2 - dir * bLen * 0.12, midY2 - bThick * 0.15);
        ctx.quadraticCurveTo(midX1, midY1, cx, cy + bThick * 0.65);
        ctx.closePath();
        ctx.fill();

        const tufts = 4;
        for (let k = 1; k <= tufts; k++) {
          const u = 0.35 + (k / tufts) * 0.65;
          const tx = cx + dir * bLen * u + (localRng() - 0.5) * 6;
          const ty = cy + droop * u + bThick * (0.15 + localRng() * 0.45);
          const rx = Math.max(4, bThick * (0.55 - u * 0.2) * (0.75 + localRng() * 0.55));
          const ry = rx * (0.48 + localRng() * 0.28);
          ctx.beginPath();
          ctx.ellipse(tx, ty, rx, ry, dir * (0.35 + localRng() * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    ctx.restore();
  };

  if (rimColor) {
    renderTreeShape(0, -2.5, rimColor);
  }
  renderTreeShape(0, 0, fillColor);
}

// Pre-render a single lush spruce tree onto a tight offscreen sprite canvas
// anchored at its trunk base so wind sway runs at buttery 60fps
function createSpruceSprite(height, maxRadius, fillColor, rng, rimColor = null) {
  const padX = Math.ceil(maxRadius * 1.45 + 36);
  const padTop = 28;
  const padBottom = Math.ceil(maxRadius * 0.55 + 30);
  const spriteW = padX * 2;
  const spriteH = Math.ceil(height) + padTop + padBottom;
  const pivotX = padX;
  const pivotY = Math.ceil(height) + padTop;

  const offscreen = document.createElement("canvas");
  offscreen.width = spriteW;
  offscreen.height = spriteH;
  const oCtx = offscreen.getContext("2d");
  if (oCtx) {
    drawLushSpruce(oCtx, pivotX, pivotY, height, maxRadius, fillColor, rng, rimColor);
  }

  return { canvas: offscreen, pivotX, pivotY };
}

// Lush overhanging evergreen canopy bough reaching naturally from upper corners
function drawCanopyBough(ctx, startX, startY, endX, endY, baseThick, fillColor, rng, rimColor = null) {
  const dir = endX >= startX ? 1 : -1;
  const boughSeed = Math.floor(rng() * 0xffffffff);
  const ctrlX = (startX + endX) * 0.5;
  const ctrlY = (startY + endY) * 0.5 + 36;

  const paint = (ox, oy, color) => {
    const localRng = createRng(boughSeed);
    ctx.save();
    ctx.translate(ox, oy);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";

    ctx.lineWidth = baseThick;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
    ctx.stroke();

    const clusters = 14;
    for (let i = 1; i <= clusters; i++) {
      const u = i / clusters;
      const inv = 1 - u;
      const bx = inv * inv * startX + 2 * inv * u * ctrlX + u * u * endX;
      const by = inv * inv * startY + 2 * inv * u * ctrlY + u * u * endY;
      const scale = 1 - u * 0.52;
      const rx = baseThick * 2.5 * scale * (0.75 + localRng() * 0.5);
      const ry = baseThick * 1.15 * scale * (0.75 + localRng() * 0.5);

      for (let j = 0; j < 2; j++) {
        const ang = dir * (0.35 + j * 0.45 + (localRng() - 0.5) * 0.3);
        ctx.beginPath();
        ctx.ellipse(
          bx + dir * (j * 10) + (localRng() - 0.5) * 8,
          by + 10 + j * 14 * scale,
          rx,
          ry,
          ang,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
    ctx.restore();
  };

  if (rimColor) paint(0, 2.5, rimColor);
  paint(0, 0, fillColor);
}

// Pre-render overhanging bough sprite pivoted cleanly at its outer root (startX, startY)
function createCanopyBoughSprite(startX, startY, endX, endY, baseThick, fillColor, rng, rimColor = null) {
  const pad = Math.ceil(baseThick * 6 + 70);
  const minX = Math.floor(Math.min(startX, endX) - pad);
  const maxX = Math.ceil(Math.max(startX, endX) + pad);
  const minY = Math.floor(Math.min(startY, endY) - pad);
  const maxY = Math.ceil(Math.max(startY, endY) + pad + 40);

  const offscreen = document.createElement("canvas");
  offscreen.width = maxX - minX;
  offscreen.height = maxY - minY;
  const oCtx = offscreen.getContext("2d");
  if (oCtx) {
    oCtx.save();
    oCtx.translate(-minX, -minY);
    drawCanopyBough(oCtx, startX, startY, endX, endY, baseThick, fillColor, rng, rimColor);
    oCtx.restore();
  }

  return {
    canvas: offscreen,
    startX,
    startY,
    pivotX: startX - minX,
    pivotY: startY - minY,
  };
}

// Multi-harmonic gentle mountain wind wave travelling across the forest
function computeWindSway(t, x, phase, amp) {
  const primary = Math.sin(t * 0.72 - x * 0.0018 + phase);
  const gust = Math.sin(t * 1.48 - x * 0.0011 + phase * 1.65) * 0.34;
  const flutter = Math.sin(t * 2.45 + phase * 2.1) * 0.1;
  return (primary + gust + flutter) * amp;
}

// Pre-rendered soft bioluminescent radial glow sprite for 60fps fireflies
function createFireflyGlowSprite(coreColor, midColor, outerColor) {
  const size = 48;
  const half = size / 2;
  const offscreen = document.createElement("canvas");
  offscreen.width = size;
  offscreen.height = size;
  const oCtx = offscreen.getContext("2d");
  if (oCtx) {
    const grad = oCtx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, coreColor);
    grad.addColorStop(0.22, midColor);
    grad.addColorStop(0.55, outerColor);
    grad.addColorStop(1, "rgba(250, 204, 21, 0)");
    oCtx.fillStyle = grad;
    oCtx.fillRect(0, 0, size, size);
  }
  return offscreen;
}

function createFireflyPalette() {
  return [
    // Warm golden-amber firefly
    createFireflyGlowSprite(
      "rgba(255, 251, 235, 1)",
      "rgba(253, 224, 71, 0.78)",
      "rgba(245, 158, 11, 0.22)"
    ),
    // Soft yellow-lime forest firefly
    createFireflyGlowSprite(
      "rgba(254, 252, 232, 1)",
      "rgba(217, 249, 157, 0.75)",
      "rgba(163, 230, 53, 0.18)"
    ),
  ];
}

function createFirefly(rng, homeX, homeY, radiusMin, radiusMax, roamX, roamY, layer) {
  return {
    homeX,
    homeY,
    rx1: roamX * (0.45 + rng() * 0.55),
    rx2: roamX * (0.18 + rng() * 0.32),
    ry1: roamY * (0.45 + rng() * 0.55),
    ry2: roamY * (0.18 + rng() * 0.32),
    vx1: 0.24 + rng() * 0.34,
    vx2: 0.52 + rng() * 0.48,
    vy1: 0.2 + rng() * 0.32,
    vy2: 0.45 + rng() * 0.44,
    px1: rng() * Math.PI * 2,
    px2: rng() * Math.PI * 2,
    py1: rng() * Math.PI * 2,
    py2: rng() * Math.PI * 2,
    radius: radiusMin + rng() * (radiusMax - radiusMin),
    blinkSpeed: 0.22 + rng() * 0.28, // ~2.0s to 4.5s natural blink cycle
    blinkPhase: rng(),
    dutyCycle: 0.42 + rng() * 0.22,
    maxAlpha: 0.72 + rng() * 0.28,
    paletteIdx: rng() > 0.45 ? 0 : 1,
    layer,
  };
}

function drawFireflies(ctx, fireflies, t, glowSprites, targetLayer) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (let i = 0; i < fireflies.length; i++) {
    const f = fireflies[i];
    if (f.layer !== targetLayer) continue;

    // Natural bioluminescent pulse: warm rise, gentle lingering fade, brief dark rest
    const cycle = (t * f.blinkSpeed + f.blinkPhase) % 1;
    let glow = 0.06; // very faint ember trace even while resting
    if (cycle < f.dutyCycle) {
      const u = cycle / f.dutyCycle;
      const pulse = Math.pow(Math.sin(u * Math.PI), 1.35);
      const shimmer = 0.88 + 0.12 * Math.sin(t * 8.5 + f.px1 * 3);
      glow = 0.06 + 0.94 * pulse * shimmer;
    }

    const alpha = glow * f.maxAlpha;
    if (alpha < 0.07) continue;

    // Organic wandering flight path drifting gently around the trees
    const fx =
      f.homeX +
      Math.sin(t * f.vx1 + f.px1) * f.rx1 +
      Math.cos(t * f.vx2 + f.px2) * f.rx2;
    const fy =
      f.homeY +
      Math.cos(t * f.vy1 + f.py1) * f.ry1 +
      Math.sin(t * f.vy2 + f.py2) * f.ry2;

    const haloSize = f.radius * (7.5 + glow * 5.5);
    const sprite = glowSprites[f.paletteIdx];

    ctx.globalAlpha = alpha * 0.88;
    ctx.drawImage(sprite, fx - haloSize / 2, fy - haloSize / 2, haloSize, haloSize);

    // Crisp tiny warm core dot so firefly reads cleanly even from afar
    ctx.globalAlpha = Math.min(1, alpha * 1.05);
    ctx.fillStyle = "#fffbeb";
    ctx.beginPath();
    ctx.arc(fx, fy, f.radius * (0.75 + glow * 0.4), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export const ForegroundTreelineCanvas = ({ className = "" }) => {
  const canvasRef = useRef(null);
  const isMobile = useIsMobileViewport();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scale = isMobile ? 0.56 : 1;
    const W = isMobile ? 960 : 1920;
    const H = isMobile ? 420 : 560;
    canvas.width = W;
    canvas.height = H;

    const rng = createRng(51209);
    const BASE_H = Math.round(340 * scale);
    const POOL_SIZE = isMobile ? 6 : 8;

    const buildPool = (fillColor, rimColor) => {
      const pool = [];
      for (let i = 0; i < POOL_SIZE; i++) {
        const radius = BASE_H * (0.29 + rng() * 0.08);
        pool.push(createSpruceSprite(BASE_H, radius, fillColor, rng, rimColor));
      }
      return pool;
    };

    const distantPool = buildPool("#0d1b36", null);
    const midPool = buildPool("#071024", "#16294d");
    const frontPool = buildPool("#030712", "#0f1e3a");

    const distantCount = isMobile ? 22 : 34;
    const midCount = isMobile ? 19 : 30;
    const frontCount = isMobile ? 16 : 26;

    // 1) Misty distant blue-slate conifer ridge
    const distantTrees = [];
    for (let i = 0; i < distantCount; i++) {
      const ratio = i / (distantCount - 1) + (rng() - 0.5) * 0.025;
      const cx = ratio * W;
      const edge = Math.abs(ratio - 0.5) * 2;
      const h = (190 + edge * 195 + rng() * 75) * (isMobile ? 0.72 : 1);
      distantTrees.push({
        x: cx,
        baseY: H + 20 * scale,
        scale: h / BASE_H,
        flipX: rng() > 0.5,
        sprite: distantPool[i % POOL_SIZE],
        phase: rng() * Math.PI * 2,
        swayAmp: 0.012 + rng() * 0.005,
      });
    }

    // 2) Mid-dark evergreen band
    const midTrees = [];
    for (let i = 0; i < midCount; i++) {
      const ratio = i / (midCount - 1) + (rng() - 0.5) * 0.028;
      const cx = ratio * W;
      const edge = Math.abs(ratio - 0.5) * 2;
      const h = (165 + edge * 180 + rng() * 68) * (isMobile ? 0.72 : 1);
      midTrees.push({
        x: cx,
        baseY: H + 22 * scale,
        scale: h / BASE_H,
        flipX: rng() > 0.5,
        sprite: midPool[i % POOL_SIZE],
        phase: rng() * Math.PI * 2,
        swayAmp: 0.017 + rng() * 0.006,
      });
    }

    // 3) Crisp front #030712 lush pine treeline
    const frontTrees = [];
    for (let i = 0; i < frontCount; i++) {
      const ratio = i / (frontCount - 1) + (rng() - 0.5) * 0.03;
      const cx = ratio * W;
      const edge = Math.abs(ratio - 0.5) * 2;
      const h = (135 + edge * 175 + rng() * 65) * (isMobile ? 0.72 : 1);
      frontTrees.push({
        x: cx,
        baseY: H + 15 * scale,
        scale: h / BASE_H,
        flipX: rng() > 0.5,
        sprite: frontPool[i % POOL_SIZE],
        phase: rng() * Math.PI * 2,
        swayAmp: 0.022 + rng() * 0.007,
      });
    }

    // Tiny blinking fireflies drifting between and in front of the treeline pines
    const glowSprites = createFireflyPalette();
    const fireflies = [];
    const fireflyCount = isMobile ? 16 : 28;
    for (let i = 0; i < fireflyCount; i++) {
      const ratio = 0.04 + rng() * 0.92;
      const edge = Math.abs(ratio - 0.5) * 2;
      const homeX = ratio * W;
      // Follow the natural contour of the pine treeline (taller on sides, lower in valley)
      const treeTopY = H - (140 + edge * 190) * (isMobile ? 0.72 : 1);
      const homeY = treeTopY + rng() * (H - treeTopY - 30);
      const layer = i % 2 === 0 ? "back" : "front";
      fireflies.push(
        createFirefly(
          rng,
          homeX,
          homeY,
          (layer === "back" ? 1.15 : 1.45) * (isMobile ? 0.85 : 1),
          (layer === "back" ? 1.85 : 2.3) * (isMobile ? 0.85 : 1),
          (layer === "back" ? 65 : 95) * scale,
          (layer === "back" ? 36 : 52) * scale,
          layer
        )
      );
    }

    const drawBand = (trees, t, alpha = 1) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      for (let i = 0; i < trees.length; i++) {
        const tree = trees[i];
        const skew = computeWindSway(t, tree.x, tree.phase, tree.swayAmp);
        ctx.save();
        ctx.translate(tree.x, tree.baseY);
        ctx.transform(1, 0, -skew, 1, 0, 0);
        ctx.rotate(skew * 0.14);
        ctx.scale(tree.flipX ? -tree.scale : tree.scale, tree.scale);
        ctx.drawImage(tree.sprite.canvas, -tree.sprite.pivotX, -tree.sprite.pivotY);
        ctx.restore();
      }
      ctx.restore();
    };

    const renderFrame = (t) => {
      ctx.clearRect(0, 0, W, H);

      drawBand(distantTrees, t, 0.72);
      drawBand(midTrees, t, 1);

      // Fireflies peeking gently between the mid and front pine layers
      drawFireflies(ctx, fireflies, t, glowSprites, "back");

      // Solid hillside ground base hides roots cleanly as trees sway
      ctx.fillStyle = "#030712";
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H - 135);
      ctx.bezierCurveTo(W * 0.28, H - 72, W * 0.72, H - 72, W, H - 138);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      drawBand(frontTrees, t, 1);

      // Closer fireflies drifting gently across the front pine treeline
      drawFireflies(ctx, fireflies, t, glowSprites, "front");
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      renderFrame(0);
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let elapsedSec = 0;
    let lastTs = 0;

    const tick = (ts) => {
      if (!isVisible || !isPageVisible) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.1);
      lastTs = ts;
      elapsedSec += dt;

      renderFrame(elapsedSec);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && isPageVisible) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
      },
      { rootMargin: "120px" }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`w-full h-full object-cover object-bottom pointer-events-none ${className}`}
    />
  );
};

export const ForestPortalCanvas = ({ className = "" }) => {
  const canvasRef = useRef(null);
  const isMobile = useIsMobileViewport();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Portrait-proportioned canvas on mobile so left/right framing pines & boughs
    // remain clearly visible around the screen edges without crowding the center title
    const W = isMobile ? 780 : 1920;
    const H = isMobile ? 1360 : 1080;
    canvas.width = W;
    canvas.height = H;

    const rng = createRng(99431);

    // Mid-depth framing spruce trees with subtle moonlit slate rim so silhouette pops cleanly
    const midSpecs = isMobile
      ? [
          { x: 118, h: 610, r: 96, c: "#060e20", rim: "#1a335c", amp: 0.013 },
          { x: 178, h: 410, r: 74, c: "#050b19", rim: "#162b4d", amp: 0.015 },
          { x: 662, h: 595, r: 94, c: "#060e20", rim: "#1a335c", amp: 0.013 },
          { x: 602, h: 395, r: 72, c: "#050b19", rim: "#162b4d", amp: 0.015 },
        ]
      : [
          { x: 310, h: 660, r: 165, c: "#060e20", rim: "#1a335c", amp: 0.014 },
          { x: 425, h: 480, r: 132, c: "#050b19", rim: "#162b4d", amp: 0.015 },
          { x: 525, h: 310, r: 98, c: "#040915", rim: "#132544", amp: 0.016 },
          { x: 1610, h: 645, r: 162, c: "#060e20", rim: "#1a335c", amp: 0.014 },
          { x: 1495, h: 465, r: 128, c: "#050b19", rim: "#162b4d", amp: 0.015 },
          { x: 1395, h: 295, r: 94, c: "#040915", rim: "#132544", amp: 0.016 },
        ];
    const midTrees = midSpecs.map((t) => ({
      x: t.x,
      baseY: H + 30,
      amp: t.amp,
      phase: rng() * Math.PI * 2,
      sprite: createSpruceSprite(t.h, t.r, t.c, rng, t.rim),
    }));

    // Tall looming foreground framing pines on left & right edges
    const closeSpecs = isMobile
      ? [
          { x: -12, h: 1180, r: 132, c: "#02050d", rim: "#10213d", amp: 0.015 },
          { x: 52, h: 900, r: 112, c: "#030712", rim: "#142747", amp: 0.018 },
          { x: 792, h: 1170, r: 132, c: "#02050d", rim: "#10213d", amp: 0.015 },
          { x: 728, h: 885, r: 110, c: "#030712", rim: "#142747", amp: 0.018 },
        ]
      : [
          { x: 10, h: 1120, r: 265, c: "#02050d", rim: "#10213d", amp: 0.017 },
          { x: 135, h: 980, r: 235, c: "#030712", rim: "#142747", amp: 0.02 },
          { x: 235, h: 800, r: 195, c: "#030816", rim: "#172d52", amp: 0.022 },
          { x: 1910, h: 1130, r: 265, c: "#02050d", rim: "#10213d", amp: 0.017 },
          { x: 1785, h: 965, r: 230, c: "#030712", rim: "#142747", amp: 0.02 },
          { x: 1685, h: 785, r: 190, c: "#030816", rim: "#172d52", amp: 0.022 },
        ];
    const closeTrees = closeSpecs.map((t) => ({
      x: t.x,
      baseY: H + 40,
      amp: t.amp,
      phase: rng() * Math.PI * 2,
      sprite: createSpruceSprite(t.h, t.r, t.c, rng, t.rim),
    }));

    // Lush overhanging evergreen boughs framing the upper-left and upper-right corners
    const boughs = isMobile
      ? [
          {
            ...createCanopyBoughSprite(-18, 6, 215, 118, 13, "#02050d", rng, "#112340"),
            phase: 0.4,
            amp: 0.018,
          },
          {
            ...createCanopyBoughSprite(798, 6, 565, 118, 13, "#02050d", rng, "#112340"),
            phase: 2.9,
            amp: 0.018,
          },
        ]
      : [
          {
            ...createCanopyBoughSprite(-20, 10, 480, 175, 22, "#02050d", rng, "#112340"),
            phase: 0.4,
            amp: 0.018,
          },
          {
            ...createCanopyBoughSprite(140, -15, 610, 95, 16, "#030712", rng, "#15294a"),
            phase: 1.7,
            amp: 0.022,
          },
          {
            ...createCanopyBoughSprite(1940, 10, 1440, 170, 22, "#02050d", rng, "#112340"),
            phase: 2.9,
            amp: 0.018,
          },
          {
            ...createCanopyBoughSprite(1780, -15, 1310, 90, 16, "#030712", rng, "#15294a"),
            phase: 4.1,
            amp: 0.022,
          },
        ];

    // Close-up fireflies fluttering gracefully around the left & right framing pines
    // (kept around the forest edges so the center hero title remains crisp and clear)
    const glowSprites = createFireflyPalette();
    const portalFireflies = [];
    const portalFireflyCount = isMobile ? 12 : 18;
    for (let i = 0; i < portalFireflyCount; i++) {
      const isLeft = i < portalFireflyCount / 2;
      const homeX = isMobile
        ? isLeft
          ? 24 + rng() * 145
          : W - 24 - rng() * 145
        : isLeft
          ? 55 + rng() * 440
          : W - 55 - rng() * 440;
      const homeY = isMobile ? 360 + rng() * 880 : 260 + rng() * 720;
      const layer = i % 2 === 0 ? "back" : "front";
      portalFireflies.push(
        createFirefly(
          rng,
          homeX,
          homeY,
          layer === "back" ? 1.4 : 1.8,
          layer === "back" ? 2.1 : 2.7,
          isMobile ? 48 : layer === "back" ? 85 : 120,
          isMobile ? 46 : layer === "back" ? 55 : 82,
          layer
        )
      );
    }

    const renderFrame = (t) => {
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < midTrees.length; i++) {
        const tree = midTrees[i];
        const skew = computeWindSway(t, tree.x, tree.phase, tree.amp);
        ctx.save();
        ctx.translate(tree.x, tree.baseY);
        ctx.transform(1, 0, -skew, 1, 0, 0);
        ctx.rotate(skew * 0.15);
        ctx.drawImage(tree.sprite.canvas, -tree.sprite.pivotX, -tree.sprite.pivotY);
        ctx.restore();
      }

      // Fireflies weaving between mid-depth and foreground framing pines
      drawFireflies(ctx, portalFireflies, t, glowSprites, "back");

      for (let i = 0; i < closeTrees.length; i++) {
        const tree = closeTrees[i];
        const skew = computeWindSway(t, tree.x, tree.phase, tree.amp);
        ctx.save();
        ctx.translate(tree.x, tree.baseY);
        ctx.transform(1, 0, -skew, 1, 0, 0);
        ctx.rotate(skew * 0.16);
        ctx.drawImage(tree.sprite.canvas, -tree.sprite.pivotX, -tree.sprite.pivotY);
        ctx.restore();
      }

      for (let i = 0; i < boughs.length; i++) {
        const b = boughs[i];
        const angle =
          (Math.sin(t * 0.95 + b.phase) +
            Math.sin(t * 1.9 + b.phase * 1.5) * 0.35 +
            Math.sin(t * 3.1 + b.phase * 2.2) * 0.1) *
          b.amp;
        ctx.save();
        ctx.translate(b.startX, b.startY);
        ctx.rotate(angle);
        ctx.drawImage(b.canvas, -b.pivotX, -b.pivotY);
        ctx.restore();
      }

      // Organic dark hillside forest floor curving along bottom edge
      ctx.fillStyle = "#02050d";
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H - 155);
      ctx.bezierCurveTo(W * 0.28, H - 55, W * 0.72, H - 55, W, H - 155);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Close foreground fireflies drifting in front of the framing pine silhouettes
      drawFireflies(ctx, portalFireflies, t, glowSprites, "front");
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      renderFrame(0);
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let elapsedSec = 0;
    let lastTs = 0;

    const tick = (ts) => {
      if (!isVisible || !isPageVisible) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.1);
      lastTs = ts;
      elapsedSec += dt;

      // Skip painting while GSAP has hidden the zoomed-out forest portal past 28% scroll
      if (canvas.offsetParent !== null) {
        renderFrame(elapsedSec);
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && isPageVisible) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
      },
      { rootMargin: "120px" }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`w-full h-full object-cover pointer-events-none ${className}`}
    />
  );
};
