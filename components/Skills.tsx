const skills = [
  { title: "Frontend", tools: ["React & Next.js", "React Native", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { title: "Backend & data", tools: ["Node.js & Python", "Java", "Mulesoft", "REST & GraphQL", "PostgreSQL & MongoDB", "Redis"] },
  { title: "Delivery & testing", tools: ["Git & GitHub", "Docker & CI/CD", "AWS & Vercel", "Jest & Cypress"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-rule" aria-labelledby="skills-heading" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="skills-heading">Tools I work with</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.title} className="skills-col">
              <h3>{skill.title}</h3>
              <ul className="skill-list">
                {skill.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
