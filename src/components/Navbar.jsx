import React, { useEffect, useState } from "react";
import { ArrowUpRight, Code2, Menu, X } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
const sectionIds = navLinks.map(({ href }) => href.slice(1));

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      () => {
        const marker = window.innerHeight * 0.4;
        const active = sections.find((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= marker && bounds.bottom > marker;
        });

        if (active) setActiveSection(active.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="site-container nav-row">
        <a
          href="#about"
          className="brand"
          onClick={() => {
            setActiveSection("about");
            closeMenu();
          }}
          aria-label="Satyam, home"
        >
          <span className="brand-mark"><Code2 size={19} /></span>
          <span>CraftBy<span className="brand-period">Satyam</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${activeSection === link.href.slice(1) ? "active" : ""}`}
              aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
              onClick={() => setActiveSection(link.href.slice(1))}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className={`nav-cta ${activeSection === "contact" ? "active" : ""}`}
          aria-current={activeSection === "contact" ? "location" : undefined}
          onClick={() => setActiveSection("contact")}
        >
          Let&apos;s talk <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={activeSection === link.href.slice(1) ? "active" : ""}
              aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
              onClick={() => {
                setActiveSection(link.href.slice(1));
                closeMenu();
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
