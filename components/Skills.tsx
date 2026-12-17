const skills = [
  {
    title: "Frontend & mobile",
    tools: [
      "React & Next.js",
      "React Native & Expo",
      "TypeScript",
      "Swift & Kotlin (Native Modules)",
      "Vue.js & Tailwind CSS",
    ],
  },
  {
    title: "Backend & data",
    tools: [
      "Node.js & Moleculer.js",
      "Supabase & Firebase",
      "PostgreSQL & MongoDB",
      "WebSocket, REST & GraphQL",
      "Java & MuleSoft Anypoint",
    ],
  },
  {
    title: "Cloud & delivery",
    tools: [
      "AWS & Vercel",
      "App Store & Google Play",
      "Docker & CI/CD",
      "Twilio Voice & API Integrations",
      "Git, GitHub & Testing",
    ],
  },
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
