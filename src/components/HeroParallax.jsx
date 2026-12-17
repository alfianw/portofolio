import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Typewriter } from "react-simple-typewriter";
import { ChevronDown } from "lucide-react";
import { profileData } from "../data/portfolioData";
import {
  ForegroundTreelineCanvas,
  ForestPortalCanvas,
} from "./RealisticForestCanvas";
import CelestialSkyCanvas from "./CelestialSkyCanvas";
import heroNightMountains from "../assets/hero-night-mountains.jpg";
import cloudImg from "../assets/cloud.png";

gsap.registerPlugin(ScrollTrigger);

const HeroParallax = () => {
  const sectionRef = useRef(null);
  const visualsRef = useRef(null);
  const mountainSceneRef = useRef(null);
  const mistLayerRef = useRef(null);
  const titleLayerRef = useRef(null);
  const foregroundRidgeRef = useRef(null);
  const canopyPortalRef = useRef(null);
  const scrollHintRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Use native 120Hz hardware touch momentum on mobile touch devices;
    // attach Lenis smoothWheel only on fine-pointer (mouse/trackpad) devices.
    const isTouchPrimary =
      window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(pointer: fine)").matches;

    let lenis = null;
    let rafTick = null;

    if (!isTouchPrimary) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        prevent: (node) =>
          Boolean(node?.closest?.("[data-lenis-prevent]")) ||
          Boolean(node?.closest?.(".custom-scrollbar")) ||
          Boolean(node?.closest?.(".no-scrollbar")),
      });

      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      rafTick = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafTick);
      gsap.ticker.lagSmoothing(0);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(canopyPortalRef.current, { display: "none" });
        return;
      }

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isMobile } = context.conditions;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: isMobile ? 0.12 : 1,
            },
          });

          // STAGE 1 (0% -> 28%): Dramatic "Masuk ke Dalam" Realistic Forest Portal Zoom
          tl.to(
            canopyPortalRef.current,
            {
              scale: isMobile ? 4.0 : 5.0,
              opacity: 0,
              ease: "power2.in",
              duration: 0.28,
            },
            0
          );
          tl.set(canopyPortalRef.current, { display: "none" }, 0.28);

          tl.to(
            scrollHintRef.current,
            {
              opacity: 0,
              y: -16,
              ease: "power1.out",
              duration: 0.14,
            },
            0
          );

          // Title starts cleanly framed at 0% and gently scales forward as you fly through the trees
          tl.fromTo(
            titleLayerRef.current,
            { scale: 0.94, y: 0 },
            {
              scale: 1.03,
              y: isMobile ? -6 : -10,
              ease: "power2.out",
              duration: 0.28,
            },
            0
          );

          // STAGE 2 (0% -> 100%): Seamless Multi-Layer Depth Parallax
          // Layer 1: Full Uncut Snow-Capped Alpine Mountain & Milky Way pushes forward smoothly
          tl.to(
            mountainSceneRef.current,
            {
              yPercent: isMobile ? -10 : -16,
              scale: isMobile ? 1.12 : 1.18,
              ease: "none",
              duration: 1,
            },
            0
          );

          // Layer 2: Soft atmospheric valley mist drifts slightly faster
          tl.to(
            mistLayerRef.current,
            {
              yPercent: isMobile ? -18 : -28,
              xPercent: isMobile ? 3 : 6,
              opacity: 0.24,
              ease: "none",
              duration: 1,
            },
            0
          );

          // Layer 3: Name & Role glides gently upward without colliding with top navbar
          tl.to(
            titleLayerRef.current,
            {
              yPercent: isMobile ? -14 : -22,
              ease: "none",
              duration: 0.72,
            },
            0.28
          );

          // Graceful fade out well before reaching navbar edge
          tl.to(
            titleLayerRef.current,
            {
              opacity: 0,
              ease: "power1.in",
              duration: 0.2,
            },
            0.64
          );

          // Layer 4: Organic Multi-Depth Pine Forest Treeline sweeps upward fastest in front!
          tl.to(
            foregroundRidgeRef.current,
            {
              yPercent: isMobile ? -30 : -44,
              scale: 1.12,
              ease: "none",
              duration: 0.82,
            },
            0.18
          );
        }
      );

      // Hide sticky visuals once scrolled completely past hero
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (visualsRef.current) {
            visualsRef.current.style.visibility = self.isActive
              ? "visible"
              : "hidden";
          }
        },
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
      if (rafTick) gsap.ticker.remove(rafTick);
      if (lenis) {
        lenis.destroy();
        if (window.lenis === lenis) {
          window.lenis = null;
        }
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="Home"
      className="parallax relative w-full h-[200svh] md:h-[235vh] bg-[#030712]"
    >
      <div
        ref={visualsRef}
        className="parallax__visuals sticky top-0 w-full h-[100svh] overflow-clip select-none"
      >
        <div className="parallax__layers absolute inset-0 w-full h-full overflow-clip">
          {/* LAYER 1: Full, Uncut Photorealistic Snow-Capped Alpine Mountain & Milky Way */}
          <div
            ref={mountainSceneRef}
            data-parallax-layer="1"
            className="absolute inset-0 w-full h-full will-change-transform z-[0]"
            style={{ transformOrigin: "center 55%" }}
          >
            <img
              src={heroNightMountains}
              alt="Starry Milky Way over snow-capped alpine mountains"
              className="w-full h-full object-cover brightness-[0.92] contrast-[1.08]"
              style={{ objectPosition: "center 54%" }}
              loading="eager"
              decoding="async"
            />
            <CelestialSkyCanvas />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(3,7,18,0.48) 0%, rgba(7,14,34,0.16) 38%, rgba(3,7,18,0.28) 72%, #030712 100%)",
              }}
            />
          </div>

          {/* LAYER 2: Atmospheric Valley Mist */}
          <div
            ref={mistLayerRef}
            data-parallax-layer="2"
            className="absolute inset-0 w-full h-full will-change-transform z-[10] pointer-events-none opacity-8 sm:opacity-15"
          >
            <img
              src={cloudImg}
              alt=""
              aria-hidden="true"
              className="absolute bottom-[14%] left-[-6%] w-[75%] sm:w-[48%] mix-blend-screen"
            />
            <img
              src={cloudImg}
              alt=""
              aria-hidden="true"
              className="absolute bottom-[18%] right-[-8%] w-[70%] sm:w-[46%] mix-blend-screen scale-x-[-1]"
            />
          </div>

          {/* LAYER 3: Balanced, Crisp Name & Role */}
          <div
            ref={titleLayerRef}
            data-parallax-layer="3"
            className="parallax__layer-title absolute inset-0 flex flex-col items-center justify-center z-[20] pointer-events-none px-5 select-none will-change-[transform,opacity]"
            style={{ transformOrigin: "center center" }}
          >
            <div className="w-full max-w-4xl mx-auto text-center translate-y-2 sm:translate-y-0">
              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-blue-200/95 mb-2 sm:mb-2.5 drop-shadow-[0_2px_12px_rgba(3,7,18,0.95)]">
                Welcome to My Portfolio
              </p>

              <h1
                className="parallax__title text-[clamp(1.45rem,4.4vw,2.2rem)] sm:text-4xl md:text-5xl lg:text-[3.4rem] xl:text-[3.9rem] font-black tracking-tight text-white uppercase leading-[1.08] select-none drop-shadow-[0_8px_28px_rgba(3,7,18,0.95)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="block">MUHAMAD ALFIAN</span>
                <span className="block mt-0.5 bg-gradient-to-b from-white via-blue-50 to-blue-200 bg-clip-text text-transparent">
                  WIDJAYA
                </span>
              </h1>

              <div className="mt-3 sm:mt-4 text-xs sm:text-base md:text-lg font-medium text-slate-100 h-6 drop-shadow-[0_4px_16px_rgba(3,7,18,0.98)]">
                I&apos;m a{" "}
                <span className="text-[#60a5fa] font-bold">
                  <Typewriter
                    words={profileData.roles}
                    loop={true}
                    cursor
                    cursorStyle="_"
                    typeSpeed={65}
                    deleteSpeed={42}
                    delaySpeed={1250}
                  />
                </span>
              </div>
            </div>
          </div>

          {/* LAYER 4: Realistic Organic Multi-Depth Conifer Treeline Foreground */}
          <div
            ref={foregroundRidgeRef}
            data-parallax-layer="4"
            className="absolute inset-x-0 bottom-0 h-[46%] will-change-transform z-[30] pointer-events-none"
            style={{ transformOrigin: "center bottom" }}
          >
            <ForegroundTreelineCanvas />
            <div className="absolute inset-x-0 top-full h-[68vh] bg-[#030712]" />
          </div>

          {/* LAYER 5: Realistic Out-of-Focus Pine Forest Canopy Portal ("Masuk ke Dalam"!) */}
          <div
            ref={canopyPortalRef}
            className="absolute inset-0 w-full h-full will-change-transform z-[40] pointer-events-none"
            style={{ transformOrigin: "center 46%" }}
          >
            <ForestPortalCanvas />
          </div>

          {/* Subtle Scroll Indicator */}
          <div
            ref={scrollHintRef}
            className="absolute bottom-7 left-1/2 -translate-x-1/2 z-[45] flex flex-col items-center gap-1 text-white/80 pointer-events-none"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold drop-shadow">
              Scroll to dive in
            </span>
            <ChevronDown className="w-4 h-4 text-blue-400 animate-bounce" />
          </div>

          {/* Seamless bottom fade into #030712 About section */}
          <div className="parallax__fade absolute inset-x-0 bottom-0 h-24 md:h-36 bg-gradient-to-t from-[#030712] via-[#030712]/90 to-transparent pointer-events-none z-[35]" />
        </div>
      </div>
    </section>
  );
};

export default HeroParallax;
