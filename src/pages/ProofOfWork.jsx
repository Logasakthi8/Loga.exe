
const evidence = [
  {
    number: "50+",
    label: "Engineering students trained",
    detail: "Full-stack development and Python internship cohort",
    category: "MENTORSHIP",
  },
  {
    number: "100+",
    label: "Students mentored",
    detail: "STEM education, electronics and Arduino fundamentals",
    category: "TEACHING",
  },
  {
    number: "150+",
    label: "Event participants",
    detail: "Technical leadership at Rubicons'24 Mystery Coding",
    category: "LEADERSHIP",
  },
  {
    number: "850+",
    label: "LeetCode problems solved",
    detail: "Consistent problem-solving and algorithm practice",
    category: "CODING",
  },
  {
    number: "2",
    label: "Completed MERN projects",
    detail: "College Website and Travel Diaries",
    category: "DEVELOPMENT",
  },
  {
    number: "3",
    label: "Verity AI analysis modes",
    detail: "Brutal Reality, Opportunity and Investor",
    category: "AI DEVELOPMENT",
  },
];

const achievements = [
  {
    title: "LeetCode Weekly Contest 444",
    description: "Ranked 3,412 among 28,000+ participants.",
    type: "CODING",
  },
  {
    title: "365-Day LeetCode Badge",
    description: "Recognized for consistent coding practice.",
    type: "CONSISTENCY",
  },
  {
    title: "Technical Head – Rubicons'24",
    description: "Led a Mystery Coding event with 150+ participants and 10+ volunteers.",
    type: "LEADERSHIP",
  },
];

const links = [
  {
    title: "GitHub",
    description: "Explore my code and projects",
    url: "https://github.com/Logasakthi8",
    icon: "⌘",
  },
  {
    title: "LeetCode",
    description: "Explore my problem-solving journey",
    url: "https://leetcode.com/u/logasakthi/",
    icon: "⚡",
  },
  {
    title: "LinkedIn",
    description: "Professional experience and updates",
    url: "https://www.linkedin.com/in/loga-sakthi/",
    icon: "in",
  },
];

export default function ProofOfWork() {
  return (
    <section className="proof-section">
      <div className="proof-heading">
        <span className="eyebrow">BEYOND THE RESUME</span>
        <h2>Proof of Work.</h2>
        <p className="muted">
          A snapshot of the people I've taught, products I've built,
          problems I've solved, and responsibilities I've taken on.
        </p>
      </div>

      <div className="proof-grid">
        {evidence.map((item) => (
          <article className="card proof-card" key={item.label}>
            <span className="proof-category">{item.category}</span>
            <strong className="proof-number">{item.number}</strong>
            <h3>{item.label}</h3>
            <p className="muted">{item.detail}</p>
          </article>
        ))}
      </div>

      
      <div className="proof-links">
        <div>
          <span className="eyebrow">EXPLORE MY WORK</span>
          <h3>Don't just take my word for it.</h3>
        </div>

        <div className="proof-link-grid">
          {links.map((link) => (
            <a
              className="card proof-link"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              key={link.title}
            >
              <span className="proof-link-icon">{link.icon}</span>
              <span>
                <strong>{link.title}</strong>
                <small>{link.description}</small>
              </span>
              <span>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
