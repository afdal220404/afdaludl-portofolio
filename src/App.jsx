import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { flushSync } from "react-dom";
import { ArrowRight, Monitor, X } from "lucide-react";
import { createPortal } from "react-dom";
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

function isMobileDevice() {
  const isMobile = navigator.userAgentData?.mobile;
  if (typeof isMobile === "boolean") return isMobile;

  return (
    /Android|iPhone|iPad|iPod|IEMobile|Windows Phone|BlackBerry|Opera Mini/i.test(
      navigator.userAgent
    ) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [showDeviceModal, setShowDeviceModal] = useState(isMobileDevice);
  const deviceDialogRef = useRef(null);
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

  useLayoutEffect(() => {
    const dialog = deviceDialogRef.current;
    if (!showDeviceModal || !dialog) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    dialog.showModal();
    dialog.querySelector(".device-notice-action")?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setShowDeviceModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showDeviceModal]);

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
    if (deviceDialogRef.current?.open) lenis.stop();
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
          {showDeviceModal &&
            createPortal(
              <dialog
                ref={deviceDialogRef}
                className="device-notice-dialog"
                aria-labelledby="device-notice-title"
                aria-describedby="device-notice-copy"
                onCancel={(event) => {
                  event.preventDefault();
                  setShowDeviceModal(false);
                }}
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    setShowDeviceModal(false);
                  }
                }}
              >
                <button
                  type="button"
                  className="device-notice-close"
                  aria-label="Close notice"
                  onClick={() => setShowDeviceModal(false)}
                >
                  <X size={18} />
                </button>
                <span className="device-notice-icon" aria-hidden="true">
                  <Monitor size={24} strokeWidth={1.7} />
                </span>
                <span className="device-notice-eyebrow mono">
                  VIEWING RECOMMENDATION
                </span>
                <h2 id="device-notice-title">Made for a wider screen.</h2>
                <p id="device-notice-copy">
                  Please open this page on a desktop browser for the best experience.
                </p>
                <button
                  type="button"
                  className="device-notice-action"
                  autoFocus
                  onClick={() => setShowDeviceModal(false)}
                >
                  Continue on this device
                  <ArrowRight size={16} />
                </button>
              </dialog>,
              document.body
            )}
        </>
      </LanguageProvider>
    </MotionConfig>
  );
}
