import { useEffect, useLayoutEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { flushSync } from "react-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Hero from "./components/home/Hero.jsx";
import About from "./components/about/About.jsx";
import Projects from "./components/projects/Projects.jsx";
import Expertise from "./components/expertise/Expertise.jsx";
import Experience from "./components/experience/Experience.jsx";
import Credentials from "./components/credentials/Credentials.jsx";
import Certifications from "./components/certifications/Certifications.jsx";
import Contact from "./components/contact/Contact.jsx";
import Footer from "./components/layout/Footer.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "light");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#101116" : "#F5F7FF"
    );
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (typeof document.startViewTransition !== "function") {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
  };

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      respectReducedMotion: false,
    });
    window.__lenis = lenis;
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, {
          offset: -20,
          duration: 0.7,
          easing: (progress) => 1 - Math.pow(1 - progress, 3),
        });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(frame);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <LanguageProvider>
        <>
          <motion.div
            className="scroll-progress"
            style={{ scaleX }}
            aria-hidden="true"
          />
          <div className="ambient-bg" aria-hidden="true" />
          <div className="noise" aria-hidden="true" />
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <Hero />
            <About />
            <Projects />
            <Expertise />
            <Experience />
            <Credentials />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </>
      </LanguageProvider>
    </MotionConfig>
  );
}
