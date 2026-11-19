import { contactEmail, resumeUrl, socialLinks } from "@/lib/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section section-alt contact-section" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="wrap">
        <h2 id="contact-heading">Have a project<br />or role in mind?</h2>
        <p className="lead">Tell me what you’re building, where you need help, and your timeline.</p>
        <div className="btn-row">
          <a href={`mailto:${contactEmail}`} className="btn btn--primary">Email Jonah <span aria-hidden="true">↗</span></a>
          {resumeUrl && <a href={resumeUrl} className="btn btn--secondary" download>Download résumé</a>}
        </div>
        {socialLinks.length > 0 && <nav className="social-links" aria-label="Social profiles">{socialLinks.map((social) => <a key={social.label} href={social.url} className="link">{social.label}</a>)}</nav>}
      </div>
    </section>
  );
}
