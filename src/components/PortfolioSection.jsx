import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Code2,
  Briefcase,
  Cpu,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Building2,
  Calendar,
} from "lucide-react";
import {
  projectsData,
  experiencesData,
  skillsData,
} from "../data/portfolioData";

const tabs = [
  { label: "Projects", icon: Code2 },
  { label: "Experience", icon: Briefcase },
  { label: "Tech Stack", icon: Cpu },
];

const ProjectCard = React.memo(({ project, eager = false }) => (
  <div className="group relative w-full h-full">
    <div className="relative overflow-hidden rounded-2xl bg-white soft-card-shadow h-full flex flex-col justify-between">
      <div className="relative p-4 sm:p-5 z-10 flex flex-col justify-between h-full">
        <div className="relative overflow-hidden rounded-xl bg-zinc-100">
          <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
            <img
              src={project.image}
              alt={project.title}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-full object-cover aspect-[16/10] md:aspect-[16/8]"
            />
          </div>
        </div>

        <div className="mt-4 space-y-2.5 flex-1 flex flex-col justify-between">
          <div>
            <h3
              className="text-lg sm:text-xl font-bold text-zinc-900 tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {project.title}
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed line-clamp-3 md:line-clamp-2 mt-1.5">
              {project.shortDesc}
            </p>
          </div>

          <div className="pt-3 flex items-center justify-between gap-3">
            <Link
              to={`/project/${project.slug}`}
              onClick={() => {
                try {
                  sessionStorage.setItem("portfolioReturnToProjects", "1");
                  sessionStorage.setItem(
                    "portfolioReturnScrollY",
                    String(Math.round(window.scrollY))
                  );
                } catch {
                  // Ignore storage errors in restricted browsing modes
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-[#2c67ed] hover:bg-[#1d4ed8] shadow-sm transition-[transform,background-color] duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="text-sm">Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-[#2c67ed] bg-blue-50 hover:bg-blue-100 transition-colors duration-200"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="text-sm">Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
));

const ExperienceSlideCard = React.memo(({ exp }) => (
  <div className="group relative w-full h-full">
    <div className="relative overflow-hidden rounded-2xl bg-white soft-card-shadow h-full p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-[#2c67ed] text-xs font-bold">
            {exp.tag}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
            <Calendar className="w-3.5 h-3.5" />
            {exp.period}
          </span>
        </div>

        <h3
          className="text-lg sm:text-xl font-bold text-zinc-900 tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {exp.role}
        </h3>
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-700 mt-1">
          <Building2 className="w-4 h-4 text-[#2c67ed] shrink-0" />
          <span>{exp.company}</span>
        </p>
        {exp.project && (
          <p className="text-xs sm:text-sm font-medium text-[#2c67ed] mt-0.5">
            Project: {exp.project}
          </p>
        )}

        <p className="mt-3 text-zinc-600 text-sm leading-relaxed line-clamp-4">
          {exp.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-zinc-100">
        {exp.highlights.map((h) => (
          <span
            key={h}
            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-700"
          >
            {h}
          </span>
        ))}
      </div>
    </div>
  </div>
));

const TechLogoGrid = React.memo(() => (
  <div className="w-full max-w-4xl mx-auto px-[6%] py-6 sm:py-10">
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-6 gap-y-8 sm:gap-y-10 items-center justify-items-center">
      {skillsData.map((skill) => (
        <div
          key={skill.name}
          className="group flex flex-col items-center justify-center text-center select-none cursor-default"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-115 group-hover:-translate-y-1.5">
            <img
              src={skill.icon}
              alt={skill.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(15,23,42,0.10)]"
            />
          </div>
          <span className="mt-2.5 text-[11px] sm:text-xs font-semibold text-zinc-600 group-hover:text-[#2c67ed] transition-colors leading-tight max-w-[100px]">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  </div>
));

const PortfolioSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const isHorizontalTab = activeTab === 0 || activeTab === 1;
  const currentLength =
    activeTab === 0 ? projectsData.length : activeTab === 1 ? experiencesData.length : 0;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isHorizontalTab || !trackRef.current) {
      setMaxScroll(0);
      return;
    }

    const track = trackRef.current;
    const measure = () => {
      if (!trackRef.current) return;
      const scrollW = trackRef.current.scrollWidth;
      const winW = window.innerWidth;
      const pad = winW >= 768 ? 0.1 * winW : 0.05 * winW;
      setMaxScroll(Math.max(0, scrollW - winW + pad));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [activeTab, isHorizontalTab, currentLength]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Well-damped spring eliminates coarse mobile touch-scroll stutter while gliding smoothly on desktop
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 28,
    stiffness: 165,
    mass: 0.28,
    restDelta: 0.0005,
  });

  const x = useTransform(
    smoothProgress,
    [0.03, 0.97],
    [0, -Math.max(1, maxScroll)]
  );

  const resetToGalleryStart = useCallback(() => {
    smoothProgress.jump(0);
    if (sectionRef.current) {
      const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.lenis) {
        window.lenis.scrollTo(top, { immediate: true });
      } else {
        window.scrollTo({ top, behavior: "instant" });
      }
    }
  }, [smoothProgress]);

  const handleTabChange = useCallback(
    (idx) => {
      setActiveTab(idx);
      resetToGalleryStart();
    },
    [resetToGalleryStart]
  );

  // Listen for Glass Folder clicks from #About
  useEffect(() => {
    const onChangeTab = (e) => {
      if (e.detail && typeof e.detail.tabIndex === "number") {
        setActiveTab(e.detail.tabIndex);
        window.setTimeout(() => resetToGalleryStart(), 25);
      }
    };
    window.addEventListener("changeTab", onChangeTab);
    return () => window.removeEventListener("changeTab", onChangeTab);
  }, [resetToGalleryStart]);

  const scrollPace = isMobile ? 0.82 : 1.05;

  const nudgeHorizontal = (dir) => {
    if (!sectionRef.current || maxScroll <= 0) return;
    const cardStep = window.innerWidth >= 768 ? 470 : 320;
    const totalScrollable = Math.round(scrollPace * maxScroll);
    const deltaY = (cardStep / maxScroll) * totalScrollable;
    if (window.lenis) {
      window.lenis.scrollTo(window.scrollY + dir * deltaY, { duration: 0.55 });
    } else {
      window.scrollBy({ top: dir * deltaY, behavior: "smooth" });
    }
  };

  const sectionHeight = !isHorizontalTab
    ? "auto"
    : maxScroll > 0
      ? `calc(100svh + ${Math.round(scrollPace * maxScroll)}px)`
      : "calc(100svh + 1200px)";

  const trackClass =
    "flex items-stretch gap-5 sm:gap-6 md:gap-8 px-[5%] md:px-[10%] py-3 sm:py-5 md:py-8 flex-nowrap w-max will-change-transform";
  const cardWidthClass =
    "w-[82vw] max-w-[340px] sm:w-[380px] sm:max-w-none md:w-[440px] lg:w-[470px] flex-shrink-0";

  return (
    <div
      ref={sectionRef}
      id="Portfolio-Gallery"
      className="relative z-10 w-full bg-transparent text-zinc-900"
      style={{ height: sectionHeight }}
    >
      <div
        className={`${
          isHorizontalTab ? "sticky top-0 h-[100svh]" : "relative min-h-[100svh] pb-16"
        } w-full flex flex-col justify-start md:justify-between overflow-x-clip bg-transparent z-10`}
      >
        {/* Heading & Compact Proportional White Tab Bar */}
        <div className="w-full px-[5%] md:px-[10%] pt-20 sm:pt-24 pb-1 sm:pb-2 z-20 flex-shrink-0">
          <div className="text-center pb-2 sm:pb-3">
            <h2
              className="section-label text-2xl sm:text-3xl md:text-4xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-display)", color: "#09090b" }}
            >
              Portfolio
            </h2>
          </div>

          <div className="relative flex items-center rounded-2xl w-full max-w-md sm:max-w-lg mx-auto bg-white p-1.5 soft-tabbar-shadow border border-zinc-200/70">
            {tabs.map((tab, idx) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => handleTabChange(idx)}
                  className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-[transform,background-color,color,box-shadow] duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-white shadow-[0_6px_14px_rgba(44,103,237,0.28)]"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80"
                  }`}
                  style={
                    isActive
                      ? { background: "#2c67ed", fontFamily: "var(--font-display)" }
                      : { fontFamily: "var(--font-display)" }
                  }
                >
                  <TabIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Scroll Card Track + Circular Blue Arrows */}
        <div className="w-full overflow-visible flex-1 flex items-start md:items-center relative z-10 pt-3 sm:pt-5 md:pt-0 md:my-auto">
          {maxScroll > 0 && (
            <>
              <button
                type="button"
                onClick={() => nudgeHorizontal(-1)}
                className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center text-white shadow-md hover:bg-[#1d4ed8] transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                style={{ background: "#2c67ed" }}
                aria-label="Previous card"
              >
                <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={() => nudgeHorizontal(1)}
                className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full items-center justify-center text-white shadow-md hover:bg-[#1d4ed8] transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                style={{ background: "#2c67ed" }}
                aria-label="Next card"
              >
                <ChevronRight className="w-6 h-6 stroke-[2.5]" />
              </button>
            </>
          )}

          {activeTab === 0 && (
            <motion.div
              ref={trackRef}
              className={trackClass}
              style={{ x, backfaceVisibility: "hidden", contain: "layout style" }}
            >
              {projectsData.map((project, idx) => (
                <div
                  key={project.slug}
                  className={`${cardWidthClass} transition-transform duration-300 md:hover:-translate-y-1`}
                >
                  <ProjectCard project={project} eager={idx < 4} />
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 1 && (
            <motion.div
              ref={trackRef}
              className={trackClass}
              style={{ x, backfaceVisibility: "hidden", contain: "layout style" }}
            >
              {experiencesData.map((exp) => (
                <div
                  key={exp.id}
                  className={`${cardWidthClass} transition-transform duration-300 md:hover:-translate-y-1`}
                >
                  <ExperienceSlideCard exp={exp} />
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 2 && <TechLogoGrid />}
        </div>

        {/* Compact Mobile Quick-Slide Controls */}
        {isHorizontalTab && maxScroll > 0 && (
          <div className="flex lg:hidden items-center justify-center gap-3 pb-6 pt-1 z-20 flex-shrink-0">
            <button
              type="button"
              onClick={() => nudgeHorizontal(-1)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md active:scale-95 transition-transform cursor-pointer"
              style={{ background: "#2c67ed" }}
              aria-label="Previous card"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 select-none">
              Scroll or Tap
            </span>
            <button
              type="button"
              onClick={() => nudgeHorizontal(1)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md active:scale-95 transition-transform cursor-pointer"
              style={{ background: "#2c67ed" }}
              aria-label="Next card"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioSection;
