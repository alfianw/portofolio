import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AnimeNavBar from "../components/AnimeNavBar";
import HeroParallax from "../components/HeroParallax";
import AboutSection from "../components/AboutSection";
import DarkToLightTransition from "../components/DarkToLightTransition";
import PortfolioSection from "../components/PortfolioSection";
import Gallery3D from "../components/Gallery3D";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const Home = () => {
  const location = useLocation();

  // Restore scroll position directly to Portfolio -> Projects when returning from a Project Detail page
  // (works for both in-page Back/Portfolio buttons and browser/phone Back gesture)
  useEffect(() => {
    let shouldReturnToProjects = location.state?.scrollTo === "Portfolio-Gallery";
    let savedScrollY = null;

    try {
      if (sessionStorage.getItem("portfolioReturnToProjects") === "1") {
        shouldReturnToProjects = true;
        sessionStorage.removeItem("portfolioReturnToProjects");
      }
      const rawY = sessionStorage.getItem("portfolioReturnScrollY");
      if (rawY !== null) {
        const parsed = Number(rawY);
        if (Number.isFinite(parsed) && parsed > 0) {
          savedScrollY = parsed;
        }
        sessionStorage.removeItem("portfolioReturnScrollY");
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (!shouldReturnToProjects) return;

    const restorePosition = () => {
      const galleryEl = document.getElementById("Portfolio-Gallery");
      if (!galleryEl) return;

      const galleryTop = Math.round(
        galleryEl.getBoundingClientRect().top + window.scrollY
      );
      const galleryMax = galleryTop + Math.max(0, galleryEl.offsetHeight - window.innerHeight);

      // Prefer the exact scroll position inside the Projects track when saved,
      // otherwise land cleanly at the top of the Portfolio -> Projects section
      const targetY =
        savedScrollY !== null && savedScrollY >= galleryTop && savedScrollY <= galleryMax
          ? savedScrollY
          : galleryTop;

      if (window.lenis) {
        window.lenis.scrollTo(targetY, { immediate: true });
      }
      window.scrollTo({ top: targetY, behavior: "instant" });
      window.dispatchEvent(new Event("scroll"));
    };

    // Run after initial layout & again once PortfolioSection finishes measuring horizontal track height
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      restorePosition();
      raf2 = requestAnimationFrame(restorePosition);
    });
    const timer = window.setTimeout(restorePosition, 120);

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [location.state]);

  return (
    <div className="relative w-full min-h-screen bg-[#030712]">
      <AnimeNavBar />
      <main>
        <HeroParallax />
        <AboutSection />
        <DarkToLightTransition>
          <PortfolioSection />
          <Gallery3D />
          <ContactSection />
          <Footer light={true} />
        </DarkToLightTransition>
      </main>
    </div>
  );
};

export default Home;
