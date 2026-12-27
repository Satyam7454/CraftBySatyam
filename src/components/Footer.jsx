import React from "react";
import { ArrowUp, Code2 } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/18_satya_techie",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1MTzU1AUxQ/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8c0-.9.3-1.6 1.6-1.6H17V3.7c-.7-.1-1.6-.2-2.8-.2-2.7 0-4.5 1.7-4.5 4.7V10H7v3h2.7v8z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/satyam-k-a89b40283/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45H16.9v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/Satyam7454",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z" />
      </svg>
    ),
  },
];

const Footer = () => (
  <footer className="site-footer">
    <div className="site-container footer-content">
      <a href="#about" className="brand footer-brand">
        <span className="brand-mark"><Code2 size={18} /></span>
        <span>CraftBy<span className="brand-period">Satyam</span></span>
      </a>
      <nav className="social-links" aria-label="Social media">
        {socialLinks.map(({ name, href, icon }) => (
          <a
            key={name}
            className="social-link"
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={name}
            title={name}
          >
            {icon}
          </a>
        ))}
      </nav>
      <a href="#about" className="back-to-top">
        Back to top <ArrowUp size={15} />
      </a>
    </div>
    <div className="site-container footer-bottom">
      <span>© {new Date().getFullYear()} CraftBySatyam All rights reserved.</span>
      <span>React · Tailwind CSS</span>
    </div>
  </footer>
);
 
export default Footer;
