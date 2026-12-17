import React, { useEffect, useRef } from "react";

// Fast deterministic 2D gradient noise for smooth animated topographic contours
const PERM = new Uint8Array(512);
(() => {
  const p = Array.from({ length: 256 }, (_, i) => i);
  let seed = 1013;
  for (let i = 255; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
})();

const GRADS = [
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + t * (b - a);
}

function noise2D(x, y) {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);
  const u = fade(xf);
  const v = fade(yf);

  const aa = PERM[PERM[X] + Y] & 7;
  const ab = PERM[PERM[X] + Y + 1] & 7;
  const ba = PERM[PERM[X + 1] + Y] & 7;
  const bb = PERM[PERM[X + 1] + Y + 1] & 7;

  const x1 = lerp(
    GRADS[aa][0] * xf + GRADS[aa][1] * yf,
    GRADS[ba][0] * (xf - 1) + GRADS[ba][1] * yf,
    u
  );
  const x2 = lerp(
    GRADS[ab][0] * xf + GRADS[ab][1] * (yf - 1),
    GRADS[bb][0] * (xf - 1) + GRADS[bb][1] * (yf - 1),
    u
  );

  return lerp(x1, x2, v);
}

function fbm(x, y, t) {
  return (
    0.65 * noise2D(x + t * 0.14, y - t * 0.1) +
    0.35 * noise2D(x * 2.05 - t * 0.08, y * 2.05 + t * 0.11)
  );
}

const TopographicBackground = ({
  className = "",
  lineColor = "#64748b",
  lineOpacity = 0.35,
  levels = 12,
  speed = 0.45,
  paused = false,
}) => {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cell = 24;
    let isMobileViewport = window.innerWidth < 768;
    let field = new Float32Array(0);
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      isMobileViewport = window.innerWidth < 768;
      const dpr = isMobileViewport ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.floor(rect.width));
      const nextH = Math.max(1, Math.floor(rect.height));
      // Ignore small mobile browser URL-bar height shifts to prevent mid-scroll canvas reset
      if (width > 0 && Math.abs(nextW - width) < 2 && Math.abs(nextH - height) < 120) {
        return;
      }
      width = nextW;
      height = nextH;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cell = isMobileViewport ? 34 : 24;
      cols = Math.ceil(width / cell) + 2;
      rows = Math.ceil(height / cell) + 2;
      field = new Float32Array(cols * rows);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let time = 0;
    let lastTs = performance.now();
    let lastPaintTs = 0;

    const drawFrame = (ts) => {
      if (!isVisible || !isPageVisible) {
        rafId = 0;
        lastTs = ts;
        return;
      }

      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      // Throttle slow-moving contour repaints on mobile to ~30fps for buttery touch scrolling
      const minInterval = isMobileViewport ? 33 : 0;
      const shouldPaint = !pausedRef.current && ts - lastPaintTs >= minInterval;

      if (!pausedRef.current && !prefersReducedMotion) {
        time += dt * speed;
      }

      if (shouldPaint) {
        lastPaintTs = ts;
        ctx.clearRect(0, 0, width, height);

        const scaleX = 0.0026;
        const scaleY = 0.0026;

        for (let r = 0; r < rows; r++) {
          const wy = r * cell * scaleY;
          const rowOff = r * cols;
          for (let c = 0; c < cols; c++) {
            field[rowOff + c] = fbm(c * cell * scaleX, wy, time);
          }
        }

        ctx.strokeStyle = lineColor;
        ctx.globalAlpha = lineOpacity;
        ctx.lineWidth = 1;
        ctx.beginPath();

        // Marching squares contour extraction
        for (let l = 0; l < levels; l++) {
          const thr = -0.62 + (l / Math.max(1, levels - 1)) * 1.24;

          for (let r = 0; r < rows - 1; r++) {
            const row0 = r * cols;
            const row1 = row0 + cols;
            const y0 = r * cell;
            const y1 = y0 + cell;

            for (let c = 0; c < cols - 1; c++) {
              const v0 = field[row0 + c];
              const v1 = field[row0 + c + 1];
              const v2 = field[row1 + c + 1];
              const v3 = field[row1 + c];

              let mask = 0;
              if (v0 >= thr) mask |= 1;
              if (v1 >= thr) mask |= 2;
              if (v2 >= thr) mask |= 4;
              if (v3 >= thr) mask |= 8;
              if (mask === 0 || mask === 15) continue;

              const x0 = c * cell;
              const x1 = x0 + cell;

              const interp = (a, b) => {
                const d = b - a;
                return Math.abs(d) < 1e-5 ? 0.5 : (thr - a) / d;
              };

              const topX = x0 + interp(v0, v1) * cell;
              const rightY = y0 + interp(v1, v2) * cell;
              const botX = x0 + interp(v3, v2) * cell;
              const leftY = y0 + interp(v0, v3) * cell;

              const seg = (ax, ay, bx, by) => {
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
              };

              switch (mask) {
                case 1:
                case 14:
                  seg(x0, leftY, topX, y0);
                  break;
                case 2:
                case 13:
                  seg(topX, y0, x1, rightY);
                  break;
                case 3:
                case 12:
                  seg(x0, leftY, x1, rightY);
                  break;
                case 4:
                case 11:
                  seg(x1, rightY, botX, y1);
                  break;
                case 5:
                  seg(x0, leftY, topX, y0);
                  seg(x1, rightY, botX, y1);
                  break;
                case 6:
                case 9:
                  seg(topX, y0, botX, y1);
                  break;
                case 7:
                case 8:
                  seg(x0, leftY, botX, y1);
                  break;
                case 10:
                  seg(topX, y0, x1, rightY);
                  seg(x0, leftY, botX, y1);
                  break;
                default:
                  break;
              }
            }
          }
        }
        ctx.stroke();
      }

      if (!prefersReducedMotion && isVisible && isPageVisible) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && isPageVisible) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
      },
      { rootMargin: "150px" }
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
      window.removeEventListener("resize", resize);
    };
  }, [lineColor, lineOpacity, levels, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block pointer-events-none ${className}`}
    />
  );
};

export default TopographicBackground;
