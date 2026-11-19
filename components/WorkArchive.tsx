"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { contactEmail, projects } from "@/lib/portfolio";
import { projectAccent, projectMonogram } from "@/lib/project-visuals";

const ease = [0.22, 1, 0.36, 1] as const;

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.18 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

export default function WorkArchive() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="archive-section" aria-labelledby="archive-heading" tabIndex={-1}>
      <div className="wrap">
        <Link className="link link-arrow link-arrow--back archive-back" href="/">
          <span className="arrow" aria-hidden="true">←</span> Back to home
        </Link>

        <motion.div
          className="archive-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <h1 id="archive-heading">All projects</h1>
          <div className="archive-intro-copy">
            <p className="lead">Four fullstack projects across trading, commerce, cloud infrastructure, and real-time collaboration.</p>
            <p className="archive-count"><span>04</span> projects · 2024—2025</p>
          </div>
        </motion.div>

        <motion.div
          className="archive-grid"
          variants={grid}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              id={project.slug}
              className="archive-card"
              variants={card}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileFocus={reduceMotion ? undefined : { y: -2 }}
            >
              <div className="archive-card-top">
                <span className="archive-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="pill">{project.category}</span>
                <span className="archive-year">{project.year}</span>
              </div>
              <span
                className="archive-mark"
                style={{ backgroundColor: projectAccent(project.slug) }}
                aria-hidden="true"
              >
                {projectMonogram(project.title)}
              </span>
              <h2>{project.title}</h2>
              <p className="archive-description">{project.description}</p>
              <ul className="tags" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="archive-cta"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease, delay: 0.5 }}
        >
          <h2>Have a project like these?</h2>
          <a href={`mailto:${contactEmail}`} className="btn btn--primary">Email Jonah <span aria-hidden="true">↗</span></a>
        </motion.div>
      </div>
    </section>
  );
}
