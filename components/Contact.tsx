import { availability, contactEmail, resumeUrl } from "@/lib/portfolio";
import { ArrowIcon } from "@/components/Icons";

export default function Contact() {
  return (
    <section id="contact" className="section section-rule contact-section" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="wrap">
        <p className="availability-line">
          <span className="availability-dot" aria-hidden="true" />
          <span>{availability.status}</span>
          <span className="availability-sep" aria-hidden="true">·</span>
          <span>{availability.location}</span>
        </p>

        <h2 id="contact-heading">
          Have a project
          <br />
          or role in mind?
        </h2>
        <p className="lead">
          Tell me what you’re building, where you need help, and your timeline.
        </p>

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
    </section>
  );
}
