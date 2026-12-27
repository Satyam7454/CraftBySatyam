import React from "react";
import { Braces, Code2, Database, GitBranch, Layers3, Terminal } from "lucide-react";
import Reveal from "./Reveal";
import { skills } from "../data/templatesData";

const categoryIcons = {
  Frontend: Code2,
  Backend: Terminal,
  Database,
  Programming: Braces,
  Tools: GitBranch,
};

const Skills = () => (
  <section id="skills" className="section section-muted section-anchor">
    <div className="site-container">
      <Reveal className="section-heading">
        <p className="eyebrow"><Layers3 size={15} /> Tools I work with</p>
        <h2>A modern toolkit for <span className="gradient-text">better builds.</span></h2>
        <p className="section-description">
          The technologies I use to shape polished interfaces and dependable web experiences.
        </p>
      </Reveal>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = categoryIcons[skill.category] || Code2;
          return (
            <Reveal key={skill.name} className="skill-reveal" style={{ "--reveal-delay": `${(index % 4) * 35}ms` }}>
              <div className="skill-card">
                <span className="skill-icon"><Icon size={18} /></span>
                <span className="skill-copy">
                  <strong>{skill.name}</strong>
                  <small>{skill.category}</small>
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;