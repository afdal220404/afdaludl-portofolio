import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { profile } from "../../data/profile.js";
import SectionHeading from "../common/SectionHeading.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

const quickTopics = [
  {
    label: "Full-Time Opportunity",
    subject: "Full-Time Opportunity",
  },
  {
    label: "Freelance Project",
    subject: "Freelance Project Inquiry",
  },
  {
    label: "Collaboration",
    subject: "Let's Collaborate",
  },
];

const cvFiles = [
  {
    label: "Software Developer",
    href: "/CV%20Software%20Developer.pdf",
    filename: "CV Software Developer.pdf",
  },
  {
    label: "System Analyst",
    href: "/CV%20Afdal%20System%20Analyst.pdf",
    filename: "CV Afdal System Analyst.pdf",
  },
  {
    label: "QA Engineer",
    href: "/CV%20Afdal%20QA.pdf",
    filename: "CV Afdal QA.pdf",
  },
];

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const reduceMotion = false;

  const photoSrc = profile.contact.photo?.src || profile.portrait?.src;
  const photoAlt = profile.contact.photo?.alt || profile.name;

  const whatsappPhone = (profile.contact.phone || "")
    .replace(/\D/g, "")
    .replace(/^0/, "62");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const socialItems = [
    {
      label: "LinkedIn",
      sub: "Connect professionally",
      href: profile.contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: "GitHub",
      sub: "Explore my projects and source code",
      href: profile.contact.github,
      icon: Github,
      external: true,
    },
    {
      label: "Email",
      sub: "Send me a direct message",
      href: `mailto:${profile.contact.email}`,
      icon: Mail,
      external: false,
    },
    ...(whatsappPhone
      ? [
          {
            label: "WhatsApp",
            sub: "Let's chat directly",
            href: `https://api.whatsapp.com/send?phone=${whatsappPhone}`,
            icon: MessageCircle,
            external: true,
          },
        ]
      : []),
    ...(profile.cvUrl
      ? [
          {
            label: "Resume PDF",
            sub: "View full CV",
            href: profile.cvUrl,
            icon: FileText,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <section className="section-wrap section-block contact-section" id="contact">
      <SectionHeading
        index="07"
        eyebrow="HAVE SOMETHING IN MIND?"
        tone="indigo"
        title={
          <>
            Let's build something useful.
            <br />
            <em>Together.</em>
          </>
        }
      />

      <motion.div
        className="contact-card is-split"
        initial={reduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="contact-aurora" aria-hidden="true" />

        {/* KOLOM KIRI: Foto besar dengan gradasi transparan ke kanan */}
        <div className="contact-media">
          <div className="contact-photo-layer" aria-hidden="true">
            {!photoFailed && photoSrc ? (
              <img
                src={photoSrc}
                alt={photoAlt}
                loading="lazy"
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div className="contact-photo-fallback">
                <span>{profile.name?.charAt(0) || "A"}</span>
              </div>
            )}
          </div>

        </div>

        {/* KOLOM KANAN: Layout konten yang disusun ulang */}
        <div className="contact-content">
          <div className="contact-intro">
            <span className="mono contact-reply-meta">
              {profile.name} · Typically replies within 24 hours
            </span>
            <p>
              {t("Open to Software Developer, System Analyst, and QA Engineer opportunities, as well as freelance projects and technical collaborations.")}
            </p>
          </div>

          <div className="contact-email-stage">
            <a
              className="contact-email-big"
              href={`mailto:${profile.contact.email}`}
            >
              <span>{profile.contact.email}</span>
              <ArrowUpRight className="contact-email-arrow" />
            </a>

            <div className="contact-cta-row">
              <a
                className="button button-primary"
                href={`mailto:${profile.contact.email}?subject=${encodeURIComponent(
                  "Hello " + profile.name
                )}`}
              >
                <Send size={15} /> START A CONVERSATION
              </a>

              <button
                type="button"
                className={`copy-btn is-upgraded ${copied ? "is-copied" : ""}`}
                onClick={handleCopy}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "COPIED!" : "COPY EMAIL"}
              </button>
            </div>
          </div>

          <div className="contact-topics">
            <span className="mono contact-topics-label">QUICK TOPICS</span>
            <div className="contact-topics-list">
              {quickTopics.map((topic) => (
                <a
                  key={topic.label}
                  className="contact-topic-chip"
                  href={`mailto:${profile.contact.email}?subject=${encodeURIComponent(
                    topic.subject
                  )}`}
                >
                  {t(topic.label)}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <div className="contact-connect">
            <span className="mono contact-topics-label">{t("DOWNLOAD CV")}</span>
            <div className="contact-cv-grid">
              {cvFiles.map(({ label, href, filename }) => (
                <a
                  key={label}
                  className="contact-cv-link"
                  href={href}
                  download={filename}
                >
                  <span>{t(label)}</span>
                  <span className="contact-cv-action">
                    <small>PDF</small>
                    <Download size={15} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-connect">
            <span className="mono contact-topics-label">CONNECT</span>
            <div className="contact-socials-grid">
              {socialItems.map(({ label, sub, href, icon: Icon, external }) => (
                <a
                  key={label}
                  className="contact-social-card"
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <span className="contact-social-icon">
                    <Icon size={16} />
                  </span>
                  <span className="contact-social-text">
                    <strong>{label}</strong>
                    <small>{sub}</small>
                  </span>
                  <ArrowUpRight size={15} className="contact-social-arrow" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}