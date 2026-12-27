import React from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Database, Sparkles } from "lucide-react";

const Hero = () => (
  <section id="about" className="hero-section section-anchor">
    <div className="hero-glow hero-glow-one" aria-hidden="true" />
    <div className="hero-glow hero-glow-two" aria-hidden="true" />

    <div className="site-container hero-grid">
      <div className="hero-copy">
        <div className="availability-pill">
          <span className="availability-dot" />
          Full-stack web developer
        </div>

        <p className="hero-kicker">Thoughtful digital experiences</p>
        <h1>
          Building for the web,
          <span className="gradient-text"> with purpose.</span>
        </h1>
        <p className="hero-description">
          I&apos;m Satyam — I turn ideas into clean, responsive websites and
          useful web experiences with modern frontend and full-stack tools.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            Explore my work <ArrowRight size={17} />
          </a>
          <a href="#contact" className="button button-secondary">
            Start a conversation <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="hero-footnote">
          <span className="hero-footnote-icon"><Sparkles size={15} /></span>
          From first sketch to final, responsive build.
        </div>
      </div>

      <div className="hero-art" aria-label="Developer workspace illustration">
        <div className="art-orbit orbit-outer" aria-hidden="true" />
        <div className="art-orbit orbit-inner" aria-hidden="true" />
        <div className="profile-card">
          <div className="profile-card-top">
            <span className="profile-live"><span className="availability-dot" /> Available for a new build</span>
            <span className="profile-card-mark"><Code2 size={17} /></span>
          </div>
          <div className="profile-photo-wrap">
            <img
              src="/public/Satyam1.png"
              alt="A developer workspace with a laptop and code editor"
              className="profile-photo"
              loading="eager"
            />
            <div className="photo-caption">
              <span className="caption-label">DESIGN · CODE · SHIP</span>
              <span className="caption-title">Ideas into interfaces.</span>
            </div>
          </div>
          <div className="profile-tech-row" aria-label="Core technologies">
            <span><Braces size={15} /> React</span>
            <span><Code2 size={15} /> Node.js</span>
            <span><Database size={15} /> MongoDB</span>
          </div>
        </div>

        <a href="#services" className="floating-note">
          <span className="floating-note-icon"><ArrowDown size={16} /></span>
          <span><strong>Built around you</strong><small>Responsive by default</small></span>
        </a>
      </div>
    </div>

    <div className="site-container hero-bottom">
      <span>Scroll to explore</span>
      <a href="#services" aria-label="Scroll to services"><ArrowDown size={16} /></a>
    </div>
  </section>
);

export default Hero;