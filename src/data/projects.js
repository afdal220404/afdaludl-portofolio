// ============================================================================
// PROJECTS DATA
// Project preview images are stored in `public/images/projects/`.
// ============================================================================

const projectPreviewPhotos = (title, imageFiles) =>
  imageFiles.map((imageFile, index) => ({
    src: `/images/projects/${encodeURIComponent(imageFile)}`,
    alt: `${title} screenshot ${index + 1}`,
  }));

export const projectCategories = [
  "ALL",
  "WEB & ANDROID",
  "DATA & ANALYTICS",
  "FULL-STACK WEB",
  "AUTOMATION",
  "DESKTOP APPLICATION",
  "PORTFOLIO WEBSITE",
];

export const projects = [
  {
    number: "01",
    title: "Digital Examination System",
    client: "SMPN 4 Tilatang Kamang",
    clientLogo: "/images/experience/logo%20smpn4.jpg",
    period: "Jul 2025 – Feb 2026",
    category: "WEB & ANDROID",
    accentTone: "indigo",
    impact: "60%+ Exam Cost Reduction",
    description:
      "An integrated web and Android examination platform designed to replace paper-based exams and simplify the entire examination process. It brings together question bank management, exam scheduling, student monitoring, and automated grading, while incorporating security measures to maintain exam integrity. The system helps schools reduce operational costs, streamline exam administration, and manage examination results more efficiently.",
    overview:
      "Designed, developed, and deployed an integrated web and Android examination system to replace paper-based testing at SMPN 4 Tilatang Kamang. The platform streamlines examination management, from question preparation and scheduling to exam execution and result evaluation. Deployed on an Ubuntu VPS, the system is actively used in the school's examination operations and has helped reduce overall examination costs by more than 60%.",
    highlights: [
      "Full-Stack Development: Developed the web dashboard for managing question banks, examination schedules, student data, and examination results.",
      "API Integration: Connected the Laravel-based dashboard and Kotlin Android application through PHP Native REST APIs, using Retrofit for client-server communication.",
      "Session & Answer Management: Implemented automatic answer synchronization and session recovery, allowing students to resume examinations after interruptions.",
      "Automated Evaluation: Developed automatic grading functionality to reduce manual evaluation and accelerate result processing.",
      "Deployment & Maintenance: Deployed the application to an Ubuntu VPS and handled ongoing improvements to support its use in school operations."
    ],
    stack: [
      "Laravel",
      "React",
      "PHP Native API",
      "Kotlin",
      "Retrofit",
      "MySQL",
      "Ubuntu VPS",
    ],
    architecture: [
      { title: "Web Dashboard", tools: ["Laravel", "React"], kind: "web" },
      { title: "PHP Native REST API", tools: ["PHP Native API"], kind: "api" },
      { title: "Android Client", tools: ["Kotlin", "Retrofit"], kind: "android" },
    ],
    photos: projectPreviewPhotos("Digital Examination System", [
      "Digital Examination System1.jpg",
      "Digital Examination System2.jpg",
      "Digital Examination System3.jpg",
      "Digital Examination System4.jpeg",
    ]),
    link: "https://ujian.smpn4tilkam.cloud",
    repo: "",
    featured: true,
  },
  {
    number: "02",
    title: "DPK Analytics Dashboard",
    client: "PT Bank Riau Kepri Syariah · Treasury",
    clientLogo: "/images/experience/Logo_BRK_Syariah.png",
    period: "JUN – JUL 2026",
    category: "DATA & ANALYTICS",
    accentTone: "lime",
    impact: "Financial Forecasting & Anomaly Detection",
    description:
      "End-to-end Python desktop analytics suite with multi-sheet Excel/CSV ETL, financial metrics, Rolling Z-Score anomaly detection, and time-series forecasting.",
    overview:
      "Developed a Python-based desktop analytics application for the Treasury Division to simplify the analysis of Third-Party Funds (DPK). Designed to run on resource-constrained office computers, the application processes historical Excel and CSV data into structured financial insights, allowing analysts to evaluate DPK performance across weekly, monthly, quarterly, and yearly periods without manually consolidating multiple spreadsheets.",
    highlights: [
      {
        label: "Data Processing & ETL",
        description:
          "Built a multi-sheet Excel/CSV processing pipeline with data normalization, validation, and SQLite-based UPSERT operations to maintain structured historical records.",
      },
      {
        label: "Financial Analytics",
        description:
          "Developed analytical modules for Total DPK, CASA ratio, MoM/YoY growth, liquidity volatility, Maximum Drawdown, and Pearson correlation to support financial performance evaluation.",
      },
      {
        label: "Forecasting & Anomaly Detection",
        description:
          "Implemented Holt’s Linear Exponential Smoothing for DPK forecasting and Rolling Z-Score analysis to identify unusual movements in historical data.",
      },
      {
        label: "Reporting & Visualization",
        description:
          "Developed interactive financial visualizations and automated PDF report generation to make analytical results easier to review and communicate.",
      },
    ],
    stack: [
      "Python",
      "PyQt5",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "SQLite",
      "Excel/CSV",
      "FPDF",
    ],
    photos: projectPreviewPhotos("DPK Analytics Dashboard", [
      "DPK Analytics Dashboard1.jpg",
      "DPK Analytics Dashboard2.jpg",
      "DPK Analytics Dashboard3.jpg",
      "DPK Analytics Dashboard4.jpg",
    ]),
    link: "",
    repo: "",
    featured: false,
  },
  {
    number: "03",
    title: "Digital Exchange Rate Archive",
    client: "PT Bank Riau Kepri Syariah · Treasury",
    clientLogo: "/images/experience/Logo_BRK_Syariah.png",
    period: "OCT – NOV 2025",
    category: "FULL-STACK WEB",
    accentTone: "coral",
    impact: "Centralized Currency Records & Maker–Supervisor Access Control",
    description:
      "Laravel-based currency rate management system centralizing historical records across five currencies with interactive charts and period-aware Excel exports.",
    overview:
      "Developed an internal web application to centralize historical exchange rate records across five currencies, replacing fragmented Excel-based searches with a structured and controlled data management system. The application enables Treasury staff to navigate historical rates, review currency trends, and export records in standardized accounting-style reports, with separate access permissions for data entry and supervision.",
    highlights: [
      {
        label: "Currency Data Management",
        description:
          "Developed dynamic currency navigation and month/year filters to help users access and review historical exchange rate records more efficiently.",
      },
      {
        label: "Data Visualization",
        description:
          "Integrated Chart.js to display historical exchange rate trends, making currency movements easier to monitor across selected periods.",
      },
      {
        label: "Role-Based Access Control",
        description:
          "Implemented custom Laravel middleware to enforce Maker–Supervisor access separation, ensuring data entry and supervisory activities follow their respective permissions.",
      },
      {
        label: "Data Integrity",
        description:
          "Added duplicate-entry prevention to maintain consistency and avoid redundant exchange rate records.",
      },
      {
        label: "Excel Reporting",
        description:
          "Integrated Laravel Excel and PhpSpreadsheet to generate formatted horizontal reports following the required accounting-style layout.",
      },
    ],
    stack: [
      "Laravel",
      "SQLite",
      "JavaScript",
      "Chart.js",
      "Laravel Excel",
      "PhpSpreadsheet",
    ],
    photos: projectPreviewPhotos("Digital Exchange Rate Archive", [
      "Digital Exchange Rate Archive1.jpg",
      "Digital Exchange Rate Archive2.jpg",
    ]),
    link: "",
    repo: "",
    featured: false,
  },
  {
    number: "04",
    title: "TNP Data Converter",
    client: "PT Bank Riau Kepri Syariah · Treasury",
    clientLogo: "/images/experience/Logo_BRK_Syariah.png",
    period: "NOV – DEC 2025",
    category: "AUTOMATION",
    accentTone: "indigo",
    impact: "1 WEEK → UNDER 5 MINUTES",
    description:
      "Standalone Windows Python desktop utility automating batch conversion of daily CSV reports into Ministry of Finance-prescribed TXT format.",
    overview:
      "Developed a standalone Python desktop application to automate the conversion of daily Treasury CSV reports into the TXT format required by the Ministry of Finance. The application supports batch processing of an entire month's reports in a single run, replacing repetitive manual formatting and reducing monthly TNP reporting preparation from approximately one week to under five minutes.",
    highlights: [
      {
        label: "Batch Data Processing",
        description:
          "Built a configurable conversion pipeline to process multiple daily CSV files in one batch, with flexible data mapping and parameter configuration.",
      },
      {
        label: "Data Compatibility & Validation",
        description:
          "Implemented multi-encoding file handling and row-level validation to accommodate different CSV formats and identify invalid records before conversion.",
      },
      {
        label: "Fault-Tolerant Processing",
        description:
          "Added skip-and-continue error handling, allowing the application to proceed with valid records and files without stopping the entire batch due to individual processing errors.",
      },
      {
        label: "Monitoring & Reporting",
        description:
          "Developed real-time GUI logging with timestamps and error details to make conversion progress and processing issues easier to monitor.",
      },
      {
        label: "Output Management & Deployment",
        description:
          "Automated ZIP archiving of generated files and packaged the application using PyInstaller as a standalone, DPI-aware Windows executable.",
      },
    ],
    stack: ["Python", "Tkinter", "CSV", "ZIP", "PyInstaller"],
    photos: projectPreviewPhotos("TNP Data Converter", [
      "TNP Data Converter1.jpg",
      "TNP Data Converter2.jpg",
    ]),
    link: "",
    repo: "",
    featured: false,
  },
  {
    number: "05",
    title: "Unit Business Website Revitalization",
    client: "Politeknik Caltex Riau",
    clientLogo: "/images/experience/logo%20pcr.jpg",
    clientLogoFit: "cover",
    period: "AUG 2026",
    category: "FULL-STACK WEB",
    accentTone: "coral",
    impact: "Modernized & Active Business Portal",
    description:
      "Modern React & Tailwind CSS frontend redesign for Politeknik Caltex Riau's business unit portal while seamlessly retaining the existing PHP Native backend.",
    overview:
      "Revitalized the existing business unit website of Politeknik Caltex Riau by redesigning its frontend into a more modern, responsive, and user-friendly portal. The project retained the existing PHP Native backend while introducing a React and Tailwind CSS frontend, improving the website's presentation and making business information and inquiries easier to access. The updated website was published and remains in active use by the campus business unit.",
    highlights: [
      {
        label: "Frontend Modernization",
        description:
          "Redesigned and rebuilt website layouts using React and Tailwind CSS, improving responsiveness and consistency across different screen sizes.",
      },
      {
        label: "Backend Integration",
        description:
          "Connected the new frontend with the existing PHP Native backend, preserving established functionality without requiring a complete backend replacement.",
      },
      {
        label: "Inquiry Response Automation",
        description:
          "Developed a Gmail-integrated response feature that opens prepopulated email drafts with predefined recipients, subjects, and business-specific message templates.",
      },
      {
        label: "Deployment & Maintenance",
        description:
          "Published the redesigned website and maintained it for ongoing operational use by the campus business unit.",
      },
    ],
    stack: ["React", "Tailwind CSS", "PHP Native", "Gmail Integration"],
    photos: projectPreviewPhotos("Unit Business Website Revitalization", [
      "Unit Business Website Revitalization1.jpg",
      "Unit Business Website Revitalization2.jpg",
      "Unit Business Website Revitalization3.jpg",
      "Unit Business Website Revitalization4.jpg",
      "Unit Business Website Revitalization5.jpeg",
    ]),
    link: "",
    repo: "",
    featured: false,
  },
  {
    number: "06",
    title: "Kelola Niaga ERP",
    client: "Independent Learning Project",
    clientLogo: "/images/profile/profil.png",
    clientLogoFit: "cover",
    period: "IN DEVELOPMENT",
    category: "DESKTOP APPLICATION",
    accentTone: "lime",
    impact: "Integrated Business Operations",
    description:
      "Kelola Niaga is an integrated ERP application designed to bring essential business operations into a centralized system. It aims to connect inventory, sales, purchasing, finance, and asset management through interconnected modules, helping businesses organize operational data, maintain consistent records, and gain better visibility into their activities.",
    overview:
      "Kelola Niaga is an integrated desktop ERP that brings core business operations into one system. Its modular workflows connect inventory, sales, purchasing, finance, and asset management, while a centralized SQLite database keeps operational records consistent. Built for offline-first use, the application is being developed as an independent learning project.",
    highlights: [
      "System Analysis & Design: Designed the application structure around interconnected business processes, considering how operational activities and data should flow between different modules.",
      "Modular Development: Structured the ERP application into separate functional modules to support maintainability and future expansion.",
      "Database Design: Designed a centralized SQLite database to manage business records and support relationships between operational modules.",
      "Business Process Integration: Planned interconnected workflows across inventory, sales, purchasing, finance, and asset management to reduce fragmented data management.",
      "Offline-First Architecture: Developed the application around local data storage to support business operations without depending on a continuous internet connection.",
    ],
    stack: ["React", "TypeScript", "Rust", "SQLite"],
    architecture: [
      { title: "Frontend Application", tools: ["React", "TypeScript"], kind: "web" },
      { title: "Application Backend", tools: ["Rust"], kind: "api" },
      { title: "Local Database", tools: ["SQLite"], kind: "api" },
    ],
    photos: projectPreviewPhotos("Kelola Niaga ERP", [
      "kelolaniaga1.jpg",
      "kelolaniaga2.jpg",
      "kelolaniaga3.jpg",
      "kelolaniaga4.jpg",
      "kelolaniaga5.jpg",
      "kelolaniaga6.jpg",
    ]),
    link: "",
    repo: "",
    featured: false,
  },
  {
    number: "07",
    title: "Personal Portfolio Website",
    client: "Personal Project",
    clientLogo: "/images/profile/profil.png",
    clientLogoFit: "cover",
    category: "PORTFOLIO WEBSITE",
    accentTone: "indigo",
    impact: "Projects, Experience & Skills in One Place",
    description:
      "An interactive, responsive portfolio built to showcase software projects, technical skills, professional experience, organizational work, and certifications in one place.",
    overview:
      "Designed and built this single-page portfolio with React and Vite. It brings together project case studies, work and organizational timelines, technical skills, education, and certifications, with bilingual English and Indonesian content, theme switching, responsive layouts, and motion-enhanced interactions.",
    highlights: [
      "Responsive Portfolio: Built a single-page experience that adapts across desktop and mobile screen sizes.",
      "Project Case Studies: Organized project summaries, technology stacks, image galleries, and detailed views in one section.",
      "Bilingual Content: Added English and Indonesian language switching across portfolio sections.",
      "Experience & Credentials: Presented professional and organizational timelines alongside education and certifications.",
      "Interactive UI: Added theme switching, animated interactions, and smooth scrolling.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Motion", "Lenis", "Lucide React"],
    photos: projectPreviewPhotos("Personal Portfolio Website", [
      "portofolio1.png",
      "portofolio2.png",
    ]),
    link: "",
    repo: "",
    featured: false,
  },
];

