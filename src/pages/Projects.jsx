
import { useEffect, useState } from "react";
import { getProjects } from "../services/api.js";

const featuredProject = {
  title: "Verity AI",
  subtitle: "AI-Powered Product Validation Simulator",
  description:
    "An AI-powered platform that challenges startup ideas before founders invest months building them. Explore business viability, uncover hidden risks, and discover realistic opportunities through intelligent simulations.",
  github: "https://github.com/Logasakthi8/Verity.Ai_Frontend",
  live: "https://verityai-8c4h.onrender.com",
  status: "Live Project",
  category: "Artificial Intelligence",
  technologies: [
    "React.js",
    "Vite",
    "Python",
    "Flask",
    "MongoDB",
    "Gemini AI",
    "REST API",
    "Render",
  ],
  modes: [
    {
      number: "01",
      name: "Brutal Reality",
      description: "Challenge assumptions and expose weaknesses."
    },
    {
      number: "02",
      name: "Opportunity",
      description: "Discover growth opportunities and business models."
    },
    {
      number: "03",
      name: "Investor",
      description: "Evaluate ideas through an investor's perspective."
    }
  ],
  highlights: [
    "AI-generated viability scores",
    "Business and technical risk analysis",
    "Failure scenario simulations",
    "Actionable validation experiments",
    "Alternative business models",
    "Simulation history and results"
  ]
};

export default function Projects() {
  const [list, setList] = useState([]);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    getProjects()
      .then((data) => {
        if (Array.isArray(data)) setList(data);
      })
      .catch((error) => {
        console.error("Projects loading failed:", error);
      });
  }, []);

  const otherProjects = list.filter(
    (project) =>
      !project.title?.toLowerCase().includes("realitylab")
  );

  return (
    <section className="projects-section">
      <div className="projects-heading">
        <span className="eyebrow">SELECTED WORK</span>
        <h2>Things I've built.</h2>
        <p className="muted">
          Experiments, products, and ideas turned into working software.
        </p>
      </div>

      {/* Featured project */}
      <article className="featured-project card">
        <div className="project-topline">
          <span className="project-category">
            {featuredProject.category}
          </span>
          <span className="project-status">
            <span className="status-dot" />
            {featuredProject.status}
          </span>
        </div>

        <div className="featured-content">
          <div>
            <span className="eyebrow">FEATURED PROJECT / 01</span>
            <h3>{featuredProject.title}</h3>
            <h4>{featuredProject.subtitle}</h4>
            <p className="project-description">
              {featuredProject.description}
            </p>

            <div className="project-actions">
              <a
                href={featuredProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn primary"
              >
                Explore Live Demo ↗
              </a>

              <a
                href={featuredProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn secondary"
              >
                View Source Code ↗
              </a>
            </div>
          </div>

          <div className="project-visual">
            <div className="visual-label">REALITY SIMULATION</div>
            <div className="visual-score">AI<span>+</span></div>
            <div className="visual-caption">
              Test your idea before you build it.
            </div>
            <div className="visual-bars">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        <div className="project-divider" />

        <div className="project-subheading">
          <h4>Three ways to challenge an idea</h4>
          <span className="muted">CORE FEATURES</span>
        </div>

        <div className="simulation-modes">
          {featuredProject.modes.map((mode) => (
            <div className="simulation-mode" key={mode.number}>
              <span>{mode.number}</span>
              <h5>{mode.name}</h5>
              <p>{mode.description}</p>
            </div>
          ))}
        </div>

        <div className="project-divider" />

        <div className="project-subheading">
          <h4>What it does</h4>
        </div>

        <div className="project-highlights">
          {featuredProject.highlights.map((item) => (
            <span key={item}>✦ {item}</span>
          ))}
        </div>

        <div className="tech-stack">
          {featuredProject.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </article>

      {/* Other projects */}
      {otherProjects.length > 0 && (
        <div className="other-projects">
          <h3>More experiments</h3>
          <div className="grid">
            {otherProjects.map((project) => (
              <article className="card clickable" key={project.title}>
                <button
                  className="project-expand"
                  onClick={() =>
                    setExpanded(
                      expanded === project.title
                        ? false
                        : project.title
                    )
                  }
                >
                  <span>{project.title}</span>
                  <span>{expanded === project.title ? "−" : "+"}</span>
                </button>

                {expanded === project.title ? (
                  <p>{project.content}</p>
                ) : (
                  <p className="muted">Explore project details ↗</p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
