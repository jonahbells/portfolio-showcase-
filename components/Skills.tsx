"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const skills = [
  {
    id: "01",
    title: "Frontend Development",
    description:
      "Crafting performant, accessible, and visually stunning user interfaces. I build responsive applications that feel native on every device and delight every user.",
    capabilities: [
      "React / Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <rect x="4" y="4" width="24" height="24" rx="4" />
        <path d="M4 12h24" />
        <circle cx="8" cy="8" r="1" fill="currentColor" />
        <circle cx="12" cy="8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Backend Development",
    description:
      "Designing robust server architectures, RESTful & GraphQL APIs, authentication systems, and microservices that scale effortlessly under pressure.",
    capabilities: [
      "Node.js / Express",
      "Python / Django",
      "GraphQL",
      "REST APIs",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path d="M12 8l-8 8 8 8" />
        <path d="M20 8l8 8-8 8" />
        <path d="M18 4L14 28" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Database & Infrastructure",
    description:
      "From schema design to query optimization, and from containerization to cloud deployment — I build the foundation that keeps everything running smoothly.",
    capabilities: [
      "PostgreSQL / MongoDB",
      "Redis / Caching",
      "Docker / CI-CD",
      "AWS / Vercel",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <ellipse cx="16" cy="8" rx="10" ry="4" />
        <path d="M6 8v8c0 2.2 4.5 4 10 4s10-1.8 10-4V8" />
        <path d="M6 16v8c0 2.2 4.5 4 10 4s10-1.8 10-4v-8" />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Tools & Workflow",
    description:
      "Leveraging modern development tooling for maximum velocity. Version control, testing, automation, and monitoring — the systems behind the systems.",
    capabilities: [
      "Git / GitHub",
      "Jest / Cypress",
      "Figma / Design",
      "Agile / Scrum",
    ],
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <circle cx="16" cy="16" r="12" />
        <circle cx="16" cy="16" r="6" />
        <circle cx="16" cy="16" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.23, 1, 0.32, 1],
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="group relative p-8 md:p-10 rounded-2xl border border-white/[0.04] bg-surface-secondary/50 hover:bg-surface-secondary hover:border-white/[0.08] transition-all duration-500 cursor-default"
      data-hover
    >
      {/* Glow on hover */}
      <motion.div
        animate={{ opacity: expanded ? 1 : 0 }}
        className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent-primary/[0.06] to-transparent pointer-events-none"
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="text-text-tertiary group-hover:text-accent-primary transition-colors duration-500">
            {skill.icon}
          </div>
          <span className="font-mono text-xs text-text-tertiary/50">
            {skill.id}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-2xl md:text-3xl font-700 tracking-tight mb-4 group-hover:text-accent-primary transition-colors duration-300">
          {skill.title}
        </h3>

        {/* Description */}
        <p className="font-body text-text-secondary text-sm leading-relaxed mb-8">
          {skill.description}
        </p>

        {/* Capabilities */}
        <div className="flex flex-wrap gap-2">
          {skill.capabilities.map((cap) => (
            <span
              key={cap}
              className="font-mono text-[11px] px-3 py-1.5 rounded-full bg-white/[0.03] text-text-tertiary group-hover:text-text-secondary group-hover:bg-white/[0.06] transition-all duration-300 tracking-wider"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 md:py-44 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs text-accent-primary tracking-[0.3em] uppercase block mb-4"
          >
            Technical Skills
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="font-display text-4xl md:text-6xl font-800 tracking-tight"
          >
            What I
            <br />
            <span className="text-gradient">bring to the table</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
