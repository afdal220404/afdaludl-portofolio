import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../../data/profile.js";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

const desktopLinks = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Expertise", "#expertise"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Certificates", "#certifications"],
];

const mobileLinks = [...desktopLinks, ["Contact", "#contact"]];

const sectionIds = [
  "home",
  "about",
  "projects",
  "expertise",
  "experience",
  "education",
  "certifications",
  "contact",
];

export default function Navbar({ theme = "dark", onToggleTheme }) {
  const { language, t, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      setScrolled(window.scrollY > 24);

      const anchorY = Math.max(120, window.innerHeight * 0.28);
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActive("#contact");
        return;
      }

      let currentId = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top } = el.getBoundingClientRect();
        if (top <= anchorY) {
          currentId = id;
        } else {
          break;
        }
      }

      setActive(`#${currentId}`);
    };

    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActiveSection);
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const getMobileLabel = (label) => {
    if (label === "Contact") {
      return language === "id" ? "Kontak" : "Contact";
    }
    return t(label);
  };

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${
        open ? "is-menu-open" : ""
      }`}
    >
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label={`${profile.name} Home`}>
          {profile.brand.prefix}
          <span>{profile.brand.suffix}</span>
          <b>.</b>
        </a>

        <div className="desktop-nav">
          {desktopLinks.map(([label, href]) => {
            const isActive = active === href;
            return (
              <a
                key={label}
                href={href}
                aria-current={isActive ? "true" : undefined}
                className={isActive ? "is-active" : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <span className="nav-link-label">{t(label)}</span>
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <button
            className="language-toggle language-toggle-nav mono"
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "en"
                ? "Switch language to Indonesian"
                : "Switch language to English"
            }
          >
            <span className={language === "en" ? "is-current" : ""}>EN</span>
            <span className="language-divider" aria-hidden="true">
              /
            </span>
            <span className={language === "id" ? "is-current" : ""}>ID</span>
          </button>

          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {profile.cvUrl && (
            <a
              className="nav-cta"
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={13} /> CV
            </a>
          )}

          <a
            className={`nav-cta nav-cta-primary ${
              active === "#contact" ? "is-active" : ""
            }`}
            href="#contact"
          >
            LET'S TALK <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          className="mobile-menu"
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-nav-list">
              {mobileLinks.map(([label, href], idx) => {
                const isActive = active === href;
                return (
                  <a
                    key={label}
                    href={href}
                    aria-current={isActive ? "true" : undefined}
                    className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mobile-nav-link-left">
                      <span className="mobile-nav-index mono">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{getMobileLabel(label)}</span>
                    </span>
                    <ArrowUpRight className="mobile-nav-arrow" size={15} />
                  </a>
                );
              })}
            </div>

            <div className="mobile-nav-actions">
              <button
                className="mobile-nav-btn"
                type="button"
                onClick={onToggleTheme}
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                <span>
                  {theme === "dark"
                    ? language === "id"
                      ? "Mode Terang"
                      : "Light Mode"
                    : language === "id"
                      ? "Mode Gelap"
                      : "Dark Mode"}
                </span>
              </button>

              {profile.cvUrl && (
                <a
                  className="mobile-nav-btn"
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <FileText size={15} />
                  <span>CV</span>
                </a>
              )}

              <a
                className="mobile-nav-btn mobile-nav-cta"
                href="#contact"
                onClick={() => setOpen(false)}
              >
                <span>{language === "id" ? "Hubungi" : "Let's Talk"}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}