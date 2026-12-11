"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { contactEmail, projects } from "@/lib/portfolio";
import { projectAccent } from "@/lib/project-visuals";
import { AppleIcon, ArrowIcon, GooglePlayIcon, ProjectGlyph } from "@/components/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

export default function WorkArchive() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="archive-section" aria-labelledby="archive-heading" tabIndex={-1}>
      <div className="wrap">
        <Link className="link link-muted link-arrow link-arrow--back archive-back" href="/">
          <span className="arrow">
            <ArrowIcon direction="left" />
          </span>{" "}
          Back to home
        </Link>

        <motion.div
          className="archive-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <h1 id="archive-heading">All projects</h1>
          <p className="lead">
            Fullstack and mobile projects across multi-channel e-commerce, VoIP monorepos, health tracking, and loyalty rewards.
          </p>
          <p className="archive-count">
            <span>{String(projects.length).padStart(2, "0")}</span> projects · 2026
          </p>
        </motion.div>

        <motion.div
          className="archive-list"
          variants={list}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              id={project.slug}
              className="archive-item"
              variants={item}
            >
              <div className="archive-item-head">
                <div className="archive-item-title-group">
                  <span className="archive-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`project-icon project-icon--sm${project.icon ? (project.iconFill ? " project-icon--full" : " project-icon--image") : ""}`}
                    style={
                      project.icon
                        ? project.iconBg
                          ? { backgroundColor: project.iconBg }
                          : undefined
                        : { color: projectAccent(project.slug) }
                    }
                    aria-hidden="true"
                  >
                    {project.icon ? (
                      <img src={project.icon} alt="" width={28} height={28} loading="lazy" decoding="async" />
                    ) : (
                      <ProjectGlyph slug={project.slug} />
                    )}
                  </span>
                  <h2>{project.title}</h2>
                </div>
                <div className="archive-item-meta">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
              </div>
              <p className="archive-description">{project.description}</p>
              {project.stores && (
                <div className="store-badges" aria-label={`Available on App Store and Google Play${project.stores.region ? ` in ${project.stores.region}` : ""}`}>
                  {project.stores.apple && (
                    <span className="store-badge">
                      <AppleIcon /> App Store
                    </span>
                  )}
                  {project.stores.google && (
                    <span className="store-badge">
                      <GooglePlayIcon /> Google Play
                    </span>
                  )}
                  {project.stores.region && (
                    <span className="store-region">{project.stores.region}</span>
                  )}
                </div>
              )}
              <div className="archive-item-foot">
                <ul className="tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-arrow archive-visit"
                  >
                    Visit site{" "}
                    <span className="arrow">
                      <ArrowIcon direction="up-right" />
                    </span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="archive-cta"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease, delay: 0.3 }}
        >
          <h2>Have a project like these?</h2>
          <a href={`mailto:${contactEmail}`} className="btn btn--primary">
            Email Jonah <ArrowIcon direction="up-right" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
