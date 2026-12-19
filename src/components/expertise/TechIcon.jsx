import {
  siAndroid,
  siAndroidstudio,
  siChartdotjs,
  siCss,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGmail,
  siHtml5,
  siJavascript,
  siJson,
  siKotlin,
  siLaravel,
  siLucide,
  siMariadb,
  siMikrotik,
  siMysql,
  siNumpy,
  siPandas,
  siPhp,
  siPycharm,
  siPostman,
  siPython,
  siQt,
  siReact,
  siRust,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siUbuntu,
  siVite,
} from "simple-icons";
import {
  Activity,
  AppWindow,
  BarChart3,
  Blocks,
  Bug,
  CheckCircle2,
  Code2,
  Database,
  Eye,
  FileArchive,
  FileSpreadsheet,
  FileText,
  GitBranch,
  ListChecks,
  Network,
  Package,
  TableProperties,
  ShieldCheck,
  Scroll,
  TestTubeDiagonal,
  TrendingUp,
  Waypoints,
  Webhook,
  Workflow,
} from "lucide-react";

const BRAND_MAP = {
  python: { icon: siPython, color: "#3776AB" },
  php: { icon: siPhp, color: "#8892BF" },
  "php native": { icon: siPhp, color: "#8892BF" },
  "php native api": { icon: siPhp, color: "#8892BF" },
  javascript: { icon: siJavascript, color: "#F7DF1E" },
  typescript: { icon: siTypescript, color: "#3178C6" },
  kotlin: { icon: siKotlin, color: "#7F52FF" },
  "react.js": { icon: siReact, color: "#61DAFB" },
  react: { icon: siReact, color: "#61DAFB" },
  rust: { icon: siRust, color: "var(--text)" },
  vite: { icon: siVite, color: `#${siVite.hex}` },
  motion: { icon: siFramer, color: `#${siFramer.hex}` },
  "motion for react": { icon: siFramer, color: `#${siFramer.hex}` },
  "lucide react": { icon: siLucide, color: `#${siLucide.hex}` },
  laravel: { icon: siLaravel, color: "#FF2D20" },
  "tailwind css": { icon: siTailwindcss, color: "#06B6D4" },
  html5: { icon: siHtml5, color: "#E34F26" },
  html: { icon: siHtml5, color: "#E34F26" },
  css: { icon: siCss, color: "#9F7AEA" },
  css3: { icon: siCss, color: "#9F7AEA" },
  android: { icon: siAndroid, color: "#3DDC84" },
  "android sdk": { icon: siAndroid, color: "#3DDC84" },
  pyqt5: { icon: siQt, color: "#41CD52" },
  pandas: { icon: siPandas, color: "#8B7CF8" },
  numpy: { icon: siNumpy, color: "#4DABCF" },
  "chart.js": { icon: siChartdotjs, color: "#FF6384" },
  mysql: { icon: siMysql, color: "#4FA3D1" },
  sqlite: { icon: siSqlite, color: "#58A6FF" },
  mariadb: { icon: siMariadb, color: "#60A5FA" },
  json: { icon: siJson, color: "#E4E4E7" },
  "ubuntu vps": { icon: siUbuntu, color: "#E95420" },
  ubuntu: { icon: siUbuntu, color: "#E95420" },
  "mikrotik networking": { icon: siMikrotik, color: "#D4D4DC" },
  mikrotik: { icon: siMikrotik, color: "#D4D4DC" },
  git: { icon: siGit, color: "#F05032" },
  github: { icon: siGithub, color: "#F4F4F5" },
  "android studio": { icon: siAndroidstudio, color: "#3DDC84" },
  pycharm: { icon: siPycharm, color: "#21D789" },
  postman: { icon: siPostman, color: "#FF6C37" },
  figma: { icon: siFigma, color: "#F24E1E" },
  "gmail integration": { icon: siGmail, color: "#EA4335" },
};

const LUCIDE_MAP = {
  lenis: { Icon: Scroll, color: "var(--accent)" },
  sql: { Icon: Database, color: "var(--accent)" },
  tkinter: { Icon: AppWindow, color: "var(--indigo)" },
  matplotlib: { Icon: BarChart3, color: "var(--highlight)" },
  "anomaly detection": { Icon: Activity, color: "var(--coral)" },
  "time-series forecasting": { Icon: TrendingUp, color: "var(--accent)" },
  "rest api": { Icon: Webhook, color: "var(--teal)" },
  retrofit: { Icon: Network, color: "var(--teal)" },
  "retrofit (android)": { Icon: Network, color: "var(--teal)" },
  "rbac & session auth": { Icon: ShieldCheck, color: "var(--accent)" },
  pyinstaller: { Icon: Package, color: "var(--highlight)" },
  "excel/csv": { Icon: FileSpreadsheet, color: "var(--teal)" },
  "excel/csv automation": { Icon: FileSpreadsheet, color: "var(--teal)" },
  "excel / csv automation": { Icon: FileSpreadsheet, color: "var(--teal)" },
  openpyxl: { Icon: FileSpreadsheet, color: "var(--teal)" },
  "laravel excel": { Icon: Package, color: "var(--coral)" },
  phpspreadsheet: { Icon: TableProperties, color: "var(--teal)" },
  csv: { Icon: FileSpreadsheet, color: "var(--teal)" },
  fpdf: { Icon: FileText, color: "var(--coral)" },
  zip: { Icon: FileArchive, color: "var(--highlight)" },
  "manual testing": { Icon: CheckCircle2, color: "var(--teal)" },
  "functional testing": { Icon: TestTubeDiagonal, color: "var(--coral)" },
  debugging: { Icon: Bug, color: "var(--coral)" },
  "data validation": { Icon: ListChecks, color: "var(--teal)" },
  "workflow analysis": { Icon: Workflow, color: "var(--indigo)" },
  "process observation": { Icon: Eye, color: "var(--teal)" },
  flowcharts: { Icon: GitBranch, color: "var(--coral)" },
  "uml diagrams": { Icon: Waypoints, color: "var(--indigo)" },
  "system design": { Icon: Blocks, color: "var(--highlight)" },
};

function VSCodeMark({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.5 2.5L9.2 10.1 4.4 6.5 2.5 7.5v9l1.9 1 4.8-3.6 8.3 7.6 4-1.9V4.4l-4-1.9zm0 4.5v10l-5.6-5 5.6-5z"
        fill="#007ACC"
      />
    </svg>
  );
}

function AfterEffectsMark({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="4"
        fill="#00005B"
        stroke="#9999FF"
        strokeWidth="1.4"
      />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill="#9999FF"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        Ae
      </text>
    </svg>
  );
}

export default function TechIcon({ name, size = 15 }) {
  const key = name.trim().toLowerCase();

  if (key === "vs code") return <VSCodeMark size={size} />;
  if (key === "adobe after effects") return <AfterEffectsMark size={size} />;

  const brand = BRAND_MAP[key];
  if (brand) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={brand.color}
        aria-hidden="true"
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  const lucide = LUCIDE_MAP[key];
  if (lucide) {
    const { Icon, color } = lucide;
    return <Icon size={size} color={color} aria-hidden="true" />;
  }

  return <Code2 size={size} color="var(--accent)" aria-hidden="true" />;
}
