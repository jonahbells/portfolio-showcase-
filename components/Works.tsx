import Link from "next/link";
import { featuredProjects } from "@/lib/portfolio";
import { projectAccent } from "@/lib/project-visuals";
import { AppleIcon, ArrowIcon, GooglePlayIcon, ProjectGlyph } from "@/components/Icons";

const cardTilts = ["-1.7deg", "1.45deg", "1.35deg", "-1.55deg"];

export default function Works() {
  return (
    <section id="work" className="section section-rule" aria-labelledby="work-heading" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-heading">Selected projects</h2>
          <Link className="link link-muted link-arrow" href="/work">
            All projects{" "}
            <span className="arrow">
              <ArrowIcon direction="right" />
            </span>
          </Link>
        </div>

        <div className="work-grid">
          {featuredProjects.map((project, index) => {
            const cardStyle = { "--tilt": cardTilts[index % cardTilts.length] } as React.CSSProperties;
            const content = (
              <>
                <div className="work-card-head">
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
                      <img src={project.icon} alt="" width={36} height={36} loading="lazy" decoding="async" />
                    ) : (
                      <ProjectGlyph slug={project.slug} />
                    )}
                  </span>

                  <div className="work-card-meta">
                    <span className="work-card-cat">{project.category}</span>
                    <span className="work-card-year">{project.year}</span>
                  </div>
                </div>

                <h3 id={`work-title-${project.slug}`} className="work-card-title">
                  {project.title}
                </h3>

                <p className="work-card-desc">{project.description}</p>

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

                <div className="work-card-foot">
                  <ul className="tags" aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="work-card-arrow" aria-hidden="true">
                    <ArrowIcon direction={project.url ? "up-right" : "right"} />
                  </span>
                </div>
              </>
            );

            if (project.url) {
              return (
                <a
                  key={project.slug}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-card"
                  style={cardStyle}
                  aria-labelledby={`work-title-${project.slug}`}
                >
                  {content}
                </a>
              );
            }

            return (
              <Link
                key={project.slug}
                href={`/work#${project.slug}`}
                className="work-card"
                style={cardStyle}
                aria-labelledby={`work-title-${project.slug}`}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
