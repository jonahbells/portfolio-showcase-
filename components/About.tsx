import { ArrowIcon } from "@/components/Icons";

export default function About() {
  return (
    <section id="about" className="section section-rule" aria-labelledby="about-heading" tabIndex={-1}>
      <div className="wrap about-layout">
        <div className="about-text">
          <h2 id="about-heading">About Jonah</h2>
          <p className="about-lead">
            I’m a fullstack developer who works across the{" "}
            <span className="text-accent-primary">interface, backend, and deployment</span>.
          </p>
          <div className="about-copy">
            <p>
              I like working through how the pieces fit: what the interface needs, how the API serves it, and how the data is stored.
            </p>
            <p>
              My work includes responsive interfaces, REST and GraphQL APIs, database queries, and CI/CD pipelines.
            </p>
            <p>
              When building a feature, I consider how it will be tested, deployed, and maintained alongside the code itself.
            </p>
          </div>
          <a className="link link-arrow about-link" href="#contact">
            Get in touch{" "}
            <span className="arrow">
              <ArrowIcon direction="right" />
            </span>
          </a>
        </div>
        <figure className="about-portrait">
          <img
            src="/profile/jonah-del-rosario-cutout.webp"
            alt="Portrait of Jonah del Rosario"
            width={900}
            height={998}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}
