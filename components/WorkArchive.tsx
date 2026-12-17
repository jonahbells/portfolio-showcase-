"use client";

import Link from "next/link";
import { useState } from "react";
import { contactEmail, projects, type ProjectPlatform } from "@/lib/portfolio";
import { projectAccent } from "@/lib/project-visuals";
import { AppleIcon, ArrowIcon, GooglePlayIcon, ProjectGlyph } from "@/components/Icons";

type FilterOption = "All" | ProjectPlatform;
const filterOptions: FilterOption[] = ["All", "Web", "Mobile"];

export default function WorkArchive() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.platforms.includes(filter));

  return (
    <section className="archive-section" aria-labelledby="archive-heading" tabIndex={-1}>
      <div className="wrap">
        <Link className="link link-muted link-arrow link-arrow--back archive-back" href="/">
          <span className="arrow">
            <ArrowIcon direction="left" />
          </span>{" "}
          Back to home
        </Link>

        <div className="archive-intro">
          <h1 id="archive-heading">All projects</h1>
          <p className="lead">
            Fullstack web and mobile case studies across multi-channel e-commerce, VoIP monorepos, health tracking, and loyalty rewards.
          </p>

          <div className="archive-toolbar">
            <div className="filter-pills" role="group" aria-label="Filter projects by platform">
              {filterOptions.map((option) => {
                const count =
                  option === "All"
                    ? projects.length
                    : projects.filter((project) => project.platforms.includes(option)).length;
                const active = filter === option;

                return (
                  <button
                    key={option}
                    type="button"
                    className={`filter-pill${active ? " filter-pill--active" : ""}`}
                    aria-pressed={active}
                    onClick={() => setFilter(option)}
                  >
                    {option} <span className="filter-pill-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <p className="archive-count" aria-live="polite">
              Showing <span>{String(filteredProjects.length).padStart(2, "0")}</span> of{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="archive-list">
          {filteredProjects.map((project, index) => (
            <article key={project.slug} id={project.slug} className="archive-item">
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
                  <h2>
                    <Link href={`/work/${project.slug}`} className="archive-title-link">
                      {project.title}
                    </Link>
                  </h2>
                </div>
                <div className="archive-item-meta">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
              </div>

              <p className="archive-description">{project.description}</p>

              {project.stores && (
                <div
                  className="store-badges"
                  aria-label={`Available on App Store and Google Play${project.stores.region ? ` in ${project.stores.region}` : ""}`}
                >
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

                <div className="archive-actions">
                  <Link href={`/work/${project.slug}`} className="link link-arrow archive-visit">
                    Case study{" "}
                    <span className="arrow">
                      <ArrowIcon direction="right" />
                    </span>
                  </Link>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link link-muted link-arrow archive-visit"
                    >
                      Live site{" "}
                      <span className="arrow">
                        <ArrowIcon direction="up-right" />
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="archive-cta">
          <h2>Have a project like these?</h2>
          <a href={`mailto:${contactEmail}`} className="btn btn--primary">
            Email Jonah <ArrowIcon direction="up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
