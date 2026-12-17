import Link from "next/link";
import { contactEmail, experience, resumeUrl } from "@/lib/portfolio";
import { ArrowIcon } from "@/components/Icons";

export default function Experience() {
  return (
    <section className="archive-section" aria-labelledby="experience-heading" tabIndex={-1}>
      <div className="wrap">
        <Link className="link link-muted link-arrow link-arrow--back archive-back" href="/#about">
          <span className="arrow">
            <ArrowIcon direction="left" />
          </span>{" "}
          Back to home
        </Link>

        <div className="archive-intro">
          <h1 id="experience-heading">Experience</h1>
          <p className="lead">
            6+ years building web applications, React Native mobile apps, and enterprise integrations across Japan and the Philippines.
          </p>
        </div>

        <ol className="experience-list">
          {experience.map((item) => (
            <li key={item.id} className="experience-item">
              <div className="experience-head">
                <div className="experience-title-group">
                  <h2>{item.role}</h2>
                  <p className="experience-company">{item.company}</p>
                </div>
                <div className="experience-meta">
                  <span className="experience-period">{item.period}</span>
                  <span className="experience-location">{item.location}</span>
                </div>
              </div>

              <p className="experience-summary">{item.summary}</p>

              <ul className="experience-highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="archive-cta">
          <h2>Want the full background?</h2>
          <div className="btn-row">
            <a href={`mailto:${contactEmail}`} className="btn btn--primary">
              Email Jonah <ArrowIcon direction="up-right" />
            </a>
            {resumeUrl && (
              <a href={resumeUrl} className="btn btn--secondary" download>
                Download résumé
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
