import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { AppleIcon, ArrowIcon, GooglePlayIcon, ProjectGlyph } from "@/components/Icons";
import { contactEmail, getProjectBySlug, projects, testimonials } from "@/lib/portfolio";
import { projectAccent } from "@/lib/project-visuals";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: "Project not found | Jonah del Rosario" };
  }

  return {
    title: `${project.title} — Case Study | Jonah del Rosario`,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | Jonah del Rosario`,
      description: project.description,
      type: "article",
      locale: "en_US",
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Jonah del Rosario`,
      description: project.description,
    },
  };
}

export default function ProjectCaseStudyPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const projectTestimonial = testimonials.find((item) => item.projectSlug === project.slug);

  return (
    <div className="relative isolate">
      <Navigation />
      <main id="main" tabIndex={-1} className="work-page">
        <article className="case-section" aria-labelledby="case-heading">
          <div className="wrap">
            <Link className="link link-muted link-arrow link-arrow--back archive-back" href="/work">
              <span className="arrow">
                <ArrowIcon direction="left" />
              </span>{" "}
              All projects
            </Link>

            <header className="case-header">
              <div className="case-kicker">
                <span
                  className={`project-icon${project.icon ? (project.iconFill ? " project-icon--full" : " project-icon--image") : ""}`}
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
                    <img src={project.icon} alt="" width={36} height={36} decoding="async" />
                  ) : (
                    <ProjectGlyph slug={project.slug} />
                  )}
                </span>
                <div className="case-kicker-text">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
              </div>

              <h1 id="case-heading">{project.title}</h1>
              <p className="lead">{project.overview}</p>

              {(project.url || project.stores) && (
                <div className="case-links">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      Visit live site <ArrowIcon direction="up-right" />
                    </a>
                  )}

                  {project.stores && (
                    <div className="store-badges store-badges--case">
                      {project.stores.apple &&
                        (project.stores.appleUrl ? (
                          <a
                            href={project.stores.appleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="store-badge store-badge--link"
                          >
                            <AppleIcon /> App Store <ArrowIcon direction="up-right" />
                          </a>
                        ) : (
                          <span className="store-badge">
                            <AppleIcon /> App Store
                          </span>
                        ))}

                      {project.stores.google &&
                        (project.stores.googleUrl ? (
                          <a
                            href={project.stores.googleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="store-badge store-badge--link"
                          >
                            <GooglePlayIcon /> Google Play <ArrowIcon direction="up-right" />
                          </a>
                        ) : (
                          <span className="store-badge">
                            <GooglePlayIcon /> Google Play
                          </span>
                        ))}

                      {project.stores.region && (
                        <span className="store-region">{project.stores.region}</span>
                      )}
                    </div>
                  )}
                </div>
              )}

              <dl className="case-facts">
                <div className="case-fact">
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
                <div className="case-fact">
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div className="case-fact">
                  <dt>Platforms</dt>
                  <dd>{project.platforms.join(" & ")}</dd>
                </div>
                <div className="case-fact">
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
              </dl>
            </header>

            {project.screenshots && project.screenshots.length > 0 && (
              <section className="case-block" aria-label={`${project.title} screenshots`}>
                <div className="case-gallery">
                  {project.screenshots.map((shot) => (
                    <figure key={shot.src} className="case-shot">
                      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
                      {shot.caption && <figcaption>{shot.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <section className="case-block" aria-labelledby="case-challenge">
              <h2 id="case-challenge">The challenge</h2>
              <p className="case-prose">{project.challenge}</p>
            </section>

            <section className="case-block" aria-labelledby="case-architecture">
              <h2 id="case-architecture">Architecture &amp; implementation</h2>
              <ul className="case-list">
                {project.architecture.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="case-block" aria-labelledby="case-highlights">
              <h2 id="case-highlights">Key outcomes</h2>
              <ul className="case-list">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="case-block" aria-labelledby="case-stack">
              <h2 id="case-stack">Technologies</h2>
              <ul className="case-tags" aria-label={`${project.title} stack`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </section>

            {projectTestimonial && (
              <section className="case-block" aria-labelledby="case-feedback">
                <h2 id="case-feedback">Client note</h2>
                <div className="testimonial-stage case-testimonial">
                  <blockquote className="testimonial-quote">
                    <p>&ldquo;{projectTestimonial.quote}&rdquo;</p>
                  </blockquote>
                  <div className="testimonial-author-row">
                    <span className="testimonial-avatar" aria-hidden="true">
                      {projectTestimonial.initials}
                    </span>
                    <div className="testimonial-author-info">
                      <div className="testimonial-author">{projectTestimonial.author}</div>
                      <div className="testimonial-role">{projectTestimonial.role}</div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            <nav className="case-footer-nav" aria-label="Next project">
              <div className="case-next">
                <span className="case-next-label">Next case study</span>
                <Link href={`/work/${nextProject.slug}`} className="link link-arrow case-next-link">
                  {nextProject.title}{" "}
                  <span className="arrow">
                    <ArrowIcon direction="right" />
                  </span>
                </Link>
              </div>
              <a href={`mailto:${contactEmail}`} className="btn btn--primary">
                Discuss a similar project <ArrowIcon direction="up-right" />
              </a>
            </nav>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
