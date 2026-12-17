import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";

export default function About() {
  return (
    <section id="about" className="section section-rule" aria-labelledby="about-heading" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="about-heading">About Jonah</h2>
          <Link className="link link-muted link-arrow" href="/experience">
            More{" "}
            <span className="arrow">
              <ArrowIcon direction="right" />
            </span>
          </Link>
        </div>

        <div className="about-layout">
          <div className="about-text">
            <p className="about-lead">
              Senior fullstack engineer with 6+ years shipping across{" "}
              <span className="text-accent-primary">mobile, web, and cloud infrastructure</span>.
            </p>
            <div className="about-copy">
              <p>
                I like owning how every layer fits together—what the interface needs, how the API serves it, how the data is modeled, and how releases reach production cleanly.
              </p>
              <p>
                Recently, I’ve built multi-channel e-commerce dashboards, VoIP calling monorepos, local-first health apps with custom Swift and Kotlin modules, and loyalty platforms live on the App Store and Google Play.
              </p>
              <p>
                Previously at Converge ICT Solutions, I spent three years building MuleSoft payment and Salesforce integrations alongside Next.js, GraphQL, and AWS systems.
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
      </div>
    </section>
  );
}
