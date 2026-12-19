// ============================================================================
// WORK & ORGANIZATIONAL EXPERIENCE DATA
// Foto latar kartu ada di `bgPhoto`; foto dokumentasi galeri ada di `photos`.
// Simpan keduanya di `public/images/experience/`.
// Anda bisa menambahkan lebih dari 3 foto; slider akan berjalan otomatis.
// ============================================================================

export const workExperience = [
  {
    id: "brk-2026",
    period: "MAR 2026 – JUL 2026",
    duration: "5 MONTHS",
    role: "Software Developer Intern",
    company: "PT Bank Riau Kepri Syariah (Perseroda) · Pekanbaru",
    logo: "/images/experience/Logo_BRK_Syariah.png",
    tag: "TREASURY ANALYTICS",
    description:
      "Engineered a Python desktop analytics platform for Treasury analysts to evaluate DPK records across weekly, monthly, quarterly, and yearly periods on standard office hardware.",
    highlights: [
      "Replaced manual monthly Excel consolidation with an automated SQLite-backed ETL pipeline.",
      "Implemented Rolling Z-Score anomaly detection and Holt’s Linear Exponential Smoothing forecasting.",
      "Delivered interactive visualizations and executive PDF decision-support reporting.",
    ],
    bgPhoto: {
      src: "/images/experience/brk1.jpg",
      alt: "Menara Merdu BRK Syariah building exterior",
    },
    photos: [
      {
        src: "/images/experience/magang%202.jpg",
        alt: "Dokumentasi magang Treasury Analytics",
        caption: "Treasury Analytics · Internship Photo",
      },
      {
        src: "/images/experience/sertif%20magang%202.png",
        alt: "Sertifikat magang Treasury Analytics",
        caption: "Treasury Analytics · Internship Certificate",
      },
    ],
  },
  {
    id: "brk-2025",
    period: "SEP 2025 – JAN 2026",
    duration: "5 MONTHS",
    role: "Software Developer Intern",
    company: "PT Bank Riau Kepri Syariah (Perseroda) · Pekanbaru",
    logo: "/images/experience/Logo_BRK_Syariah.png",
    tag: "AUTOMATION & INTERNAL WEB",
    description:
      "Built both batch file automation tools and a Laravel web system to modernize Treasury operations and historical currency reporting.",
    highlights: [
      "Cut monthly TNP CSV-to-TXT reporting prep from ~1 week to under 5 minutes via batch Python desktop tooling.",
      "Developed a Laravel + SQLite exchange-rate archive covering five currencies with Chart.js visualizations.",
      "Implemented Maker–Supervisor role-based access control, duplicate prevention, and formatted Excel exports.",
    ],
    bgPhoto: {
      src: "/images/experience/brk2.jpg",
      alt: "Bank Riau Kepri Syariah office tower",
    },
    photos: [
      {
        src: "/images/experience/magang1.jpg",
        alt: "Dokumentasi magang Automation & Internal Web",
        caption: "Automation & Internal Web · Internship Photo",
      },
      {
        src: "/images/experience/sertif%20magang%201.png",
        alt: "Sertifikat magang Automation & Internal Web",
        caption: "Automation & Internal Web · Internship Certificate",
      },
    ],
  },
];

export const organizationalExperience = [
  {
    id: "itsa-main-2022-2026",
    period: "2022 – 2026",
    duration: "4 YEARS",
    role: "Member — Information Technology Student Association (ITSA)",
    company: "Politeknik Caltex Riau",
    logo: "/images/experience/logo%20itsa.jpg",
    tag: "STUDENT ORGANIZATION",
    description:
      "Participated in ITSA's organizational activities and event committees throughout the academic period, contributing to event preparation, documentation, and coordination. Took part in three major committee assignments, progressively developing skills in teamwork, communication, creative collaboration, and event execution.",
    highlights: [],
    bgPhoto: {
      src: "/images/experience/organisasi.jpeg",
      alt: "Dokumentasi kegiatan organisasi ITSA",
    },
    photos: [
      {
        src: "/images/experience/itsa1.jpeg",
        alt: "Dokumentasi kegiatan ITSA 1",
        caption: "ITSA Activities · Documentation 01",
      },
      {
        src: "/images/experience/itsa2.jpeg",
        alt: "Dokumentasi kegiatan ITSA 2",
        caption: "Committee Collaboration · Documentation 02",
      },
      {
        src: "/images/experience/itsa3.png",
        alt: "Dokumentasi kegiatan ITSA 3",
        caption: "Organization Moments · Documentation 03",
      },
    ],
    subItems: [
      {
        id: "itsa-ga-2024",
        period: "JUN – JUL 2024",
        tag: "HEAD OF DIVISION",
        role: "Head of Documentation Division — ITSA General Assembly 2024",
        highlights: [
          "Led a team of five members in planning, coordinating, and supervising documentation and event design deliverables, ensuring timely execution across the committee.",
          "Coordinated the design development process by assigning creative tasks, presenting design alternatives, collecting committee feedback, and overseeing revisions through final implementation.",
          "Managed photography, videography, event publications, and visual materials, including banners, backdrops, and participant name tags.",
          "Independently sourced and evaluated printing vendors based on quality, cost, and suitability, while addressing team performance challenges and maintaining project progress.",
        ],
        photos: [
          {
            src: "/images/experience/head%20of%20documentation.png",
            alt: "Dokumentasi ITSA General Assembly 2024",
            caption: "Head of Documentation · ITSA General Assembly 2024 · Photo 01",
          },
          {
            src: "/images/experience/head%20of%20documentation%202.jpeg",
            alt: "Dokumentasi Head of Documentation ITSA 2024",
            caption: "Instagram Twibbon · Photo 02",
          },
        ],
      },
      {
        id: "ito-xi-2023",
        period: "OCT – NOV 2023",
        tag: "DOCUMENTATION STAFF",
        role: "Documentation Division Staff — ITO XI & Fest",
        highlights: [
          "Handled event photography, video recording, and post-production editing to deliver audiovisual documentation of the event.",
          "Introduced animated twibbon content by transforming an existing static design into an animated format using Adobe After Effects, receiving positive feedback from committee members.",
        ],
        photos: [
          {
            src: "/images/experience/ito1.jpeg",
            alt: "ITO XI & Fest 2023 documentation 1",
            caption: "ITO XI & Fest · Photo 01",
          },
          {
            src: "/images/experience/ito2.jpeg",
            alt: "ITO XI & Fest 2023 documentation 2",
            caption: "ITO XI & Fest · Photo 02",
          },
          {
            src: "/images/experience/ito.jpeg",
            alt: "ITO XI & Fest 2023 event documentation",
            caption: "ITO XI & Fest ·Instagram Twibbon",
          },
        ],
      },
      {
        id: "farewell-gen18-2022",
        period: "NOV 2022",
        tag: "DOCUMENTATION STAFF",
        role: "Documentation Division Staff — Farewell Party Generation 18",
        highlights: [
          "Supported event documentation through photography, video recording, and video editing, contributing to pre-event preparation, on-site coverage, and post-event content production.",
        ],
      },
    ],
  },
];
