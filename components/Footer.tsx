import Link from "next/link";
import { contactEmail, projects, resumeUrl, socialLinks } from "@/lib/portfolio";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "All projects", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Feedback", href: "/#feedback" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              {/* <Link href="/" className="wordmark" aria-label="Jonah del Rosario, home">
                JD<span aria-hidden="true">.</span>
              </Link> */}
              <p className="footer-lede">
                Web dashboards, React Native apps, and cloud backends.
              </p>
            </div>

            <nav className="footer-col" aria-labelledby="footer-pages">
              <h3 id="footer-pages">Pages</h3>
              <ul className="footer-list">
                {pageLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer-col" aria-labelledby="footer-projects">
              <h3 id="footer-projects">Projects</h3>
              <ul className="footer-list">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer-col" aria-labelledby="footer-socials">
              <h3 id="footer-socials">Socials</h3>
              <ul className="footer-list">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${contactEmail}`}>Email</a>
                </li>
                {resumeUrl && (
                  <li>
                    <a href={resumeUrl} download>
                      Résumé
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          </div>

          <div className="footer-legal">
            <span>© {new Date().getFullYear()} Jonah del Rosario</span>
            <span>Pasig City, Philippines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
