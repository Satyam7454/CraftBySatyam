import React, { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Code2, ExternalLink, Layers3 } from "lucide-react";
import Reveal from "./Reveal";
import { templates } from "../data/templatesData";

const categories = ["All", "React", "Landing Page", "HTML/CSS"];

const Templates = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const filteredTemplates = activeFilter === "All"
    ? templates
    : templates.filter((item) => item.category === activeFilter);
  const visibleTemplates = showAll ? filteredTemplates : filteredTemplates.slice(0, 4);

  return (
    <section id="projects" className="section section-anchor">
      <div className="site-container">
        <div className="projects-heading-row">
          <Reveal className="section-heading">
            <p className="eyebrow"><Layers3 size={15} /> Selected concepts</p>
            <h2>Work made to <span className="gradient-text">work beautifully.</span></h2>
            <p className="section-description">
              A selection of responsive website and product concepts across different styles.
            </p>
          </Reveal>

          <div className="filter-list" role="group" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveFilter(category);
                  setShowAll(false);
                }}
                className={`filter-button ${activeFilter === category ? "active" : ""}`}
                aria-pressed={activeFilter === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid" aria-live="polite">
          {visibleTemplates.map((project, index) => (
            <Reveal key={project.id} className="project-reveal" style={{ "--reveal-delay": `${index * 45}ms` }}>
              <article className="project-card">
                <div className="project-image-wrap">
                  <img src={project.image} alt={`${project.title} visual`} className="project-image" loading="lazy" />
                  <span className="project-category">{project.category}</span>
                  <span className="project-price">{project.price}</span>
                </div>
                <div className="project-content">
                  <div className="project-title-row">
                    <h3>{project.title}</h3>
                    <ArrowUpRight className="project-arrow" size={19} aria-hidden="true" />
                  </div>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-actions">
                    {project.demoUrl ? (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        <ExternalLink size={15} /> Live preview
                      </a>
                    ) : (
                      <a href="#contact"><ExternalLink size={15} /> Request a preview</a>
                    )}
                    {project.codeUrl ? (
                      <a href={project.codeUrl} target="_blank" rel="noreferrer">
                        <Code2 size={15} /> Source
                      </a>
                    ) : (
                      <a href="#contact"><Code2 size={15} /> Ask about source</a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filteredTemplates.length > 4 && (
          <div className="projects-more-wrap">
            <button
              type="button"
              className="projects-more-button"
              onClick={() => setShowAll((expanded) => !expanded)}
              aria-expanded={showAll}
            >
              {showAll ? "Show fewer projects" : "More projects"}
              {showAll ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Templates;