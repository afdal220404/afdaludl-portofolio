import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  Building2,
  Calendar,
  ChevronDown,
  Clock,
  Layers,
  MapPin,
  Users,
} from "lucide-react";
import {
  organizationalExperience,
  workExperience,
} from "../../data/experience.js";
import SectionHeading from "../common/SectionHeading.jsx";
import ExperienceGallery from "./ExperienceGallery.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

function CardBackgroundPhoto({ photo }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  return (
    <div className="exp-card-bg" aria-hidden="true">
      {!failed && photo?.src ? (
        <img
          src={photo.src}
          alt={photo.alt || ""}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="exp-card-bg-placeholder">
          <Building2 size={38} strokeWidth={1.2} />
          <span className="mono">{t("OFFICE / EVENT PHOTO SLOT")}</span>
        </div>
      )}
    </div>
  );
}

function OrgLogo({ logo, alt, isOrg = false }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const FallbackIcon = isOrg ? Users : Building2;

  return (
    <div className="exp-org-logo" aria-hidden="true">
      {!failed && logo ? (
        <img
          src={logo}
          alt={t(alt || "Organization logo")}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <FallbackIcon size={21} strokeWidth={1.7} />
      )}
    </div>
  );
}

function SubTimeline({ subItems, reduceMotion }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="sub-timeline-wrap">
      <button
        type="button"
        className={`sub-timeline-toggle ${open ? "is-open" : ""}`}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="sub-timeline-toggle-left">
          <Layers size={14} />
          <span>{t("COMMITTEE & LEADERSHIP")}</span>
          <span className="sub-timeline-count mono">
            {String(subItems.length).padStart(2, "0")} {t("ROLES")}
          </span>
        </span>
        <span className="sub-timeline-toggle-right mono">
          {t(open ? "HIDE" : "EXPAND")}
          <ChevronDown size={15} className="sub-timeline-chevron" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="sub-timeline-collapse"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sub-timeline-track">
              {subItems.map((sub) => (
                <div className="sub-timeline-item" key={sub.id}>
                  <div className="sub-timeline-marker" aria-hidden="true">
                    <span className="sub-timeline-dot" />
                  </div>

                  <div className="sub-timeline-card">
                    <div className="exp-date-row is-compact">
                      <div className="exp-date-badge is-sub">
                        <Calendar size={12} />
                        <span>{t(sub.period)}</span>
                      </div>
                      {sub.tag && (
                        <span className="experience-tag">{t(sub.tag)}</span>
                      )}
                    </div>

                    <div className="exp-body-grid">
                      <div className="experience-content">
                        <h4 className="sub-role-title">
                          {sub.id === "ito-xi-2023" ||
                          sub.id === "farewell-gen18-2022"
                            ? sub.role
                            : t(sub.role)}
                        </h4>
                        {sub.highlights?.length > 0 && (
                          <ul>
                            {sub.highlights.map((highlight) => (
                              <li key={highlight}>{t(highlight)}</li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <ExperienceGallery photos={sub.photos} autoPlay={false} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TimelineTrack({ items, isOrg, reduceMotion }) {
  const { t } = useLanguage();
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      ref={trackRef}
      className="timeline-track has-scroll-line"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
    >
      {!reduceMotion && (
        <motion.span
          className="timeline-progress-line"
          style={{ scaleY }}
          aria-hidden="true"
        />
      )}

      {items.map((item, idx) => (
        <motion.article
          className="timeline-item"
          key={item.id || `${item.company}-${item.period}`}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.48,
            delay: idx * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="timeline-marker" aria-hidden="true">
            <span className="timeline-dot" />
          </div>

          <div className="timeline-card has-bg-photo">
            <CardBackgroundPhoto photo={item.bgPhoto} />

            <div className="timeline-card-inner">
              {/* Header baru: Logo bulat + Role + Perusahaan + Tag */}
              <div className="exp-identity-header">
                <div className="exp-identity-main">
                  <OrgLogo
                    logo={item.logo}
                    alt={`${item.company} logo`}
                    isOrg={isOrg}
                  />
                  <div className="exp-identity-copy">
                    <h3 className="exp-role-title">
                      {item.role ===
                      "Member — Information Technology Student Association (ITSA)"
                        ? item.role
                        : t(item.role)}
                    </h3>
                    <div className="exp-company-name">{t(item.company)}</div>
                  </div>
                </div>

                {item.tag && <span className="experience-tag">{t(item.tag)}</span>}
              </div>

              {/* Meta bar terstruktur: Periode · Durasi · Lokasi */}
              <div className="exp-meta-strip">
                <span className="exp-meta-pill is-period mono">
                  <Calendar size={12} />
                  <span>{t(item.period)}</span>
                </span>

                {item.duration && (
                  <span className="exp-meta-pill is-duration mono">
                    <Clock size={12} />
                    <span>{t(item.duration)}</span>
                  </span>
                )}

                {item.location && (
                  <span className="exp-meta-pill is-location mono">
                    <MapPin size={12} />
                    <span>{t(item.location)}</span>
                  </span>
                )}
              </div>

              <div className="exp-body-grid">
                <div className="experience-content">
                  {item.description && <p>{t(item.description)}</p>}
                  {item.highlights?.length > 0 && (
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{t(highlight)}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <ExperienceGallery photos={item.photos} autoPlay />
              </div>

              {item.subItems?.length > 0 && (
                <SubTimeline subItems={item.subItems} reduceMotion={reduceMotion} />
              )}
            </div>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("work");
  const reduceMotion = false;

  const tabs = [
    { id: "work", label: "WORK EXPERIENCE", count: workExperience.length },
    {
      id: "org",
      label: "ORGANIZATIONAL",
      count: organizationalExperience.length,
    },
  ];

  const isOrg = activeTab === "org";
  const items = isOrg ? organizationalExperience : workExperience;

  return (
    <section className="section-wrap section-block" id="experience">
      <div className="exp-header-row">
        <SectionHeading
          index="04"
          eyebrow={t("EXPERIENCE")}
          tone="coral"
          title={
            <>
              Built through
              <br />
              <em>real operations.</em>
            </>
          }
        />

        <div className="filter-tabs" role="tablist" aria-label={t("Experience category")}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {isActive && (
                  <motion.div
                    layoutId="exp-tab-pill"
                    className="filter-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>
                  {t(tab.label)}
                  <em className="exp-tab-count mono">
                    {String(tab.count).padStart(2, "0")}
                  </em>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <TimelineTrack
          key={activeTab}
          items={items}
          isOrg={isOrg}
          reduceMotion={reduceMotion}
        />
      </AnimatePresence>
    </section>
  );
}