import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Code2, Image as ImageIcon, Monitor, Smartphone, Webhook, X } from "lucide-react";
import { projectCategories, projects } from "../../data/projects.js";
import SectionHeading from "../common/SectionHeading.jsx";
import TechIcon from "../expertise/TechIcon.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";
import {
  Building2,
  Calendar,
} from "lucide-react";


function ProjectPhotoSlider({
  photos = [],
  intervalMs = 3600,
  autoPlay = false,
  autoPlayOnHover = false,
  showControls = true,
  stopCardClick = false,
  className = "",
}) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [failed, setFailed] = useState({});
  const reduceMotion = false;

  const count = photos.length;
  const isAutoPlayActive =
    autoPlay && (!autoPlayOnHover || isHovered) && !reduceMotion;

  useEffect(() => {
    if (count <= 1 || !isAutoPlayActive) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [count, intervalMs, isAutoPlayActive]);

  if (!count) return null;

  const safeIndex = index % count;
  const current = photos[safeIndex];
  const isBroken = failed[safeIndex];

  const handleAction = (e, fn) => {
    if (stopCardClick) e.stopPropagation();
    fn();
  };

  return (
    <div
      className={`proj-slider ${className}`}
      data-autoplay-active={isAutoPlayActive}
      style={{ "--slider-duration": `${intervalMs}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${safeIndex}-${current.src}`}
          className="proj-slider-slide"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          {!isBroken && current.src ? (
            <img
              src={current.src}
              alt={t(current.alt || "Project preview")}
              loading="lazy"
              onError={() =>
                setFailed((prev) => ({ ...prev, [safeIndex]: true }))
              }
            />
          ) : (
            <div className="proj-slider-fallback">
              <ImageIcon size={24} />
              <span>
                PREVIEW {String(safeIndex + 1).padStart(2, "0")}
              </span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {autoPlay && count > 1 && (
        <div className="proj-slider-progress" aria-hidden="true">
          <span key={safeIndex} />
        </div>
      )}

      {showControls && count > 1 && (
        <>
          <button
            type="button"
            className="proj-slider-nav prev"
            onClick={(e) =>
              handleAction(e, () => setIndex((i) => (i - 1 + count) % count))
            }
            aria-label="Previous project image"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            className="proj-slider-nav next"
            onClick={(e) =>
              handleAction(e, () => setIndex((i) => (i + 1) % count))
            }
            aria-label="Next project image"
          >
            <ChevronRight size={15} />
          </button>

          <div
            className="proj-slider-dots"
            onClick={(e) => {
              if (stopCardClick) e.stopPropagation();
            }}
          >
            {photos.map((photo, idx) => (
              <button
                key={`${photo.src}-${idx}`}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                className={`proj-slider-dot ${idx === safeIndex ? "is-active" : ""}`}
                onClick={(e) => handleAction(e, () => setIndex(idx))}
              />
            ))}
          </div>
        </>
      )}

      {current.caption && (
        <span className="proj-slider-caption">{t(current.caption)}</span>
      )}
    </div>
  );
}

const architectureIcons = {
  web: Monitor,
  api: Webhook,
  android: Smartphone,
};

function ProjectArchitecture({ nodes }) {
  const { t } = useLanguage();
  return (
    <div
      className="project-architecture"
      role="img"
      aria-label={`${t("System flow")}: ${nodes
        .map((node) => `${t(node.title)} ${t("using")} ${node.tools.join(", ")}`)
        .join(" to ")}`}
    >
      <span className="architecture-label">{t("SYSTEM FLOW")}</span>
      <div className="architecture-flow">
        {nodes.map((node, index) => {
          const Icon = architectureIcons[node.kind];
          return (
            <div className="architecture-step" key={node.title}>
              <div className={`architecture-node architecture-node-${node.kind}`}>
                <span className="architecture-node-icon"><Icon size={19} strokeWidth={1.6} /></span>
                <strong>{t(node.title)}</strong>
                <span className="architecture-tools">
                  {node.tools.map((tool) => (
                    <span key={tool}>
                      <TechIcon name={tool} size={12} /> {tool}
                    </span>
                  ))}
                </span>
              </div>
              {index < nodes.length - 1 && (
                <span className="architecture-connector" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ClientIdentity({
  client,
  period,
  logo,
  logoFit = "contain",
  size = "card",
}) {
  const { t } = useLanguage();
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className={`project-identity is-${size}`}>
      <div
        className={`project-client-logo ${logoFit === "cover" ? "is-cover" : ""}`}
        aria-hidden="true"
      >
        {!logoFailed && logo ? (
          <img
            src={logo}
            alt={`${t(client)} logo`}
            loading="lazy"
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <Building2 size={size === "modal" ? 19 : 16} strokeWidth={1.7} />
        )}
      </div>

      <div className="project-identity-text">
        <strong className="project-identity-name">{t(client)}</strong>
        {period && (
          <span className="project-identity-period mono">
            <Calendar size={size === "modal" ? 12 : 11} />
            {t(period)}
          </span>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, totalCount, onOpen, isFeatured = false }) {
  const { t } = useLanguage();
  const reduceMotion = false;
  const slideList =
    project.photos?.length > 0
      ? project.photos
      : project.image
      ? [{ src: project.image, alt: project.imageAlt }]
      : [];

  return (
    <motion.div
      layout
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`Open case study: ${t(project.title)}`}
      className={
        `project-card ${project.accentTone ? `tone-${project.accentTone}` : ""} ${
          isFeatured ? "is-featured" : ""
        }`
      }
      onClick={(event) => onOpen(project, event.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project, e.currentTarget);
        }
      }}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
      whileHover={{ y: -2 }}
      transition={{ duration: isFeatured ? 0.32 : 0.28 }}
    >
      {(slideList.length > 0 || (isFeatured && project.architecture?.length > 0)) && (
      <div className="project-visual-stack">
      {slideList.length > 0 && (
        <div className="project-image">
          <ProjectPhotoSlider
            photos={slideList}
            autoPlay
            autoPlayOnHover
            stopCardClick
          />
          <span className="project-number">
            {project.number} / {String(totalCount).padStart(2, "0")}
          </span>
          <span className="project-open" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
      )}
      {isFeatured && project.architecture?.length > 0 && (
        <ProjectArchitecture nodes={project.architecture} />
      )}
      </div>
      )}

      <div className="project-copy">
        {isFeatured && <span className="project-feature-label">FEATURED PROJECT</span>}
        <div className="project-meta">
          <span>{t(project.category)}</span>
          {project.impact && <span>{t(project.impact)}</span>}
        </div>

        <h3>{t(project.title)}</h3>
        <div className="project-client">
          <ClientIdentity
            client={project.client}
            period={project.period}
            logo={project.clientLogo}
            logoFit={project.clientLogoFit}
            size="card"
          />
        </div>
        <p>{t(project.description)}</p>

        <div className="tag-list">
          {project.stack.slice(0, 4).map((tag) => (
            <span className="tech-pill" key={tag}>
              <TechIcon name={tag} size={13} />
              <span>{tag}</span>
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="tech-pill">+{project.stack.length - 4}</span>
          )}
        </div>

        <span className="project-action" aria-hidden="true">
          OPEN CASE STUDY <ArrowUpRight size={14} />
        </span>
      </div>

    </motion.div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selected, setSelected] = useState(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);
  const reduceMotion = false;

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  const regularProjects = useMemo(
    () => projects.filter((p) => !p.featured),
    []
  );

  const filteredFeatured = useMemo(() => {
    if (activeCategory === "ALL") return featuredProjects;
    return featuredProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, featuredProjects]);

  const filteredRegular = useMemo(() => {
    if (activeCategory === "ALL") return regularProjects;
    return regularProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, regularProjects]);

  const visibleProjects = [...filteredFeatured, ...filteredRegular];
  const selectedIndex = selected
    ? visibleProjects.findIndex((project) => project.number === selected.number)
    : -1;
  const previousProject =
    selectedIndex >= 0
      ? visibleProjects[
          (selectedIndex - 1 + visibleProjects.length) % visibleProjects.length
        ]
      : null;
  const nextProject =
    selectedIndex >= 0
      ? visibleProjects[(selectedIndex + 1) % visibleProjects.length]
      : null;

  useEffect(() => {
    if (!selected) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const main = document.querySelector("main");
    const wasMainInert = main?.inert ?? false;
    if (main) main.inert = true;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = document.querySelector(".project-modal");
      const focusable = dialog?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (main) main.inert = wasMainInert;
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [selected]);

  const modalContent = (
    <AnimatePresence>
      {selected && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            className={`project-modal ${selected.accentTone ? `tone-${selected.accentTone}` : ""}`}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
            transition={reduceMotion ? undefined : { duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              ref={closeButtonRef}
              onClick={() => setSelected(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="modal-header-meta">
              <span className="eyebrow">{t(selected.category)}</span>
              <span className="modal-period">{t(selected.period)}</span>
            </div>

            <h3 id="modal-project-title">{t(selected.title)}</h3>
            <ClientIdentity
              client={selected.client}
              period={selected.period}
              logo={selected.clientLogo}
              logoFit={selected.clientLogoFit}
              size="modal"
            />
            {selected.photos?.length > 0 && (
              <div className="modal-gallery">
                <ProjectPhotoSlider
                  key={selected.number}
                  photos={selected.photos}
                  intervalMs={3200}
                  autoPlay
                />
              </div>
            )}

            {selected.impact && (
              <div className="modal-impact-box">
                <span>{t("KEY OUTCOME")}</span>
                <strong>{t(selected.impact)}</strong>
              </div>
            )}

            <p>{t(selected.overview || selected.description)}</p>

            {selected.architecture?.length > 0 && (
              <ProjectArchitecture nodes={selected.architecture} />
            )}

            {selected.highlights?.length > 0 && (
              <>
                <h4>{t("KEY CONTRIBUTIONS")}</h4>
                <ul className="modal-highlights">
                  {selected.highlights.map((item) => {
                    if (typeof item === "string") {
                      return <li key={item}>{t(item)}</li>;
                    }

                    return (
                      <li key={item.label}>
                        <strong>{t(item.label)}:</strong> {t(item.description)}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}

            <h4>{t("TECH STACK")}</h4>
            <div className="tag-list">
              {selected.stack.map((tag) => (
                <span className="tech-pill" key={tag}>
                  <TechIcon name={tag} size={13} />
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            {(selected.link || selected.repo) && (
              <div className="modal-actions">
                {selected.link && (
                  <a
                    className="button button-primary"
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VIEW LIVE PROJECT <ArrowUpRight size={16} />
                  </a>
                )}
                {selected.repo && (
                  <a
                    className="button button-ghost"
                    href={selected.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    SOURCE CODE <Code2 size={15} />
                  </a>
                )}
              </div>
            )}

            {selectedIndex >= 0 && visibleProjects.length > 1 && (
              <nav className="modal-project-nav" aria-label="Navigate between projects">
                <button
                  type="button"
                  aria-label={`Previous project: ${t(previousProject.title)}`}
                  onClick={() => setSelected(previousProject)}
                >
                  <ChevronLeft size={17} />
                  <span>
                    <small>PREVIOUS PROJECT</small>
                    <strong>{t(previousProject.title)}</strong>
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Next project: ${t(nextProject.title)}`}
                  onClick={() => setSelected(nextProject)}
                >
                  <span>
                    <small>NEXT PROJECT</small>
                    <strong>{t(nextProject.title)}</strong>
                  </span>
                  <ChevronRight size={17} />
                </button>
              </nav>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section className="section-wrap section-block" id="projects">
      <SectionHeading
        index="02"
        eyebrow="SELECTED PROJECTS"
        title={
          <>
            Systems built for
            <br />
            <em>measurable impact.</em>
          </>
        }
        description={t("From digital examination platforms to banking analytics tools, these projects reflect how I approach real-world challenges through software.")}
      />

      <div className="projects-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Filter projects by domain">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {isActive && (
                  <motion.div
                    layoutId="project-filter-pill"
                    className="filter-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>{t(category)}</span>
              </button>
            );
          })}
        </div>

        <span className="projects-count">
          SHOWING {String(filteredFeatured.length + filteredRegular.length).padStart(2, "0")} OF{" "}
          {String(featuredProjects.length + regularProjects.length).padStart(2, "0")}
        </span>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filteredFeatured.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
              totalCount={projects.length}
              onOpen={(item, opener) => {
                openerRef.current = opener;
                setSelected(item);
              }}
              isFeatured={Boolean(project.featured)}
            />
          ))}

          {filteredRegular.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
              totalCount={projects.length}
              onOpen={(item, opener) => {
                openerRef.current = opener;
                setSelected(item);
              }}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {typeof document !== "undefined" && createPortal(modalContent, document.body)}
    </section>
  );
}
