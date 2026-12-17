import React, { useEffect, useRef } from "react";

// Deterministic PRNG so the night sky layout is always balanced and artistic
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Normalized mountain silhouette matching hero-night-mountains.jpg (1920x1281)
// Slightly inset upward so twinkling/revolving stars softly dissolve behind the snow peaks
const MOUNTAIN_RIDGE = [
  [0.0, 0.708],
  [0.035, 0.68],
  [0.075, 0.635],
  [0.105, 0.595],
  [0.126, 0.568],
  [0.155, 0.59],
  [0.195, 0.618],
  [0.26, 0.578],
  [0.32, 0.552],
  [0.37, 0.548],
  [0.39, 0.552],
  [0.425, 0.522],
  [0.455, 0.494],
  [0.487, 0.47],
  [0.516, 0.51],
  [0.54, 0.55],
  [0.576, 0.578],
  [0.62, 0.554],
  [0.668, 0.522],
  [0.696, 0.555],
  [0.735, 0.585],
  [0.785, 0.61],
  [0.838, 0.628],
  [0.856, 0.625],
  [0.867, 0.586],
  [0.888, 0.594],
  [0.918, 0.548],
  [0.955, 0.485],
  [1.0, 0.422],
];

const STAR_COLORS = [
  { core: "#ffffff", glow: "rgba(255, 255, 255, 0.55)" },
  { core: "#dbeafe", glow: "rgba(147, 197, 253, 0.6)" },
  { core: "#e0e7ff", glow: "rgba(165, 180, 252, 0.58)" },
  { core: "#f3e8ff", glow: "rgba(216, 180, 254, 0.55)" },
  { core: "#fef3c7", glow: "rgba(253, 230, 138, 0.5)" },
];

const CelestialSkyCanvas = ({ className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Exact 1:1 intrinsic aspect ratio with hero-night-mountains.jpg (1920x1281)
    // Use half-scale on mobile (<768px) for 75% lighter GPU fill rate while staying razor-sharp
    const isMobile = window.innerWidth < 768;
    const scaleFactor = isMobile ? 0.5 : 1;
    const W = Math.round(1920 * scaleFactor);
    const H = Math.round(1281 * scaleFactor);
    canvas.width = W;
    canvas.height = H;

    // Pre-build soft mountain occlusion mask once so stars cleanly set behind peaks
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = W;
    maskCanvas.height = H;
    const mCtx = maskCanvas.getContext("2d");
    if (mCtx) {
      mCtx.save();
      mCtx.fillStyle = "#000000";
      mCtx.shadowColor = "#000000";
      mCtx.shadowBlur = 20 * scaleFactor;
      mCtx.beginPath();
      mCtx.moveTo(-30, H + 30);
      mCtx.lineTo(-30, MOUNTAIN_RIDGE[0][1] * H);
      for (const [nx, ny] of MOUNTAIN_RIDGE) {
        mCtx.lineTo(nx * W, ny * H);
      }
      mCtx.lineTo(W + 30, MOUNTAIN_RIDGE[MOUNTAIN_RIDGE.length - 1][1] * H);
      mCtx.lineTo(W + 30, H + 30);
      mCtx.closePath();
      mCtx.fill();
      mCtx.restore();
    }

    // Celestial pole placed below the horizon so the entire star dome rotates in a smooth
    // curved celestial arc across the sky (Earth rotation effect)
    const poleX = W * 0.5;
    const poleY = H * 1.48;
    const minR = H * 0.76;
    const maxR = Math.hypot(W * 0.52, poleY + 40 * scaleFactor);
    const TWO_PI = Math.PI * 2;
    const ROTATION_SPEED = 0.011; // rad/s: gentle, clearly visible celestial rotation

    const rng = createRng(772025);
    const STAR_COUNT = isMobile ? 650 : 1050;
    const stars = [];

    for (let i = 0; i < STAR_COUNT; i++) {
      // Area-weighted radius sampling so star density looks uniform across the dome
      const u = rng();
      const radius = Math.sqrt(minR * minR + u * (maxR * maxR - minR * minR));
      const baseAngle = rng() * TWO_PI;

      const tierRoll = rng();
      let size;
      let baseAlpha;
      let isHero = false;
      let hasGlow = false;

      if (tierRoll > 0.935) {
        // Bright hero stars with delicate diffraction cross glint
        size = (2.0 + rng() * 1.3) * (isMobile ? 0.72 : 1);
        baseAlpha = 0.78 + rng() * 0.22;
        isHero = true;
        hasGlow = true;
      } else if (tierRoll > 0.72) {
        // Medium twinkling stars
        size = (1.25 + rng() * 0.9) * (isMobile ? 0.72 : 1);
        baseAlpha = 0.58 + rng() * 0.34;
        hasGlow = true;
      } else {
        // Crisp distant pinpoint stars
        size = (0.65 + rng() * 0.75) * (isMobile ? 0.75 : 1);
        baseAlpha = 0.34 + rng() * 0.44;
      }

      const colorRoll = rng();
      const palette =
        colorRoll < 0.48
          ? STAR_COLORS[0]
          : colorRoll < 0.68
            ? STAR_COLORS[1]
            : colorRoll < 0.82
              ? STAR_COLORS[2]
              : colorRoll < 0.93
                ? STAR_COLORS[3]
                : STAR_COLORS[4];

      stars.push({
        radius,
        baseAngle,
        size,
        baseAlpha,
        isHero,
        hasGlow,
        palette,
        twinkleSpeed: 1.2 + rng() * 3.0,
        twinklePhase: rng() * TWO_PI,
        twinkleDepth: 0.35 + rng() * 0.58,
      });
    }

    // Subtle occasional shooting star
    let meteor = null;
    let nextMeteorAt = 3.2;

    const spawnMeteor = (nowSec) => {
      const startX = W * (0.18 + Math.random() * 0.52);
      const startY = H * (0.06 + Math.random() * 0.22);
      const angle = 0.42 + Math.random() * 0.35; // downward-right glide
      const distance = (260 + Math.random() * 240) * scaleFactor;
      const duration = 0.75 + Math.random() * 0.45;
      meteor = {
        startX,
        startY,
        vx: Math.cos(angle) * distance,
        vy: Math.sin(angle) * distance,
        startTime: nowSec,
        duration,
      };
      nextMeteorAt = nowSec + 6.0 + Math.random() * 5.5;
    };

    const drawFrame = (tSec) => {
      ctx.clearRect(0, 0, W, H);

      const angleOffset = tSec * ROTATION_SPEED;

      for (let i = 0; i < STAR_COUNT; i++) {
        const s = stars[i];
        // Normalize angle to [-PI, PI] for fast visibility culling
        let a = (s.baseAngle + angleOffset) % TWO_PI;
        if (a > Math.PI) a -= TWO_PI;

        // Only stars inside the visible upper sky cone need trig + drawing
        if (a < -2.38 || a > -0.76) continue;

        const x = poleX + Math.cos(a) * s.radius;
        const y = poleY + Math.sin(a) * s.radius;
        if (x < -16 || x > W + 16 || y < -16 || y > H * 0.72) continue;

        // Smooth organic twinkle (squared sine gives crisp bright sparkles + soft dim troughs)
        const wave = 0.5 + 0.5 * Math.sin(tSec * s.twinkleSpeed + s.twinklePhase);
        const sparkle = 1 - s.twinkleDepth + s.twinkleDepth * wave * wave;
        const alpha = s.baseAlpha * sparkle;
        if (alpha < 0.05) continue;

        // Soft halo on medium & bright stars
        if (s.hasGlow) {
          ctx.globalAlpha = alpha * 0.34;
          ctx.fillStyle = s.palette.glow;
          ctx.beginPath();
          ctx.arc(x, y, s.size * 2.5, 0, TWO_PI);
          ctx.fill();
        }

        // Crisp star core
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.palette.core;
        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, TWO_PI);
        ctx.fill();

        // Delicate 4-point diffraction glint on hero stars during bright twinkle peaks
        if (s.isHero && wave > 0.45) {
          const spikeLen = s.size * (3.2 + wave * 2.8);
          ctx.globalAlpha = alpha * (0.28 + wave * 0.42);
          ctx.strokeStyle = s.palette.core;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(x - spikeLen, y);
          ctx.lineTo(x + spikeLen, y);
          ctx.moveTo(x, y - spikeLen);
          ctx.lineTo(x, y + spikeLen);
          ctx.stroke();
        }
      }

      // Draw occasional delicate shooting star
      if (tSec >= nextMeteorAt) {
        spawnMeteor(tSec);
      }
      if (meteor) {
        const progress = (tSec - meteor.startTime) / meteor.duration;
        if (progress >= 1) {
          meteor = null;
        } else if (progress >= 0) {
          const ease = 1 - Math.pow(1 - progress, 2);
          const headX = meteor.startX + meteor.vx * ease;
          const headY = meteor.startY + meteor.vy * ease;
          const tailProgress = Math.max(0, ease - 0.32);
          const tailX = meteor.startX + meteor.vx * tailProgress;
          const tailY = meteor.startY + meteor.vy * tailProgress;
          const fade = Math.sin(progress * Math.PI);

          const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
          grad.addColorStop(0, "rgba(255, 255, 255, 0)");
          grad.addColorStop(0.7, `rgba(191, 219, 254, ${0.42 * fade})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${0.92 * fade})`);

          ctx.save();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(headX, headY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
          ctx.beginPath();
          ctx.arc(headX, headY, 2.2, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }
      }

      // Clip away stars behind the alpine mountain silhouette with feathered edges
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "destination-out";
      ctx.drawImage(maskCanvas, 0, 0);
      ctx.restore();
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      drawFrame(0);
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

      drawFrame(elapsedSec);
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full object-cover pointer-events-none mix-blend-screen ${className}`}
      style={{ objectPosition: "center 54%" }}
    />
  );
};

export default CelestialSkyCanvas;
