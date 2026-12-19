import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { certifications, courses } from "../../data/credentials.js";
import SectionHeading from "../common/SectionHeading.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

function CertificateCard({ item, onPreview, reduceMotion }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isCert = item.type === "CERTIFICATION";

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      layout
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`Preview certificate: ${item.title}`}
      className={`cert-proof-card is-upgraded ${isCert ? "is-cert" : "is-course"}`}
      onPointerMove={handlePointerMove}
      onClick={(e) => onPreview(item, e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPreview(item, e.currentTarget);
        }
      }}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="cert-proof-frame">
        {!imgFailed && item.image ? (
          <img
            src={item.image}
            alt={item.imageAlt || item.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="cert-proof-fallback">
            <Award size={26} />
            <span className="mono">CERTIFICATE PROOF</span>
          </div>
        )}

        <div className="cert-proof-scrim" aria-hidden="true" />

        <span className="cert-proof-zoom" aria-hidden="true">
          <Maximize2 size={14} />
        </span>
      </div>

      <div className="cert-proof-body">
        <div className="cert-proof-meta mono">
          <span className="cert-type-label">
            {item.sequence} · {item.categoryLabel}
          </span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.issuer}</p>
        {item.period && (
          <p className="cert-proof-period mono">{item.period}</p>
        )}
      </div>
    </motion.article>
  );
}

export default function Certifications() {
  const { t } = useLanguage();
  const reduceMotion = false;
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  const openerRef = useRef(null);
  const closeRef = useRef(null);

  const allItems = useMemo(() => [...certifications, ...courses], []);

  const filterTabs = useMemo(
    () => [
      { id: "ALL", label: "ALL", count: allItems.length },
      {
        id: "PROFESSIONAL",
        label: "PROFESSIONAL",
        count: allItems.filter((item) => item.filterGroup === "PROFESSIONAL")
          .length,
      },
      {
        id: "LANGUAGE",
        label: "LANGUAGE",
        count: allItems.filter((item) => item.filterGroup === "LANGUAGE").length,
      },
      {
        id: "COURSE",
        label: "COURSES",
        count: allItems.filter((item) => item.filterGroup === "COURSE").length,
      },
    ],
    [allItems]
  );

  const filteredItems = useMemo(() => {
    if (activeFilter === "ALL") return allItems;
    return allItems.filter((item) => item.filterGroup === activeFilter);
  }, [activeFilter, allItems]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const selected = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;
  const canNavigate = filteredItems.length > 1;

  const openPreview = useCallback((item, openerEl) => {
    openerRef.current = openerEl;
    setModalImgFailed(false);
    setSelectedId(item.id);
  }, []);

  const closePreview = useCallback(() => {
    setSelectedId(null);
  }, []);

  const goPrev = useCallback(() => {
    if (!canNavigate) return;
    setModalImgFailed(false);
    const nextIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[nextIdx].id);
  }, [canNavigate, filteredItems, selectedIndex]);

  const goNext = useCallback(() => {
    if (!canNavigate) return;
    setModalImgFailed(false);
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIdx].id);
  }, [canNavigate, filteredItems, selectedIndex]);

  useEffect(() => {
    if (!selected) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") closePreview();
      else if (e.key === "ArrowLeft" && canNavigate) goPrev();
      else if (e.key === "ArrowRight" && canNavigate) goNext();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [selected, canNavigate, closePreview, goPrev, goNext]);

  const previewModal = (
    <AnimatePresence>
      {selected && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePreview}
        >
          <motion.div
            className={`project-modal cert-lightbox ${
              selected.type === "CERTIFICATION" ? "is-cert" : "is-course"
            }`}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              ref={closeRef}
              className="modal-close"
              onClick={closePreview}
              aria-label="Close certificate preview"
            >
              <X size={18} />
            </button>

            <div className="modal-header-meta">
              <span className="eyebrow cert-modal-badge">
                {selected.type === "CERTIFICATION" && <BadgeCheck size={13} />}
                {selected.categoryLabel || selected.type}
              </span>
              {selected.period && (
                <span className="modal-period mono">{selected.period}</span>
              )}
            </div>

            <h3 id="cert-modal-title">{selected.title}</h3>
            <div className="modal-client">
              {selected.issuer}
              {selected.credentialId && (
                <span className="cert-credential-id mono">
                  ID: {selected.credentialId}
                </span>
              )}
            </div>

            <div className="cert-lightbox-image">
              {!modalImgFailed && selected.image ? (
                <img
                  src={selected.image}
                  alt={selected.imageAlt || selected.title}
                  onError={() => setModalImgFailed(true)}
                />
              ) : (
                <div className="cert-proof-fallback is-modal">
                  <Award size={36} />
                  <span className="mono">PREVIEW UNAVAILABLE</span>
                </div>
              )}
            </div>

            <div className="cert-modal-footer">
              <div className="cert-modal-nav">
                <button
                  type="button"
                  className="cert-nav-btn"
                  onClick={goPrev}
                  disabled={!canNavigate}
                  aria-label="Previous credential"
                >
                  <ChevronLeft size={16} />
                  <span>PREV</span>
                </button>
                <span className="cert-nav-counter mono">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="cert-nav-btn"
                  onClick={goNext}
                  disabled={!canNavigate}
                  aria-label="Next credential"
                >
                  <span>NEXT</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              {selected.verifyUrl && (
                <a
                  className="button button-primary cert-verify-btn"
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  VERIFY CREDENTIAL <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section className="section-wrap section-block" id="certifications">
      <SectionHeading
        index="06"
        eyebrow="CERTIFICATIONS & COURSES"
        title={
          <>
            Professional credentials
            <br />
            <em>&amp; continuous learning.</em>
          </>
        }
        description={t("Professional certifications, English proficiency, and completed technical courses covering software development, networking, and cybersecurity.")}
      />

      <div className="projects-toolbar">
        <div
          className="filter-tabs"
          role="tablist"
          aria-label="Filter certifications and courses"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {isActive && (
                  <motion.div
                    layoutId="cert-filter-pill"
                    className="filter-tab-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>
                  {tab.label}
                  <em className="cert-tab-count mono">
                    {String(tab.count).padStart(2, "0")}
                  </em>
                </span>
              </button>
            );
          })}
        </div>

        <span className="projects-count mono">
          SHOWING {String(filteredItems.length).padStart(2, "0")} OF{" "}
          {String(allItems.length).padStart(2, "0")}
        </span>
      </div>

      <motion.div layout className="certs-showcase-grid">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <CertificateCard
              key={item.id}
              item={item}
              onPreview={openPreview}
              reduceMotion={reduceMotion}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {typeof document !== "undefined" &&
        createPortal(previewModal, document.body)}
    </section>
  );
}