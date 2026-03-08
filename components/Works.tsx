"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "TradeFlow",
    category: "Fintech SaaS Platform",
    year: "2025",
    description:
      "A real-time trading analytics dashboard with live market data, portfolio tracking, and AI-powered insights. Built with Next.js, WebSocket feeds, and a Node.js microservices backend.",
    tags: ["Next.js", "Node.js", "WebSocket", "PostgreSQL"],
    color: "#e8ff47",
    gradient: "from-[#e8ff47]/10 to-[#47ffca]/5",
  },
  {
    id: "02",
    title: "Nexora",
    category: "E-Commerce Platform",
    year: "2025",
    description:
      "Headless e-commerce solution with a custom CMS, real-time inventory management, Stripe payment integration, and a blazing-fast storefront built on edge functions.",
    tags: ["React", "Python", "Redis", "Stripe API"],
    color: "#47ffca",
    gradient: "from-[#47ffca]/10 to-[#4799ff]/5",
  },
  {
    id: "03",
    title: "CloudPulse",
    category: "DevOps Monitoring Tool",
    year: "2024",
    description:
      "Infrastructure monitoring platform with real-time log aggregation, custom alerting pipelines, and interactive dashboards visualizing system health across distributed services.",
    tags: ["TypeScript", "Docker", "AWS", "GraphQL"],
    color: "#ff6b47",
    gradient: "from-[#ff6b47]/10 to-[#ff47a1]/5",
  },
  {
    id: "04",
    title: "Collabra",
    category: "Real-Time Collaboration App",
    year: "2024",
    description:
      "Multiplayer document editor with presence indicators, version history, and conflict-free replicated data types (CRDTs) for seamless real-time co-authoring.",
    tags: ["Next.js", "WebRTC", "MongoDB", "Socket.io"],
    color: "#a78bfa",
    gradient: "from-[#a78bfa]/10 to-[#e8ff47]/5",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
      data-hover
    >
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient} border border-white/[0.04] transition-all duration-700`}
        style={{
          boxShadow: isHovered
            ? `0 40px 80px -20px ${project.color}15`
            : "none",
        }}
      >
        {/* Project Visual Area */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* Abstract visual placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{
                rotate: isHovered ? 45 : 0,
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-48 h-48 md:w-64 md:h-64"
            >
              {/* Geometric shapes */}
              <div
                className="absolute inset-0 rounded-full border-2 opacity-20"
                style={{ borderColor: project.color }}
              />
              <div
                className="absolute inset-6 rounded-full border opacity-15"
                style={{ borderColor: project.color }}
              />
              <div
                className="absolute inset-12 rounded-full opacity-10"
                style={{ backgroundColor: project.color }}
              />
              <motion.div
                animate={{ rotate: isHovered ? -90 : 0 }}
                transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 border opacity-20"
                style={{ borderColor: project.color }}
              />
            </motion.div>
          </div>

          {/* Number overlay */}
          <div className="absolute top-6 left-8 font-mono text-sm text-white/20">
            {project.id}
          </div>

          {/* Year overlay */}
          <div className="absolute top-6 right-8 font-mono text-sm text-white/20">
            {project.year}
          </div>

          {/* View Project CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.8,
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          >
            <span className="font-body text-sm font-medium px-8 py-3 rounded-full border border-white/20 text-white tracking-widest uppercase">
              View Project
            </span>
          </motion.div>
        </div>

        {/* Project Info */}
        <div className="p-8 md:p-10">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-700 tracking-tight mb-1">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-text-tertiary tracking-wider uppercase">
                {project.category}
              </p>
            </div>
            <motion.div
              animate={{ x: isHovered ? 0 : -8, opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg
                className="w-6 h-6"
                style={{ color: project.color }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </motion.div>
          </div>

          <p className="font-body text-text-secondary text-sm leading-relaxed mb-6 max-w-lg">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-3 py-1 rounded-full border border-white/[0.06] text-text-tertiary tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Works() {
  const headingRef = useRef(null);
  const isInView = useInView(headingRef, { once: true, margin: "-100px" });

  return (
    <section id="work" className="py-32 md:py-44">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headingRef} className="flex items-end justify-between mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs text-accent-primary tracking-[0.3em] uppercase block mb-4"
            >
              Selected Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="font-display text-4xl md:text-6xl font-800 tracking-tight"
            >
              Things I&apos;ve
              <br />
              <span className="text-gradient">built lately</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden md:block font-body text-text-secondary text-sm max-w-xs text-right"
          >
            Fullstack projects spanning frontend interfaces, backend systems,
            APIs, and everything in between.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
