import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", url: "#Home" },
  { name: "About", url: "#About" },
  { name: "Portfolio", url: "#Portofolio" },
  { name: "Contact", url: "#Contact" },
];

const AnimeNavBar = () => {
  const [mounted, setMounted] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [activeTab, setActiveTab] = useState("Home");
  const [isLightTheme, setIsLightTheme] = useState(false);
  const manualScrollRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateState = () => {
      rafId = 0;

      // Exact light-mode detection matching reference
      const gallery = document.getElementById("Portofolio-Gallery");
      const portal = document.getElementById("Portofolio");
      let light = false;
      if (gallery) {
        const rect = gallery.getBoundingClientRect();
        const gpProgress = portal
          ? parseFloat(portal.dataset.gpProgress || "0")
          : 0;
        light = gpProgress >= 0.72 || rect.top <= 120;
      }
      setIsLightTheme((prev) => (prev !== light ? light : prev));

      if (manualScrollRef.current) return;

      const threshold = 0.38 * window.innerHeight;
      let current = navItems[0].name;
      for (const item of navItems) {
        const el = document.querySelector(item.url);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.name;
        }
      }
      setActiveTab((prev) => (prev !== current ? current : prev));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateState);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    updateState();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const handleNavClick = (e, url, name) => {
    e.preventDefault();
    const target = document.querySelector(url);
    if (!target) return;

    manualScrollRef.current = true;
    setActiveTab(name);

    const offset = url === "#Portofolio" || url === "#Home" ? 0 : 60;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - offset
    );

    if (window.lenis) {
      window.lenis.scrollTo(top, { duration: 0.9 });
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }

    window.setTimeout(() => {
      manualScrollRef.current = false;
    }, 1000);
  };

  if (!mounted) return null;

  return (
    <div className="fixed top-3 md:top-5 left-0 right-0 z-[9999] pointer-events-none">
      <div className="flex justify-center pt-7 md:pt-6 px-3">
        <motion.div
          className={`pointer-events-auto flex items-center gap-1 sm:gap-2.5 py-1.5 sm:py-2 px-2 sm:px-2.5 rounded-full relative backdrop-blur-[4px] transition-[background-color,box-shadow] duration-300 ${
            isLightTheme
              ? "bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_rgba(15,23,42,0.10),0_2px_8px_rgba(15,23,42,0.05)]"
              : "bg-slate-950/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.20),0_8px_24px_rgba(0,0,0,0.22)]"
          }`}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.name;
            const isHovered = hoveredTab === item.name;

            return (
              <a
                key={item.name}
                href={item.url}
                onClick={(e) => handleNavClick(e, item.url, item.name)}
                onMouseEnter={() => setHoveredTab(item.name)}
                onMouseLeave={() => setHoveredTab(null)}
                className={`relative cursor-pointer text-xs md:text-sm font-semibold px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap select-none ${
                  isActive
                    ? "text-white"
                    : isLightTheme
                      ? "text-zinc-800 hover:text-zinc-950"
                      : "text-white/95 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 rounded-full -z-10 bg-[#2c67ed] shadow-[0_6px_16px_rgba(44,103,237,0.32)]"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                )}

                <span className="relative z-10">{item.name}</span>

                <AnimatePresence>
                  {isHovered && !isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isLightTheme ? "bg-zinc-900/[0.06]" : "bg-white/15"
                      }`}
                    />
                  )}
                </AnimatePresence>

                {/* Exact cute mascot perched above active tab */}
                {isActive && (
                  <motion.div
                    layoutId="anime-mascot"
                    className="absolute -top-10 sm:-top-11 md:-top-12 left-1/2 -translate-x-1/2 pointer-events-none"
                    style={{
                      filter: "drop-shadow(0 3px 6px rgba(15, 23, 42, 0.18))",
                    }}
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <div className="relative w-12 h-12 scale-[0.82] sm:scale-90 md:scale-100 origin-bottom">
                      <motion.div
                        className="absolute w-10 h-10 bg-white rounded-full left-1/2 -translate-x-1/2"
                        animate={
                          hoveredTab
                            ? {
                                scale: [1, 1.1, 1],
                                rotate: [0, -5, 5, 0],
                                transition: { duration: 0.5, ease: "easeInOut" },
                              }
                            : {
                                y: [0, -3, 0],
                                transition: {
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                },
                              }
                        }
                      >
                        <motion.div
                          className="absolute w-2 h-2 bg-black rounded-full"
                          style={{ left: "25%", top: "40%" }}
                          animate={
                            hoveredTab
                              ? {
                                  scaleY: [1, 0.2, 1],
                                  transition: {
                                    duration: 0.2,
                                    times: [0, 0.5, 1],
                                  },
                                }
                              : {}
                          }
                        />
                        <motion.div
                          className="absolute w-2 h-2 bg-black rounded-full"
                          style={{ right: "25%", top: "40%" }}
                          animate={
                            hoveredTab
                              ? {
                                  scaleY: [1, 0.2, 1],
                                  transition: {
                                    duration: 0.2,
                                    times: [0, 0.5, 1],
                                  },
                                }
                              : {}
                          }
                        />
                        <motion.div
                          className="absolute w-2 h-1.5 bg-pink-300 rounded-full"
                          style={{ left: "15%", top: "55%" }}
                          animate={{ opacity: hoveredTab ? 0.8 : 0.6 }}
                        />
                        <motion.div
                          className="absolute w-2 h-1.5 bg-pink-300 rounded-full"
                          style={{ right: "15%", top: "55%" }}
                          animate={{ opacity: hoveredTab ? 0.8 : 0.6 }}
                        />
                        <motion.div
                          className="absolute w-4 h-2 border-b-2 border-black rounded-full"
                          style={{ left: "30%", top: "60%" }}
                          animate={
                            hoveredTab
                              ? { scaleY: 1.5, y: -1 }
                              : { scaleY: 1, y: 0 }
                          }
                        />
                      </motion.div>

                      <motion.div
                        className="absolute -bottom-1 left-1/2 w-4 h-4 -translate-x-1/2"
                        animate={
                          hoveredTab
                            ? {
                                y: [0, -4, 0],
                                transition: {
                                  duration: 0.3,
                                  repeat: Infinity,
                                  repeatType: "reverse",
                                },
                              }
                            : {
                                y: [0, 2, 0],
                                transition: {
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                  delay: 0.5,
                                },
                              }
                        }
                      >
                        <div className="w-full h-full bg-white rotate-45 transform origin-center" />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </a>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default AnimeNavBar;
