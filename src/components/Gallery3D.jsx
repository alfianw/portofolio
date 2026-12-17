import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
  useInView,
} from "framer-motion";
import { X } from "lucide-react";
import { galleryItemsData } from "../data/portfolioData";

const POINTER_SPRING = { stiffness: 60, damping: 25, mass: 0.5 };

function DepthCard({ card, progress, pointer, total, stage, onSelect }) {
  // Start every card strictly AFTER progress > 0.03 so ALL photos begin 100% hidden
  // ("dari hilang ke ada") and emerge cleanly one by one only once scrolled into Gallery!
  const windowSpan = 0.38;
  const start = 0.03 + (card.index / Math.max(1, total - 1)) * (1 - windowSpan - 0.04);
  const localProgress = useTransform(progress, [start, start + windowSpan], [0, 1]);

  const zStart = stage.isMobile ? -1250 : -1750;
  const zEnd = stage.isMobile ? 350 : 520;
  const z = useTransform(localProgress, [0, 1], [zStart, zEnd]);

  // Smooth fade-in from 0 -> 1 as card approaches, then fade-out past camera
  const opacity = useTransform(
    localProgress,
    [0, 0.22, 0.8, 0.98],
    [0, 1, 1, 0]
  );

  const pointerEvents = useTransform(localProgress, (v) =>
    v > 0.14 && v < 0.84 ? "auto" : "none"
  );

  // Skip GPU compositing for cards completely outside the active depth tunnel window
  const visibility = useTransform(localProgress, (v) =>
    v <= 0.005 || v >= 0.995 ? "hidden" : "visible"
  );

  const width = stage.isMobile
    ? Math.max(145, Math.min(195, 0.42 * stage.width))
    : Math.max(205, Math.min(290, 0.2 * stage.width));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const parallaxStrength = stage.isMobile ? 0 : 42;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([zVal, px, py]) =>
      `translate3d(calc(-50% + ${(baseX - px * parallaxStrength).toFixed(
        1
      )}px), calc(-50% + ${(baseY - py * parallaxStrength).toFixed(
        1
      )}px), ${zVal.toFixed(1)}px) rotateZ(${card.rotationZ}deg)`
  );

  return (
    <motion.div
      style={{
        width,
        transform,
        opacity,
        visibility,
        pointerEvents,
        zIndex: card.index + 1,
      }}
      className="absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none cursor-pointer"
    >
      <button
        type="button"
        onClick={() => onSelect(card.item)}
        className="group relative block h-full w-full overflow-hidden rounded-2xl bg-zinc-100 shadow-[0_10px_26px_rgba(15,23,42,0.16),0_2px_8px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_34px_rgba(15,23,42,0.22)] transition-shadow duration-300 text-left cursor-pointer focus:outline-none"
      >
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
          <img
            src={card.item.image}
            alt={card.item.title}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ objectPosition: card.item.position || "center center" }}
            className="h-full w-full object-cover"
          />
        </div>
        {card.item.title && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent flex items-end p-4 sm:p-5">
            <span className="text-xs sm:text-sm font-medium text-white drop-shadow-sm">
              {card.item.title}
            </span>
          </div>
        )}
      </button>
    </motion.div>
  );
}

const Gallery3D = () => {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, { margin: "250px" });
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const [stage, setStage] = useState({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const onResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      setStage((prev) => {
        if (Math.abs(nextW - prev.width) < 2 && Math.abs(nextH - prev.height) < 120) {
          return prev;
        }
        return {
          width: nextW,
          height: nextH,
          isMobile: nextW < 768,
        };
      });
    };
    setStage({
      width: window.innerWidth,
      height: window.innerHeight,
      isMobile: window.innerWidth < 768,
    });
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  // Golden-angle spiral 3D tunnel distribution for all 14 real photos
  const cards = useMemo(() => {
    return galleryItemsData.map((item, idx) => {
      const angle = 137.5 * idx * (Math.PI / 180);
      const radiusFactorX = 0.27 + (idx % 3) * 0.08;
      const radiusFactorY = 0.25 + (idx % 2) * 0.09;
      return {
        item,
        angleCos: Math.cos(angle),
        angleSin: Math.sin(angle),
        radiusFactorX,
        radiusFactorY,
        rotationZ: (idx % 2 === 0 ? 1 : -1) * (3 + (idx % 5) * 2),
        index: idx,
      };
    });
  }, []);

  // Starts strictly at ["start start"] -> progress = 0 (all photos hidden before entering Gallery!)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 28,
    restDelta: 0.0001,
  });

  const progress = useTransform(smoothScroll, [0, 1], [0, 1]);
  const cueOpacity = useTransform(smoothScroll, [0, 0.08], [1, 0]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, POINTER_SPRING);
  const smoothY = useSpring(rawY, POINTER_SPRING);

  useEffect(() => {
    if (!inView || reducedMotion || stage.isMobile) return;
    const onPointerMove = (e) => {
      rawX.set(2 * (e.clientX / window.innerWidth - 0.5));
      rawY.set(2 * (e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [inView, reducedMotion, stage.isMobile, rawX, rawY]);

  const pointer = useMemo(
    () => ({ x: smoothX, y: smoothY }),
    [smoothX, smoothY]
  );

  return (
    <section
      id="Gallery"
      ref={sectionRef}
      className="relative z-10 w-full bg-transparent select-none"
      style={{ height: "280svh" }}
    >
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-transparent text-zinc-900 flex items-center justify-center"
        style={{
          perspective: stage.isMobile ? "900px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute bottom-10 z-20 flex flex-col items-center gap-2 text-xs font-medium text-zinc-500"
        >
          <span className="uppercase tracking-[0.22em] text-[10px] font-semibold">
            Scroll for Gallery
          </span>
          <div className="h-5 w-px bg-zinc-300" />
        </motion.div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {cards.map((card) => (
            <DepthCard
              key={card.item.id}
              card={card}
              progress={progress}
              pointer={pointer}
              total={cards.length}
              stage={stage}
              onSelect={setSelectedPhoto}
            />
          ))}
        </div>
      </div>

      {/* Full-View Lightbox Modal when clicking any gallery photo */}
      {createPortal(
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              data-lenis-prevent
              className="fixed inset-0 z-[10000] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[88vh] flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close photo"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/15"
                />
                {selectedPhoto.title && (
                  <p className="mt-4 text-sm sm:text-base font-semibold text-white/95 text-center">
                    {selectedPhoto.title}
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Gallery3D;
