import React, { useEffect, useRef } from "react";
import '../style/componentStyle/parallaxHeader.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Typewriter } from 'react-simple-typewriter';
import About from "./About";
import Portfolio from "../pages/Portfolio";
import Contact from "../pages/Contact";
import Skills from "../pages/Skills";
import Experience from "../pages/Experience";

const ParallaxHeader = () => {
    const wrapperRef = useRef(null);
    const heroRef = useRef(null);

    useEffect(() => {
        AOS.init({ duration: 2000 });
    }, []);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const hero = heroRef.current;
        if (!wrapper || !hero) return;

        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let rafId = null;

        const updateParallax = () => {
            rafId = null;

            if (reducedMotionQuery.matches) {
                hero.style.setProperty('--parallax-sky', '0px');
                hero.style.setProperty('--parallax-hero', '0px');
                hero.style.setProperty('--parallax-cloud', '0px');
                return;
            }

            const heroHeight = hero.offsetHeight || window.innerHeight;
            const scrollTop = wrapper.scrollTop;
            const clampedScroll = Math.min(Math.max(scrollTop, 0), heroHeight * 1.2);
            const viewportWidth = window.innerWidth;

            const isMobile = viewportWidth <= 768;
            const isTablet = viewportWidth > 768 && viewportWidth <= 1024;

            const skyFactor = isMobile ? 0.3 : isTablet ? 0.38 : 0.48;
            const heroFactor = isMobile ? 0.14 : isTablet ? 0.2 : 0.26;
            const cloudFactor = isMobile ? -0.12 : isTablet ? -0.18 : -0.24;

            hero.style.setProperty('--parallax-sky', `${(clampedScroll * skyFactor).toFixed(2)}px`);
            hero.style.setProperty('--parallax-hero', `${(clampedScroll * heroFactor).toFixed(2)}px`);
            hero.style.setProperty('--parallax-cloud', `${(clampedScroll * cloudFactor).toFixed(2)}px`);
        };

        const scheduleUpdate = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(updateParallax);
            }
        };

        updateParallax();
        wrapper.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate, { passive: true });
        reducedMotionQuery.addEventListener?.('change', scheduleUpdate);

        return () => {
            wrapper.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            reducedMotionQuery.removeEventListener?.('change', scheduleUpdate);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, []);

    return (
        <div className="wrapper" ref={wrapperRef}>
            <section className="paralax_group header" ref={heroRef}>
                <div className="paralax_layer sky" aria-hidden="true"></div>
                <div className="paralax_layer wrapper_sky_diving">
                    <div className="sky_diving" role="img" aria-label="Skydiver illustration"></div>
                    <div className="text_wrapper">
                        <h3>Hello! I'm</h3>
                        <h1 id="name-home">Muhamad Alfian Widjaya</h1>
                        <h2 data-aos-offset="300" data-aos-easing="ease-in-sine">
                            I'm a{' '}
                            <span id="work">
                                <Typewriter
                                    words={['Full Stack Developer.', 'WebMethods Developer.', 'ReactJS Developer.', 'Java Developer.']}
                                    loop={true}
                                    cursor
                                    cursorStyle='_'
                                    typeSpeed={70}
                                    deleteSpeed={50}
                                    delaySpeed={1000}
                                />
                            </span>
                        </h2>
                    </div>
                </div>
                <div className="paralax_layer cloud" aria-hidden="true"></div>
            </section>

            <div className="parallax_content">
                <About />
                <Skills />
                <Experience />
                <Portfolio />
                <Contact />
            </div>
        </div>
    );
};

export default ParallaxHeader;
