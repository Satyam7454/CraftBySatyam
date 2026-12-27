import React from "react";
import { ArrowUpRight, Blocks, Braces, PanelsTopLeft } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    icon: PanelsTopLeft,
    title: "Responsive websites",
    description: "Clear, polished web experiences that feel right on phones, tablets, and desktops.",
    tags: ["UI development", "Responsive layouts"],
  },
  {
    number: "02",
    icon: Braces,
    title: "React interfaces",
    description: "Reusable components and thoughtful interactions built around real user needs.",
    tags: ["React", "Modern JavaScript"],
  },
  {
    number: "03",
    icon: Blocks,
    title: "Full-stack foundations",
    description: "Frontend and backend pieces brought together into practical, connected web apps.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
];

const Services = () => (
  <section id="services" className="section section-muted section-anchor">
    <div className="site-container">
      <Reveal className="section-heading">
        <p className="eyebrow"><Blocks size={15} /> What I can build</p>
        <h2>From the first idea to a <span className="gradient-text">finished experience.</span></h2>
        <p className="section-description">
          Practical development, a consistent visual direction, and details that make a product feel complete.
        </p>
      </Reveal>

      <div className="services-grid">
        {services.map(({ number, icon: Icon, title, description, tags }, index) => (
          <Reveal key={number} style={{ "--reveal-delay": `${index * 55}ms` }}>
            <article className="service-card">
              <div className="service-card-top">
                <span className="service-icon">{React.createElement(Icon, { size: 20 })}</span>
                <span className="service-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="tag-list">
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a href="#contact" className="service-link">Discuss a project <ArrowUpRight size={15} /></a>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
