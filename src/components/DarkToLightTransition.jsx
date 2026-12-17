import React, { useEffect, useRef, useState } from "react";
import TopographicBackground from "./TopographicBackground";

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

const WORD = "PORTFOLIO";
const FONT_FAMILY = '"Arial Black", "Arial", sans-serif';
const FONT_SIZE = 100;

// Computes the deepest solid-white pixel strictly inside letter "F"
function findSolidPointInLetterF(word, fontFamily) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.font = `900 ${FONT_SIZE}px ${fontFamily}`;
  ctx.fontKerning = "none";
  const m = ctx.measureText(word);

  const left = Math.ceil(m.actualBoundingBoxLeft || 0);
  const right = Math.ceil(m.actualBoundingBoxRight || m.width || 600);
  const ascent = Math.ceil(m.actualBoundingBoxAscent || 76);
  const descent = Math.ceil(m.actualBoundingBoxDescent || 16);

  const pad = 8;
  const cw = left + right + pad * 2;
  const ch = ascent + descent + pad * 2;
  if (cw <= 0 || ch <= 0) return null;

  canvas.width = cw;
  canvas.height = ch;

  ctx.clearRect(0, 0, cw, ch);
  ctx.font = `900 ${FONT_SIZE}px ${fontFamily}`;
  ctx.fontKerning = "none";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  const originX = pad + left;
  const originY = pad + ascent;
  ctx.fillText(word, originX, originY);

  const { data } = ctx.getImageData(0, 0, cw, ch);

  const dist = new Float32Array(cw * ch);
  for (let i = 0; i < cw * ch; i++) {
    dist[i] = data[i * 4 + 3] >= 200 ? 1e4 : 0;
  }

  for (let y = 1; y < ch - 1; y++) {
    const row = y * cw;
    for (let x = 1; x < cw - 1; x++) {
      const idx = row + x;
      if (dist[idx] === 0) continue;
      dist[idx] = Math.min(
        dist[idx],
        dist[idx - 1] + 1,
        dist[idx - cw] + 1,
        dist[idx - cw - 1] + 1.414,
        dist[idx - cw + 1] + 1.414
      );
    }
  }

  // Locate exact horizontal span of letter "F" dynamically
  const fIndex = Math.max(0, word.indexOf("F"));
  const beforeF = ctx.measureText(word.slice(0, fIndex)).width;
  const fWidth = ctx.measureText("F").width;
  const minX = Math.max(1, Math.floor(originX + beforeF));
  const maxX = Math.min(cw - 2, Math.ceil(originX + beforeF + fWidth));

  let bestRadius = 0;
  let bestX = (minX + maxX) / 2;
  let bestY = ch / 2;

  for (let y = ch - 2; y >= 1; y--) {
    const row = y * cw;
    for (let x = cw - 2; x >= 1; x--) {
      const idx = row + x;
      if (dist[idx] === 0) continue;
      const d = Math.min(
        dist[idx],
        dist[idx + 1] + 1,
        dist[idx + cw] + 1,
        dist[idx + cw + 1] + 1.414,
        dist[idx + cw - 1] + 1.414
      );
      dist[idx] = d;

      if (x >= minX && x <= maxX && d > bestRadius) {
        bestRadius = d;
        bestX = x;
        bestY = y;
      }
    }
  }

  return {
    wordCenterX: (right - left) / 2,
    wordCenterY: (descent - ascent) / 2,
    wordWidth: left + right,
    wordHeight: ascent + descent,
    focusX: bestX - originX,
    focusY: bestY - originY,
    radius: Math.max(8, bestRadius),
  };
}

const DarkToLightTransition = ({ children }) => {
  const portalRef = useRef(null);
  const svgRef = useRef(null);
  const groupRef = useRef(null);
  const whiteVeilRef = useRef(null);
  const lightTopoRef = useRef(null);
  const [darkPaused, setDarkPaused] = useState(false);

  useEffect(() => {
    const portal = portalRef.current;
    const svg = svgRef.current;
    const group = groupRef.current;
    if (!portal || !svg || !group) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let geom = null;
    let baseScale = 1;
    let maxScale = 58;

    const measure = (force = false) => {
      const nextVw = window.innerWidth;
      const nextVh = window.innerHeight;
      // Ignore small mobile browser URL-bar height shifts mid-scroll to prevent visual jumps
      if (!force && geom && Math.abs(nextVw - vw) < 2 && Math.abs(nextVh - vh) < 120) {
        return;
      }
      vw = nextVw;
      vh = nextVh;
      svg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);

      geom = findSolidPointInLetterF(WORD, FONT_FAMILY);
      if (!geom) return;

      // Clean, proportional starting size
      const maxWidth = vw < 640 ? vw * 0.82 : Math.min(vw * 0.58, 820);
      const maxHeight = vh * 0.21;
      baseScale = Math.min(maxWidth / geom.wordWidth, maxHeight / geom.wordHeight);

      // Keep scale safely under Chromium's Skia GPU text-clipping ceiling (<= 72x)
      // while still expanding solid white of "F" across the entire viewport!
      const viewportDiag = Math.hypot(vw, vh);
      const needed = (viewportDiag / (1.3 * geom.radius)) * 1.15;
      maxScale = Math.min(72, Math.max(baseScale * 34, needed));
    };

    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastTs = 0;

    const getScrollProgress = () => {
      const rect = portal.getBoundingClientRect();
      const scrollRange = Math.max(1, portal.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / scrollRange);
    };

    const applyProgress = (progress) => {
      if (!geom) return;

      portal.dataset.gpProgress = progress.toFixed(3);
      setDarkPaused((prev) => {
        const next = progress >= 0.82;
        return prev !== next ? next : prev;
      });

      if (prefersReducedMotion) {
        group.setAttribute(
          "transform",
          `translate(${vw / 2} ${vh / 2}) scale(${baseScale}) translate(${-geom.wordCenterX} ${-geom.wordCenterY})`
        );
        if (whiteVeilRef.current) {
          whiteVeilRef.current.style.opacity = progress >= 0.5 ? "1" : "0";
        }
        return;
      }

      // Stage 1 (0% -> 76%): Smooth zoom into letter "F" while rotating gently clockwise to the RIGHT (+5 deg)
      const zoomT = clamp01(progress / 0.76);
      const eased = Math.pow(zoomT, 1.35);

      const scale = Math.exp(
        Math.log(baseScale) + Math.log(maxScale / baseScale) * eased
      );

      // Perspective-correct pan from word center straight into solid white interior of "F"
      const panT =
        maxScale === baseScale
          ? 0
          : (1 / scale - 1 / baseScale) / (1 / maxScale - 1 / baseScale);

      const cx = geom.wordCenterX + (geom.focusX - geom.wordCenterX) * panT;
      const cy = geom.wordCenterY + (geom.focusY - geom.wordCenterY) * panT;

      // Gentle clockwise tilt to the right (+5 deg), returning cleanly to 0 deg as "F" fills screen
      const rot = 5 * Math.sin(zoomT * Math.PI);

      group.setAttribute(
        "transform",
        `translate(${(vw / 2).toFixed(2)} ${(vh / 2).toFixed(2)}) scale(${scale.toFixed(
          4
        )}) rotate(${rot.toFixed(3)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`
      );

      // Stage 2 (68% -> 80%): Pure #fafafa veil guarantees 100% solid white across all 4 corners
      if (whiteVeilRef.current) {
        const whiteOpacity = smoothstep(0.68, 0.8, progress);
        whiteVeilRef.current.style.opacity = whiteOpacity.toFixed(3);
      }

      // Stage 3 (84% -> 96%): Only AFTER screen is 100% pure white, reveal light topographic lines!
      if (lightTopoRef.current) {
        const topoOpacity = smoothstep(0.84, 0.96, progress);
        lightTopoRef.current.style.opacity = topoOpacity.toFixed(3);
      }
    };

    const tick = (ts) => {
      rafId = 0;
      targetProgress = getScrollProgress();
      const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
      lastTs = ts;

      // Exponential smoothing makes mobile touch scrolling glide as smoothly as desktop Lenis
      const diff = targetProgress - currentProgress;
      if (prefersReducedMotion || Math.abs(diff) < 0.0006) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        lastTs = 0;
      } else {
        const factor = 1 - Math.exp(-18 * dt);
        currentProgress += diff * factor;
        applyProgress(currentProgress);
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      measure(false);
      targetProgress = getScrollProgress();
      currentProgress = targetProgress;
      applyProgress(currentProgress);
    };

    const schedule = () => {
      targetProgress = getScrollProgress();
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    measure(true);
    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measure(true);
        targetProgress = getScrollProgress();
        currentProgress = targetProgress;
        applyProgress(currentProgress);
      });
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative w-full">
      {/* Glyph Portal: Zoom + gentle right rotation into letter "F" -> 100% full white -> next section */}
      <div
        id="Portfolio"
        ref={portalRef}
        data-gp-progress="0"
        className="relative w-full h-[160svh] bg-[#030712] overflow-x-clip"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#030712]">
          {/* Dark Topographic Backdrop */}
          <div className="absolute inset-0 pointer-events-none">
            <TopographicBackground
              className="h-full w-full bg-[#030712]"
              lineColor="#64748b"
              lineOpacity={0.38}
              levels={12}
              speed={0.45}
              paused={darkPaused}
            />
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#030712] via-[#030712]/90 to-transparent pointer-events-none" />
          </div>

          {/* Safe-scaled SVG Glyph Camera */}
          <svg
            ref={svgRef}
            className="relative z-10 block w-full h-full select-none pointer-events-none"
            aria-label="Portfolio"
          >
            <g ref={groupRef}>
              <text
                x="0"
                y="0"
                fill="#fafafa"
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: `${FONT_SIZE}px`,
                  fontKerning: "none",
                }}
              >
                {WORD}
              </text>
            </g>
          </svg>

          {/* 100% Pure White lock once letter "F" fills the screen */}
          <div
            ref={whiteVeilRef}
            className="pointer-events-none absolute inset-0 z-20 bg-[#fafafa]"
            style={{ opacity: 0 }}
          />

          {/* Light topographic canvas fades in smoothly ONLY after full pure white */}
          <div
            ref={lightTopoRef}
            className="pointer-events-none absolute inset-0 z-30"
            style={{ opacity: 0 }}
          >
            <TopographicBackground
              className="h-full w-full bg-transparent"
              lineColor="#a1a1aa"
              lineOpacity={0.55}
              levels={14}
              speed={0.8}
              paused={!darkPaused}
            />
          </div>
        </div>
      </div>

      {/* Light Zone with Sticky Animated Light Topographic Contour Background */}
      <div className="relative w-full bg-[#fafafa] text-zinc-900">
        <div
          className="pointer-events-none absolute inset-0 overflow-clip z-0"
          aria-hidden="true"
        >
          <div className="sticky top-0 h-[100svh] w-full">
            <TopographicBackground
              className="h-full w-full bg-[#fafafa]"
              lineColor="#a1a1aa"
              lineOpacity={0.55}
              levels={14}
              speed={0.8}
            />
          </div>
        </div>

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
};

export default DarkToLightTransition;
