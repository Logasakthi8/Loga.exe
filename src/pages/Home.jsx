
import { Link } from "react-router-dom";

const services = [
  {
    icon: "💻",
    title: "Full-Stack Development",
    description:
      "Build responsive web applications using React, Python, Flask, Node.js and databases.",
    tag: "Web Development",
  },
  {
    icon: "🤖",
    title: "AI-Powered Applications",
    description:
      "Integrate AI APIs, intelligent assistants, automation and AI-powered features into applications.",
    tag: "Artificial Intelligence",
  },
  {
    icon: "🧠",
    title: "AI & ML Mentorship",
    description:
      "Learn Python, machine learning fundamentals, model development and practical AI projects.",
    tag: "1:1 Mentorship",
  },
  {
    icon: "🎓",
    title: "Programming & Full-Stack Training",
    description:
      "Learn programming from scratch through structured lessons, hands-on exercises and projects.",
    tag: "Teaching",
  },
  {
    icon: "⚙️",
    title: "Python Backend Development",
    description:
      "Develop REST APIs, backend systems, database integrations and application logic.",
    tag: "Backend Engineering",
  },
  {
    icon: "📊",
    title: "Dashboards & Automation",
    description:
      "Create dashboards, admin panels and automated workflows for business needs.",
    tag: "Business Solutions",
  },
];

const technologies = [
  "React.js",
  "JavaScript",
  "Python",
  "Flask",
  "Java",
  "MongoDB",
  "Machine Learning",
  "REST APIs",
];

export default function Home() {
  return (
    <main className="home-page">

      {/* HERO */}
      <section className="hero">
        <span className="badge">
          ● Available for Projects & Mentorship
        </span>

        <p className="hero-eyebrow">HELLO, I'M LOGA SAKTHI</p>

        <h1>
          Turning ideas into
          <em> intelligent solutions.</em>
        </h1>

        <p className="hero-description">
          Full-Stack Developer, AI Enthusiast and Programming Trainer.
          I build digital products and help aspiring developers turn
          their curiosity into practical skills.
        </p>

        <div className="chips">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="row">
          <Link className="btn" to="/projects">
            Explore My Projects →
          </Link>

          <Link className="btn ghost" to="/contact">
            Work With Me
          </Link>
        </div>

        <div className="hero-secondary">
          <Link to="/ai-twin">Talk to my AI Twin ↗</Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section">
        <p className="section-label">WHAT I DO</p>
        <h2>
          I build. I teach. I experiment.
        </h2>

        <p>
          My work combines software development, artificial intelligence
          and education. Whether you need an application developed or
          want to learn programming from the beginning, I focus on
          practical solutions and real understanding.
        </p>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <p className="section-label">MY SERVICES</p>
        <h2>How I can help you</h2>

        <p className="section-description">
          From developing your next product to mentoring your learning journey.
        </p>

        <div className="grid">
          {services.map((service) => (
            <article className="card service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <span className="service-tag">{service.tag}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section">
        <p className="section-label">MY JOURNEY</p>
        <h2>Technology meets teaching.</h2>

        <p>
          Alongside building software, I enjoy helping students understand
          technology through practical learning and project-based training.
        </p>

        <div className="grid">
          <div className="card">
            <h3>50+ Students</h3>
            <p>
              Currently training engineering students in Full-Stack
              Java and Python development.
            </p>
          </div>

          <div className="card">
            <h3>100+ Students</h3>
            <p>
              Previously mentored students through STEM and
              hands-on technology learning.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS CTA */}
      <section className="project-section">
        <p className="section-label">SELECTED WORK</p>
        <h2>Ideas are better when they become real.</h2>
        <p>
          Explore my projects, experiments and development journey.
        </p>

        <Link className="btn" to="/projects">
          View Projects →
        </Link>
      </section>

      {/* FINAL CTA */}
      <section className="cta">
        <p className="section-label">LET'S CONNECT</p>

        <h2>
          Have an idea or want to learn something new?
        </h2>

        <p>
          Tell me what you're trying to build or learn.
          Let's figure out the right approach together.
        </p>

        <div className="row">
          <Link className="btn" to="/contact">
            Start a Conversation
          </Link>

          <Link className="btn ghost" to="/ai-twin">
            Ask My AI Twin
          </Link>
        </div>
      </section>

    </main>
  );
}
