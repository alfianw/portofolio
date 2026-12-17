import React from "react";
import AnimeNavBar from "../components/AnimeNavBar";
import HeroParallax from "../components/HeroParallax";
import AboutSection from "../components/AboutSection";
import DarkToLightTransition from "../components/DarkToLightTransition";
import PortfolioSection from "../components/PortfolioSection";
import Gallery3D from "../components/Gallery3D";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const Home = () => {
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
