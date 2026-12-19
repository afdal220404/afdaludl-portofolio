import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { translate } from "./translations.js";

const LanguageContext = createContext(null);

function getInitialLanguage() {
  return localStorage.getItem("portfolio-language") === "id" ? "id" : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [transitionPhase, setTransitionPhase] = useState(null);
  const nextLanguageRef = useRef("en");

  useLayoutEffect(() => {
    const title =
      language === "id"
        ? "Afdaludl Zikri — Pengembang Perangkat Lunak & Analis Sistem"
        : "Afdaludl Zikri — Software Developer & Full-Stack Programmer";
    const description =
      language === "id"
        ? "Portofolio Afdaludl Zikri — pengembangan web, Android, analisis sistem, pengujian software, dan otomasi data Python."
        : "Afdaludl Zikri — Software Developer & Full-Stack Programmer building web, Android, and Python data-automation systems.";

    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [language]);

  const toggleLanguage = () => {
    if (transitionPhase) return;
    nextLanguageRef.current = language === "en" ? "id" : "en";
    setTransitionPhase("cover");
  };

  const handleTransitionComplete = () => {
    if (transitionPhase === "cover") {
      setLanguage(nextLanguageRef.current);
      setTransitionPhase("reveal");
    } else {
      setTransitionPhase(null);
    }
  };

  const value = {
    language,
    toggleLanguage,
    t: (text) => translate(text, language),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
      {transitionPhase && (
        <motion.div
          key={transitionPhase}
          className="language-swipe"
          aria-hidden="true"
          initial={{ scaleY: transitionPhase === "cover" ? 0 : 1 }}
          animate={{ scaleY: transitionPhase === "cover" ? 1 : 0 }}
          transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
          style={{
            transformOrigin: transitionPhase === "cover" ? "top" : "bottom",
          }}
          onAnimationComplete={handleTransitionComplete}
        />
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
