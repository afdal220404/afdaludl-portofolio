import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { skillGroups } from "../../data/skills.js";
import SectionHeading from "../common/SectionHeading.jsx";
import TechIcon from "./TechIcon.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

export default function Expertise() {
  const { t } = useLanguage();
  const reduceMotion = false;
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const allSkills = useMemo(() => {
    const seen = new Set();
    return skillGroups
      .flatMap((group) => group.items)
      .filter((item) => {
        if (seen.has(item)) return false;
        seen.add(item);
        return true;
      });
  }, []);
  const marqueeRows = useMemo(
    () => [
      allSkills.filter((_, index) => index % 2 === 0),
      allSkills.filter((_, index) => index % 2 !== 0),
    ],
    [allSkills]
  );

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section-wrap section-block" id="expertise">
      <SectionHeading
        index="03"
        eyebrow="TECHNICAL MATRIX"
        tone="indigo"
        title={
          <>
            Tools & technologies
            <br />
            <em>across the stack.</em>
          </>
        }
        description={t("From full-stack web applications and Android development to Python-based data processing, software testing, and system analysis.")}
      />

      <div
        className={`skills-matrix ${hoveredIndex !== null ? "has-focus" : ""}`}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {skillGroups.map((group, i) => {
          const isFocused = hoveredIndex === i;
          return (
            <motion.article
              className={`skill-card ${group.tone ? `tone-${group.tone}` : ""} ${
                isFocused ? "is-focused" : ""
              }`}
              key={group.title}
              onPointerMove={handlePointerMove}
              onMouseEnter={() => setHoveredIndex(i)}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="skill-card-top">
                <span className="skill-index mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="skill-meta mono">
                  {group.tag} · {String(group.items.length).padStart(2, "0")}
                </span>
              </div>

              <h3>{group.title}</h3>

              <div className="skill-items">
                {group.items.map((item) => (
                  <span className="skill-pill" key={item}>
                    <TechIcon name={item} size={15} />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Infinite Tech Marquee */}
      {allSkills.length > 0 && (
        <div className="tech-marquee" aria-label="All technologies overview">
          {marqueeRows.map((row, rowIndex) => (
            <div
              className={`tech-marquee-row ${rowIndex === 1 ? "is-reverse" : ""}`}
              key={`row-${rowIndex}`}
            >
              <div className="tech-marquee-track">
                {[false, true].map((isDuplicate) => (
                  <div
                    className="tech-marquee-group"
                    key={isDuplicate ? "duplicate" : "original"}
                    aria-hidden={isDuplicate || undefined}
                  >
                    {row.map((item) => (
                      <span className="tech-marquee-item mono" key={item}>
                        <TechIcon name={item} size={16} />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}