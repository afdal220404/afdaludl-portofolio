// ============================================================================
// EDUCATION, CERTIFICATIONS & COURSES DATA
// - Foto kampus: ubah `education.campusPhoto.src` ke file di `public/images/credential/`.
// - Logo kampus: ubah `education.logo.src` ke file di `public/images/credential/`.
// - Foto wisuda: taruh di `public/images/profile/` lalu ubah `education.photo.src`
// - Foto bukti sertifikat/kursus: taruh di `public/images/certificates/` lalu
//   ubah `image` pada masing-masing item di `certifications` atau `courses`.
// ============================================================================

export const education = {
  institution: "Politeknik Caltex Riau",
  logo: {
    src: "/images/credential/logo%20pcr.webp",
    alt: "Politeknik Caltex Riau",
  },
  degree: "Informatics Engineering",
  period: "Aug 2022 – Nov 2026",
  gpa: "3.66 / 4.00",
  summary:
    "Completed an applied bachelor's degree focused on software development, information systems, and practical technology implementation. Gained hands-on experience in building web and mobile applications, designing database-driven systems, and developing software solutions through academic projects.",
  highlights: [
    "Graduated with a cumulative GPA of 3.66/4.00 in Applied Informatics Engineering.",
    "Developed an integrated web and Android Digital Examination System as a final project, combining Laravel, React, PHP Native REST API, and Kotlin.",
    "Served in the ITSA Student Association (2022–2026), including as Head of the Documentation Division, leading a five-member team and coordinating documentation and visual media activities.",
  ],
  campusPhoto: {
    src: "/images/credential/pcr.webp",
    alt: "Main campus building of Politeknik Caltex Riau",
  },
  photo: {
    src: "/images/profile/wisuda.jpeg",
    alt: "Afdaludl Zikri graduation portrait",
    tag: "CLASS OF 2026",
  },
};

export const certifications = [
  {
    id: "cert-bnsp",
    sequence: "01",
    type: "CERTIFICATION",
    filterGroup: "PROFESSIONAL",
    categoryLabel: "PROFESSIONAL CERTIFICATION",
    title: "Programmer Certification",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    period: "Aug 2026 – Aug 2029",
    image: "/images/certificates/programmer%20bnsp.png",
    imageAlt: "BNSP Programmer Certification proof",
  },
  {
    id: "cert-toeic",
    sequence: "02",
    type: "CERTIFICATION",
    filterGroup: "LANGUAGE",
    categoryLabel: "LANGUAGE PROFICIENCY",
    title: "TOEIC Certificate — Score 865",
    issuer: "Language Training Institution",
    period: "Feb 2026 – Feb 2028",
    image: "/images/certificates/toeic.jpg",
    imageAlt: "TOEIC Score 865 Certificate proof",
  },
  {
    id: "cert-mtcna",
    sequence: "03",
    type: "CERTIFICATION",
    filterGroup: "PROFESSIONAL",
    categoryLabel: "PROFESSIONAL CERTIFICATION",
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    period: "Jul 2024 – Jul 2027",
    image: "/images/certificates/mtcna.jpg",
    imageAlt: "MikroTik MTCNA Certification proof",
  },
];

export const courses = [
  {
    id: "course-ccna-intro",
    sequence: "04",
    type: "COURSE",
    filterGroup: "COURSE",
    categoryLabel: "NETWORKING COURSE",
    title: "CCNAv7: Introduction to Networks",
    issuer: "Completed Coursework",
    image: "/images/certificates/1.png",
    imageAlt: "CCNAv7 Introduction to Networks certificate proof",
  },
  {
    id: "course-ccna-srwe",
    sequence: "05",
    type: "COURSE",
    filterGroup: "COURSE",
    categoryLabel: "NETWORKING COURSE",
    title: "CCNAv7: Switching, Routing, and Wireless Essentials",
    issuer: "Completed Coursework",
    image: "/images/certificates/2.png",
    imageAlt: "CCNAv7 Switching, Routing, and Wireless Essentials certificate proof",
  },
  {
    id: "course-cybersecurity",
    sequence: "06",
    type: "COURSE",
    filterGroup: "COURSE",
    categoryLabel: "SECURITY COURSE",
    title: "Cybersecurity Essentials",
    issuer: "Completed Coursework",
    image: "/images/certificates/CyberSecurity%20Essentials.png",
    imageAlt: "Cybersecurity Essentials certificate proof",
  },
  {
    id: "course-net-defense",
    sequence: "07",
    type: "COURSE",
    filterGroup: "COURSE",
    categoryLabel: "SECURITY COURSE",
    title: "Network Defense Essentials",
    issuer: "Completed Coursework",
    image: "/images/certificates/Network%20Defense%20Essentials.jpeg",
    imageAlt: "Network Defense Essentials certificate proof",
  },
  {
    id: "course-ethical-hacking",
    sequence: "08",
    type: "COURSE",
    filterGroup: "COURSE",
    categoryLabel: "SECURITY COURSE",
    title: "Ethical Hacking Essentials",
    issuer: "Completed Coursework",
    image: "/images/certificates/Ethical%20Hacking%20Essentials.jpeg",
    imageAlt: "Ethical Hacking Essentials certificate proof",
  },
];
