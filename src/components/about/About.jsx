import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Code2, Database, Image as ImageIcon, Smartphone, Sparkles } from "lucide-react";
import { profile } from "../../data/profile.js";
import SectionHeading from "../common/SectionHeading.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

const focusPillars = [
  {
    icon: Code2,
    label: "Web Development",
    desc: "Full-stack applications, APIs & database integration",
  },
  {
    icon: Smartphone,
    label: "Mobile Development",
    desc: "Android applications & native functionality",
  },
  {
    icon: Database,
    label: "Data & Automation",
    desc: "Python tools, data processing & analytics",
  },
];

function AnimatedStat({ value, reduceMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const target = parseFloat(match[1]);
    const suffix = match[2] || "";
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${latest.toFixed(decimals)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [value, inView, reduceMotion]);

  return <span ref={ref}>{display}</span>;
}

function SpotlightCard({ children, className, delay = 0, reduceMotion }) {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      className={`bento-stat-card ${className}`}
      onPointerMove={handlePointerMove}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const reduceMotion = false;
  const [storyBgFailed, setStoryBgFailed] = useState(false);

  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading
        index="01"
        eyebrow="A LITTLE INTRODUCTION"
        tone="indigo"
        title={
          <>
            From understanding problems
            <br />
            <em>to building solutions.</em>
          </>
        }
      />

      <div className="about-bento">
        <motion.div
          className="about-lead-panel"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="about-status mono">
            <Sparkles size={13} />
            BASED IN INDONESIA · AVAILABLE TO BUILD
          </span>

          <p className="about-lead-text">{t(profile.about.lead)}</p>

          <div className="about-pillars">
            {focusPillars.map(({ icon: Icon, label, desc }) => (
              <div className="about-pillar-item" key={label}>
                <span className="about-pillar-icon">
                  <Icon size={16} />
                </span>
                <div>
                  <strong>{t(label)}</strong>
                  <small>{t(desc)}</small>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="about-story-panel has-bg-photo"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-story-bg">
            {!storyBgFailed && profile.about.bgPhoto?.src ? (
              <img
                src={profile.about.bgPhoto.src}
                alt={profile.about.bgPhoto.alt || ""}
                loading="lazy"
                onError={() => setStoryBgFailed(true)}
              />
            ) : (
              <div className="about-story-bg-placeholder">
                <ImageIcon size={34} strokeWidth={1.2} />
                <span className="mono">PERSONAL PHOTO SLOT</span>
              </div>
            )}
          </div>

          <div className="about-story-inner">
            <span className="mono about-story-label">// BACKGROUND</span>
            <div className="about-story-body">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{t(paragraph)}</p>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="about-stats-grid">
          {profile.about.stats.map((stat, idx) => {
            const isPrimary =
              idx === 0 ||
              stat.label === "INFORMATICS ENGINEERING GPA" ||
              (stat.value === "3.66" && stat.accent === "/4");

            return (
              <SpotlightCard
                key={stat.label}
                className={isPrimary ? "is-primary" : "is-secondary"}
                delay={idx * 0.08}
                reduceMotion={reduceMotion}
              >
                <span className="bento-stat-index mono">0{idx + 1}</span>
                <strong>
                  <AnimatedStat value={stat.value} reduceMotion={reduceMotion} />
                  {stat.accent && <em>{stat.accent}</em>}
                </strong>
                <small>{t(stat.label)}</small>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}