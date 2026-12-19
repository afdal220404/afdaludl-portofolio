import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

export default function ExperienceGallery({
  photos = [],
  intervalMs = 3400,
  autoPlay = true,
}) {
  const { t } = useLanguage();
  const reduceMotion = false;
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [failed, setFailed] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const openerRef = useRef(null);
  const closeRef = useRef(null);

  const count = photos.length;
  const safeIndex = count ? index % count : 0;
  const isPlaying = autoPlay && count > 1 && isHovered && !lightboxOpen && !reduceMotion;

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(next, intervalMs);
    return () => clearInterval(timer);
  }, [isPlaying, intervalMs, next]);

  // Kontrol keyboard & lock scroll saat Lightbox terbuka
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft" && count > 1) prev();
      else if (e.key === "ArrowRight" && count > 1) next();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [lightboxOpen, count, prev, next]);

  if (!count) return null;

  const current = photos[safeIndex];
  const isBroken = failed[safeIndex];

  const handleDragEnd = (_, info) => {
    if (count <= 1) return;
    if (info.offset.x < -45) next();
    else if (info.offset.x > 45) prev();
  };

  const lightbox = (
    <AnimatePresence>
      {lightboxOpen && (
        <motion.div
          className="exp-lightbox-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={t("Expanded documentation photo")}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            ref={closeRef}
            className="exp-lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label={t("Close photo preview")}
          >
            <X size={20} />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                className="exp-lightbox-nav prev"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label={t("Previous photo")}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="exp-lightbox-nav next"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label={t("Next photo")}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <motion.div
            className="exp-lightbox-content"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {!isBroken && current.src ? (
              <img
                src={current.src}
                alt={t(current.alt || "Experience photo")}
              />
            ) : (
              <div className="exp-gallery-fallback">
                <ImageIcon size={32} />
                <span>
                  {t("PHOTO SLOT")} {String(safeIndex + 1).padStart(2, "0")}
                </span>
              </div>
            )}

            <div className="exp-lightbox-meta">
              <span className="mono">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
              {current.caption && <p>{t(current.caption)}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div
      className="exp-gallery"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={t("Experience documentation gallery")}
    >
      <div className="exp-gallery-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${safeIndex}-${current.src}`}
            className="exp-gallery-slide"
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {!isBroken && current.src ? (
              <img
                src={current.src}
                alt={t(current.alt || "Experience photo")}
                loading="lazy"
                draggable={false}
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setLightboxOpen(true);
                }}
                onError={() =>
                  setFailed((prevFailed) => ({ ...prevFailed, [safeIndex]: true }))
                }
              />
            ) : (
              <div className="exp-gallery-fallback">
                <ImageIcon size={24} />
                <span>
                  {t("PHOTO SLOT")} {String(safeIndex + 1).padStart(2, "0")}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="exp-gallery-topbar">
          <span className="exp-gallery-counter">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>

          <div className="exp-gallery-top-actions">
            {autoPlay && count > 1 && (
              <span className={`exp-gallery-status ${!isPlaying ? "is-paused" : ""}`}>
                <i />
                {t(isPlaying ? "AUTO" : "PAUSED")}
              </span>
            )}

            {!isBroken && current.src && (
              <button
                type="button"
                className="exp-gallery-expand"
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setLightboxOpen(true);
                }}
                aria-label={t("Expand photo")}
              >
                <Maximize2 size={13} />
              </button>
            )}
          </div>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              className="exp-gallery-nav prev"
              onClick={prev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="exp-gallery-nav next"
              onClick={next}
              aria-label="Next photo"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        <div className="exp-gallery-footer">
          {current.caption && (
            <p className="exp-gallery-caption">{t(current.caption)}</p>
          )}
          {count > 1 && (
            <div
              className="exp-gallery-dots"
              role="group"
              aria-label={t("Slide indicators")}
            >
              {photos.map((photo, idx) => (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  aria-current={idx === safeIndex ? "true" : undefined}
                  aria-label={`${t("View photo")} ${idx + 1}`}
                  className={`exp-gallery-dot ${idx === safeIndex ? "is-active" : ""}`}
                  onClick={() => setIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Progress bar tipis di bagian paling bawah */}
        {isPlaying && (
          <motion.span
            key={`progress-${safeIndex}`}
            className="exp-gallery-progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: intervalMs / 1000, ease: "linear" }}
            aria-hidden="true"
          />
        )}
      </div>

      {typeof document !== "undefined" && createPortal(lightbox, document.body)}
    </div>
  );
}