import { ArrowUp } from "lucide-react";
import { profile } from "../../data/profile.js";

export default function Footer() {
  return (
    <footer className="site-footer is-upgraded section-wrap">
      <div className="footer-left">
        <a className="brand" href="#home" aria-label="Back to top">
          {profile.brand.prefix}
          <span>{profile.brand.suffix}</span>
          <b>.</b>
        </a>
        <span className="footer-divider" aria-hidden="true" />
        <span className="mono footer-tagline">THINK. BUILD. REFINE.</span>
      </div>

      <div className="footer-right">
        <span className="mono footer-copy">
          © {new Date().getFullYear()} {profile.name.toUpperCase()}
        </span>
        <a className="footer-top-btn mono" href="#home">
          <span>BACK TO TOP</span>
          <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}