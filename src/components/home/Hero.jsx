import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { profile } from "../../data/profile.js";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

const ORBIT_SIZE = 600;
const ORBIT_PERIOD = 24000;

function createRoundedOrbitPath(x, y, width, height, radius) {
  const right = x + width;
  const bottom = y + height;
  const corner = Math.min(radius, width / 2, height / 2);

  return [
    `M ${x + corner} ${y}`,
    `H ${right - corner}`,
    `Q ${right} ${y} ${right} ${y + corner}`,
    `V ${bottom - corner}`,
    `Q ${right} ${bottom} ${right - corner} ${bottom}`,
    `H ${x + corner}`,
    `Q ${x} ${bottom} ${x} ${bottom - corner}`,
    `V ${y + corner}`,
    `Q ${x} ${y} ${x + corner} ${y}`,
    "Z",
  ].join(" ");
}

const rise = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay: 0.1 + i * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const heroHighlights = [
  { label: "FOCUS", value: "Development · Analysis · Quality" },
  { label: "EDUCATION", value: "Informatics Engineering" },
  { label: "GPA", value: "3.66 / 4.00" },
];

function PortraitOrbit({ frameRef }) {
  const uid = useId().replace(/:/g, "");
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const satelliteRef = useRef(null);
  const pathLengthRef = useRef(0);
  const [viewSize, setViewSize] = useState({
    width: ORBIT_SIZE,
    height: ORBIT_SIZE,
  });
  const gradientId = `portrait-orbit-gradient-${uid}`;

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!stage || !frame) return;

    const updateGeometry = () => {
      const stageRect = stage.getBoundingClientRect();
      const frameRect = frame.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;

      const width = stageRect.width;
      const height = stageRect.height;
      setViewSize((current) =>
        Math.abs(current.width - width) < 0.25 &&
        Math.abs(current.height - height) < 0.25
          ? current
          : { width, height },
      );

      const gapX = 18;
      const gapY = Math.max(
        14,
        Math.min(22, (height - frameRect.height) / 2 - 5),
      );
      const x = frameRect.left - stageRect.left - gapX;
      const y = frameRect.top - stageRect.top - gapY;
      const pathWidth = frameRect.width + gapX * 2;
      const pathHeight = frameRect.height + gapY * 2;
      const frameRadius =
        Number.parseFloat(window.getComputedStyle(frame).borderTopLeftRadius) ||
        0;
      const radius = Math.min(
        frameRadius + Math.min(gapX, gapY),
        pathWidth / 2,
        pathHeight / 2,
      );
      const path = createRoundedOrbitPath(
        x,
        y,
        pathWidth,
        pathHeight,
        radius,
      );

      trackRef.current?.setAttribute("d", path);
      pathLengthRef.current = trackRef.current?.getTotalLength() ?? 0;
    };

    updateGeometry();
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateGeometry);
    resizeObserver?.observe(stage);
    resizeObserver?.observe(frame);
    window.addEventListener("resize", updateGeometry, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateGeometry);
    };
  }, [frameRef]);

  useEffect(() => {
    let animationFrame;
    const startedAt = performance.now();

    const animateSatellite = (time) => {
      const path = trackRef.current;
      const satellite = satelliteRef.current;
      const pathLength = pathLengthRef.current;

      if (path && satellite && pathLength > 0) {
        const progress = ((time - startedAt) % ORBIT_PERIOD) / ORBIT_PERIOD;
        const point = path.getPointAtLength(pathLength * progress);
        satellite.setAttribute("cx", String(point.x));
        satellite.setAttribute("cy", String(point.y));
      }

      animationFrame = window.requestAnimationFrame(animateSatellite);
    };

    animationFrame = window.requestAnimationFrame(animateSatellite);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="portrait-orbit" ref={stageRef} aria-hidden="true">
      <div className="orbit-aura" />
      <svg
        className="portrait-orbit-svg"
        viewBox={`0 0 ${viewSize.width} ${viewSize.height}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="var(--orbit-primary)" stopOpacity="0.55" />
            <stop offset="42%" stopColor="var(--orbit-secondary)" stopOpacity="0.72" />
            <stop offset="50%" stopColor="var(--orbit-highlight)" stopOpacity="0.86" />
            <stop offset="58%" stopColor="var(--orbit-secondary)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--orbit-primary)" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        <path
          ref={trackRef}
          className="portrait-orbit-track"
          stroke={`url(#${gradientId})`}
          d=""
        />
        <circle
          ref={satelliteRef}
          className="portrait-orbit-satellite"
          cx="0"
          cy="0"
          r="3.5"
        />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const reduceMotion = false;
  const portraitFrameRef = useRef(null);
  const [heroBgFailed, setHeroBgFailed] = useState(false);

  // Interactive 3D parallax halus saat hover di area portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.4 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const stageX = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const stageY = useTransform(smoothY, [-0.5, 0.5], [-2.5, 2.5]);

  const handlePointerMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="hero section-wrap hero-has-bg" id="home">
      {/* Foto background halus di belakang "BUILDING DIGITAL. SYSTEMS." */}
      {!heroBgFailed && profile.heroBg?.src && (
        <div className="hero-copy-bg" aria-hidden="true">
          <img
            src={profile.heroBg.src}
            alt={profile.heroBg.alt || ""}
            onError={() => setHeroBgFailed(true)}
          />
        </div>
      )}

      <div className="hero-main">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            variants={reduceMotion ? undefined : rise}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            custom={0}
          >
            {profile.roleBadge}
          </motion.p>

          <div className="hero-title" aria-label={profile.headline.join(" ")}>
            <motion.div
              variants={reduceMotion ? undefined : rise}
              initial={reduceMotion ? false : "hidden"}
              animate={reduceMotion ? undefined : "visible"}
              custom={1}
            >
              {profile.headline[0]}
            </motion.div>
            <motion.div
              className="accent-line"
              variants={reduceMotion ? undefined : rise}
              initial={reduceMotion ? false : "hidden"}
              animate={reduceMotion ? undefined : "visible"}
              custom={2}
            >
              {profile.headline[1]}
              <span className="title-period">.</span>
            </motion.div>
            <motion.div
              variants={reduceMotion ? undefined : rise}
              initial={reduceMotion ? false : "hidden"}
              animate={reduceMotion ? undefined : "visible"}
              custom={3}
            >
              {profile.headline[2]}
            </motion.div>
          </div>

          <motion.p
            className="hero-description"
            variants={reduceMotion ? undefined : rise}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            custom={4}
          >
            {t("Hi, I'm")} <strong>{profile.name}</strong> — {t(profile.heroSummary)}
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={reduceMotion ? undefined : rise}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            custom={5}
          >
            <a className="button button-primary" href="#projects">
              VIEW PROJECTS <ArrowUpRight size={16} />
            </a>
            {profile.cvUrl ? (
              <a
                className="button button-ghost"
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
              >
                DOWNLOAD CV <FileText size={15} />
              </a>
            ) : (
              <a className="text-link" href="#contact">
                CONTACT ME <ArrowUpRight size={15} />
              </a>
            )}
          </motion.div>
        </div>

        <motion.div
          className="portrait-wrap"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={reduceMotion ? undefined : { perspective: 1000 }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <motion.div
            className="portrait-stage"
            style={reduceMotion ? undefined : { rotateX, rotateY, x: stageX, y: stageY }}
          >
            <PortraitOrbit frameRef={portraitFrameRef} />
            <motion.div
              className="portrait-frame"
              ref={portraitFrameRef}
            >
              <img src={profile.portrait.src} alt={profile.portrait.alt} />
              <div className="portrait-availability">
                <span className="portrait-availability-dot" aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>
              <span className="portrait-label">{profile.portrait.tag}</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero-spec-strip"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={reduceMotion ? undefined : { duration: 0.7, delay: 0.55 }}
      >
        {heroHighlights.map((item, idx) => (
          <div className="hero-spec-item" key={item.label}>
            <span className="hero-spec-label mono">
              <i className="hero-spec-index">0{idx + 1}</i>
              {t(item.label)}
            </span>
            <strong className={item.label === "GPA" ? "is-accent" : undefined}>
              {t(item.value)}
            </strong>
          </div>
        ))}
      </motion.div>

      <div className="hero-bottom">
        <div className="social-links">
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <span className="social-line" />
          <span className="mono">FIND ME ONLINE</span>
        </div>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
        <span className="mono hero-index">01 — 07</span>
      </div>
    </section>
  );
}