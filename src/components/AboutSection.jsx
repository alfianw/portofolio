import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { FileText, Code2, ChevronDown } from "lucide-react";
import TopographicBackground from "./TopographicBackground";
import GlassFolder from "./GlassFolder";
import {
  profileData,
  educationData,
  experiencesData,
  projectsData,
  skillsData,
} from "../data/portfolioData";
import alfianPhoto from "../assets/alfian-cutout.png";
import ironmanPhoto from "../assets/ironman-cutout.png";

// Exact reference partial cursor-spotlight reveal (Alfian -> Iron Man under cursor only!)
const IronManSpotlightPortrait = React.memo(() => {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const containerRef = useRef(null);

  const mouseX = useMotionValue(200);
  const mouseY = useMotionValue(200);
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Complementary dual circular reveal masks:
  // Iron Man reveals smoothly inside the spotlight while Alfian fades out cleanly underneath.
  const ironMask = useMotionTemplate`radial-gradient(circle 145px at ${springX}px ${springY}px, black 64%, transparent 100%)`;
  const alfianMask = useMotionTemplate`radial-gradient(circle 158px at ${springX}px ${springY}px, transparent 68%, black 100%)`;

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(hover: none)").matches);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setIsHovering(false);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);
      springX.jump(x);
      springY.jump(y);
      setIsHovering(true);
    },
    [mouseX, mouseY, springX, springY]
  );

  const handleMouseMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  // Support touch dragging on mobile devices too
  const handleTouchMove = useCallback(
    (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      const rect = e.currentTarget.getBoundingClientRect();
      setIsHovering(true);
      mouseX.set(touch.clientX - rect.left);
      mouseY.set(touch.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  return (
    <div
      ref={containerRef}
      className="flex justify-center items-center w-full max-w-md mx-auto lg:max-w-none"
    >
      <div className="relative group flex-shrink-0">
        {/* Subtle atmospheric blue/red halo behind portrait */}
        <div
          className="pointer-events-none absolute -inset-4 rounded-full blur-[55px] transition-opacity duration-500"
          style={{
            background: isHovering
              ? "radial-gradient(circle, rgba(220,38,38,0.28) 0%, rgba(44,103,237,0.22) 55%, transparent 80%)"
              : "radial-gradient(circle, rgba(44,103,237,0.26) 0%, rgba(15,23,42,0.12) 60%, transparent 80%)",
          }}
        />

        {/* Pure transparent floating cutout with exact reference bottom fade mask (zero box/border!) */}
        <div
          className="relative z-10"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 76%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 76%, transparent 100%)",
            isolation: "isolate",
          }}
        >
          <div
            className="w-[min(320px,84vw)] h-[min(352px,92vw)] sm:w-[390px] sm:h-[430px] lg:w-[430px] lg:h-[474px] xl:w-[460px] xl:h-[506px] cursor-none relative select-none"
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchMove}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseLeave}
          >
            {/* Base Transparent Cutout:
                Render unmasked cleanly when NOT hovering, and masked cutout ONLY while hovering
                (prevents Framer Motion from leaving a stale radial mask hole on mouse leave!) */}
            {isHovering ? (
              <motion.div
                key="alfian-masked"
                className="absolute inset-0 pointer-events-none"
                style={{
                  WebkitMaskImage: alfianMask,
                  maskImage: alfianMask,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              >
                <img
                  src={alfianPhoto}
                  alt="Muhamad Alfian Widjaya"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
              </motion.div>
            ) : (
              <div
                key="alfian-solid"
                className="absolute inset-0 pointer-events-none"
              >
                <img
                  src={alfianPhoto}
                  alt="Muhamad Alfian Widjaya"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
              </div>
            )}

            {/* Cursor-following partial Iron Man spotlight reveal (1:1 posture-locked!) */}
            {isHovering && (
              <motion.div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  WebkitMaskImage: ironMask,
                  maskImage: ironMask,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              >
                <img
                  src={ironmanPhoto}
                  alt="Iron Man Armor Reveal"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
              </motion.div>
            )}

            {/* Minimal floating white cursor dot (exact reference detail) */}
            {!isTouchDevice && isHovering && (
              <motion.div
                className="absolute left-0 top-0 w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full pointer-events-none z-50 bg-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.55),0_0_12px_rgba(255,255,255,0.75)]"
                style={{ x: springX, y: springY }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

const AboutSection = () => {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [activeSpec, setActiveSpec] = useState(null);
  const [activeExp, setActiveExp] = useState(null);
  const expScrollRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const jumpToPortfolioTab = useCallback((tabIndex) => {
    if (typeof tabIndex === "number") {
      window.dispatchEvent(
        new CustomEvent("changeTab", { detail: { tabIndex } })
      );
    }
    const target =
      document.getElementById("Portofolio-Gallery") ||
      document.getElementById("Portofolio");
    if (!target) return;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
    if (window.lenis) {
      window.lenis.scrollTo(top, { duration: 0.9 });
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const scrollToContact = useCallback((e) => {
    e.preventDefault();
    const target = document.getElementById("Contact");
    if (!target) return;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - 60
    );
    if (window.lenis) {
      window.lenis.scrollTo(top, { duration: 0.9 });
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const scrollExperienceList = useCallback(() => {
    const el = expScrollRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 25) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      el.scrollTo({ top: el.scrollTop + 120, behavior: "smooth" });
    }
  }, []);

  const currentSpecIdx = activeSpec !== null ? activeSpec : 0;
  const currentExpIdx = activeExp !== null ? activeExp : 0;

  const projectFolderFiles = projectsData.slice(0, 4).map((p) => ({
    image: p.image,
    title: p.title,
  }));

  const experienceFolderFiles = experiencesData.slice(0, 4).map((e) => ({
    badge: e.period,
    title: e.company,
    meta: `Project: ${e.project}`,
  }));

  const techFolderFiles = skillsData.slice(0, 4).map((s) => ({
    image: s.icon,
    title: s.name,
    contain: true,
  }));

  return (
    <section
      id="About"
      className="h-auto pb-16 lg:pb-[10%] text-white px-[5%] sm:px-[5%] lg:px-[10%] pt-24 sm:pt-28 lg:pt-28 bg-[#030712] relative z-10"
    >
      {/* Sticky Animated Dark Topographic Contour Map Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-clip z-0"
        aria-hidden="true"
      >
        <div className="sticky top-0 h-screen w-full">
          <TopographicBackground
            className="h-full w-full bg-[#030712]"
            lineColor="#64748b"
            lineOpacity={0.38}
            levels={12}
            speed={0.45}
          />
        </div>
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#030712] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#030712] via-[#030712]/90 to-transparent pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Header Label with safe clearance below floating navbar */}
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="section-label text-white">About Me</h2>
        </div>

        <div className="w-full mx-auto pt-2 sm:pt-6 lg:pt-8 relative">
          {/* TOP HERO-ABOUT ROW: Balanced 3-Column Desktop Layout with generous spacing */}
          {isDesktop ? (
            <div className="grid grid-cols-[1.15fr_1.15fr_1fr] gap-10 xl:gap-12 items-center">
              {/* Left Column: Spacious Greeting, Proportional Name & Contact CTA */}
              <div className="min-w-0 text-left space-y-5">
                <div className="space-y-2.5">
                  <span
                    className="grad-vi block text-2xl lg:text-3xl font-bold tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Hi, I&apos;m
                  </span>
                  <h3
                    className="text-3xl lg:text-[2.6rem] xl:text-[3.1rem] font-extrabold tracking-tight leading-[1.16] text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <span className="block whitespace-nowrap">
                      Muhamad Alfian
                    </span>
                    <span className="block mt-1">Widjaya</span>
                  </h3>
                  <p className="text-sm lg:text-[0.95rem] font-medium text-slate-400 pt-1">
                    Software Engineer • Full-Stack Developer
                  </p>
                </div>

                <div className="pt-3">
                  <a
                    href="#Contact"
                    onClick={scrollToContact}
                    className="inline-block"
                  >
                    <button
                      type="button"
                      className="cursor-pointer px-6 py-3.5 rounded-xl font-semibold bg-[#2c67ed] hover:bg-[#1d4ed8] shadow-[0_8px_24px_rgba(44,103,237,0.32)] transition-[transform,background-color] duration-200 hover:scale-[1.03] flex items-center gap-2.5 text-white whitespace-nowrap"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      <FileText className="w-4 h-4" />
                      Contact Me
                    </button>
                  </a>
                </div>
              </div>

              {/* Center Column: Interactive Alfian -> Iron Man Cursor Spotlight Portrait */}
              <div className="min-w-0 flex justify-center items-end">
                <IronManSpotlightPortrait />
              </div>

              {/* Right Column: Concise Bio + View Projects Button */}
              <div className="min-w-0 space-y-6 text-left">
                <div
                  className="text-base sm:text-[1.05rem] leading-relaxed"
                  style={{ color: "var(--col-muted)" }}
                >
                  <p>{profileData.about}</p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => jumpToPortfolioTab(0)}
                    className="cursor-pointer px-6 py-3 rounded-xl font-semibold bg-[#2c67ed] hover:bg-[#1d4ed8] transition-[transform,background-color] duration-200 hover:scale-[1.03] flex items-center gap-2 text-white whitespace-nowrap"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <Code2 className="w-4 h-4" />
                    View Projects
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Mobile / Tablet Stacked Layout */
            <div className="flex flex-col items-start gap-6">
              <div className="flex justify-center w-full">
                <IronManSpotlightPortrait />
              </div>

              <h3
                className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-left w-full"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="grad-vi block">Hi, I&apos;m</span>
                <span className="block text-white mt-1">
                  {profileData.fullName}
                </span>
              </h3>

              <div
                className="text-base sm:text-lg leading-relaxed text-left w-full"
                style={{ color: "var(--col-muted)" }}
              >
                <p>{profileData.about}</p>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <a href="#Contact" onClick={scrollToContact} className="w-full">
                  <button
                    type="button"
                    className="w-full cursor-pointer px-6 py-3 rounded-xl font-semibold bg-[#2c67ed] hover:bg-[#1d4ed8] transition-colors duration-200 flex items-center justify-center gap-2 text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <FileText className="w-4 h-4" />
                    Contact Me
                  </button>
                </a>
                <button
                  type="button"
                  onClick={() => jumpToPortfolioTab(0)}
                  className="w-full cursor-pointer px-6 py-3 rounded-xl font-semibold bg-[#2c67ed] hover:bg-[#1d4ed8] transition-colors duration-200 flex items-center justify-center gap-2 text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <Code2 className="w-4 h-4" />
                  View Projects
                </button>
              </div>
            </div>
          )}

          {/* MIDDLE ROW: 2-Column Numbered Vertical Timelines (Education & Experience from CV) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-16">
            {/* Left Timeline: Education & Certifications */}
            <div
              className="flex flex-col justify-between"
              onMouseLeave={() => setActiveSpec(null)}
            >
              <div>
                <h4
                  className="text-xl font-bold text-white mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Education
                </h4>

                <div className="relative pt-2 pb-2 px-2">
                  {educationData.map((item, idx) => {
                    const isFocused = currentSpecIdx === idx;
                    const isLast = idx === educationData.length - 1;
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setActiveSpec(idx)}
                        className={`relative flex items-start group transition-all duration-300 cursor-pointer ${
                          isLast ? "pb-1" : "pb-6 sm:pb-7"
                        } ${isFocused ? "opacity-100" : "opacity-45 hover:opacity-90"}`}
                      >
                        {!isLast && (
                          <div
                            className="absolute left-[17px] top-9 bottom-0 w-[2px] bg-white/15 z-0"
                            aria-hidden="true"
                          />
                        )}

                        <div className="relative z-10 flex-shrink-0 mr-4 sm:mr-5">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${
                              isFocused
                                ? "bg-white text-zinc-950 shadow-[0_0_20px_rgba(255,255,255,0.35)] ring-4 ring-white/15 scale-105"
                                : "bg-zinc-900/90 text-zinc-400 border border-white/20 group-hover:border-white/40 group-hover:text-zinc-200"
                            }`}
                          >
                            {idx + 1}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 pt-0.5">
                          <div className="flex items-center gap-3">
                            <span className="text-sm sm:text-base font-semibold text-zinc-200 truncate">
                              {item.school}
                            </span>
                            <span className="ml-auto flex-shrink-0 text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 font-medium">
                              {item.year}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center">
                            <h5 className="text-base sm:text-lg font-bold text-white tracking-tight">
                              {item.degree}
                            </h5>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400 flex-wrap">
                            <span>{item.detail}</span>
                            <span className="text-zinc-600">•</span>
                            <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-zinc-300 font-medium">
                              {item.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Timeline: Scrollable Professional Experience */}
            <div
              className="flex flex-col justify-between"
              onMouseLeave={() => setActiveExp(null)}
            >
              <div>
                <h4
                  className="text-xl font-bold text-white mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Experience
                </h4>

                <div
                  ref={expScrollRef}
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  className="relative overflow-y-auto px-2 pt-3.5 pb-2 overscroll-contain no-scrollbar"
                  style={{ maxHeight: "360px" }}
                >
                  {experiencesData.map((exp, idx) => {
                    const isFocused = currentExpIdx === idx;
                    const isLast = idx === experiencesData.length - 1;
                    return (
                      <div
                        key={exp.id}
                        onMouseEnter={() => setActiveExp(idx)}
                        className={`relative flex items-start group transition-all duration-300 cursor-pointer ${
                          isLast ? "pb-2" : "pb-6 sm:pb-7"
                        } ${isFocused ? "opacity-100" : "opacity-45 hover:opacity-90"}`}
                      >
                        {!isLast && (
                          <div
                            className="absolute left-[17px] top-9 bottom-0 w-[2px] bg-white/15 z-0"
                            aria-hidden="true"
                          />
                        )}

                        <div className="relative z-10 flex-shrink-0 mr-4 sm:mr-5">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${
                              isFocused
                                ? "bg-white text-zinc-950 shadow-[0_0_20px_rgba(255,255,255,0.35)] ring-4 ring-white/15 scale-105"
                                : "bg-zinc-900/90 text-zinc-400 border border-white/20 group-hover:border-white/40 group-hover:text-zinc-200"
                            }`}
                          >
                            {idx + 1}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 pt-0.5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <span className="block text-sm sm:text-base font-semibold text-zinc-200 leading-snug">
                                {exp.company}
                              </span>
                              {exp.project && (
                                <span className="block text-xs sm:text-sm text-blue-300/90 font-medium mt-0.5 leading-snug">
                                  Project: {exp.project}
                                </span>
                              )}
                            </div>
                            <span className="flex-shrink-0 text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 font-medium">
                              {exp.period}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center">
                            <h5 className="text-base sm:text-lg font-bold text-white tracking-tight">
                              {exp.role}
                            </h5>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400 flex-wrap">
                            <span>{exp.highlights[0]}</span>
                            <span className="text-zinc-600">•</span>
                            <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-zinc-300 font-medium">
                              {exp.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative border-t border-dashed border-white/15 pt-3 mt-4 flex items-center justify-center">
                <button
                  type="button"
                  onClick={scrollExperienceList}
                  className="text-xs font-mono text-zinc-400 tracking-wider flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  <span>scroll more experience</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* BOTTOM ROW: 3 Obsidian Glass Folders */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-10 sm:gap-y-12 gap-x-8 mt-14 sm:mt-20 justify-items-center">
            <div className="flex flex-col items-center w-full">
              <GlassFolder
                label="Projects"
                meta={projectsData.length}
                files={projectFolderFiles}
                onSelect={() => jumpToPortfolioTab(0)}
              />
            </div>

            <div className="flex flex-col items-center w-full">
              <GlassFolder
                label="Experience"
                meta={experiencesData.length}
                files={experienceFolderFiles}
                onSelect={() => jumpToPortfolioTab(1)}
              />
            </div>

            <div className="flex flex-col items-center w-full md:col-span-2 xl:col-span-1">
              <GlassFolder
                label="Tech Stack"
                meta={skillsData.length}
                files={techFolderFiles}
                onSelect={() => jumpToPortfolioTab(2)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
