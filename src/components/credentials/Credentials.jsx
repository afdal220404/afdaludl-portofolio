import { useState } from "react";
import { motion } from "motion/react";
import { Building2, GraduationCap } from "lucide-react";
import { education } from "../../data/credentials.js";
import SectionHeading from "../common/SectionHeading.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

export default function Credentials() {
  const { t } = useLanguage();
  const [gradFailed, setGradFailed] = useState(false);
  const [campusFailed, setCampusFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section className="section-wrap section-block" id="education">
      <SectionHeading
        index="05"
        eyebrow="ACADEMIC FOUNDATION"
        tone="indigo"
        title={
          <>
            Education & academic
            <br />
            <em>background.</em>
          </>
        }
      />

      <div className="edu-editorial">
        {/* Grid Utama: Kiri (Info + Banner Kampus), Kanan (Foto Wisuda Tinggi) */}
        <div className="edu-editorial-grid">
          <div className="edu-left-stack">
            {/* 1. Info Utama */}
            <motion.div
              className="edu-intro-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="edu-intro-top">
                {education.logo?.src && !logoFailed ? (
                  <div className="edu-logo-plate">
                    <img
                      src={education.logo.src}
                      alt={education.logo.alt || education.institution}
                      loading="lazy"
                      onError={() => setLogoFailed(true)}
                    />
                  </div>
                ) : (
                  <h3>{education.institution}</h3>
                )}
                <div className="edu-gpa-inline">
                  <span className="mono">{t("GPA")}</span>
                  <strong>{education.gpa}</strong>
                </div>
              </div>

              <div className="edu-brand-heading">
                <span className="edu-period-pill mono">
                  <GraduationCap size={14} />
                  {t(education.period).toUpperCase()}
                </span>
                <p className="edu-degree-title">{t(education.degree)}</p>
              </div>

              {education.summary && (
                <p className="edu-editorial-summary">{t(education.summary)}</p>
              )}
            </motion.div>

            {/* 2. Foto Gedung Kampus Panorama (Tajam & Tidak Tertutup Teks) */}
            <motion.div
              className="edu-campus-banner"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {!campusFailed && education.campusPhoto?.src ? (
                <img
                  src={education.campusPhoto.src}
                  alt={education.campusPhoto.alt || education.institution}
                  loading="lazy"
                  onError={() => setCampusFailed(true)}
                />
              ) : (
                <div className="edu-banner-fallback">
                  <Building2 size={28} strokeWidth={1.3} />
                  <span className="mono">CAMPUS PHOTO</span>
                </div>
              )}
              <div className="edu-banner-scrim" aria-hidden="true" />
              <span className="edu-banner-caption mono">
                {education.institution.toUpperCase()}
              </span>
            </motion.div>
          </div>

          {/* 3. Foto Wisuda Tinggi di Sisi Kanan */}
          <motion.div
            className="edu-portrait-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {!gradFailed && education.photo?.src ? (
              <img
                src={education.photo.src}
                alt={education.photo.alt || "Graduation portrait"}
                loading="lazy"
                onError={() => setGradFailed(true)}
              />
            ) : (
              <div className="edu-banner-fallback">
                <GraduationCap size={34} />
                <span className="mono">GRADUATION PHOTO</span>
              </div>
            )}
            <div className="edu-portrait-scrim" aria-hidden="true" />
            {education.photo?.tag && (
              <span className="edu-portrait-tag mono">{education.photo.tag}</span>
            )}
          </motion.div>
        </div>

        {/* Baris Bawah: 3 Highlights Minimalis Berbasis Garis (Tanpa Kotak) */}
        {education.highlights?.length > 0 && (
          <div className="edu-highlights-strip">
            {education.highlights.map((item, idx) => (
              <motion.div
                className="edu-highlight-col"
                key={item}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="edu-highlight-num mono">0{idx + 1}</span>
                <p>{t(item)}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}