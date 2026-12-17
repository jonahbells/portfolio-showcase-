import { ArrowIcon } from "@/components/Icons";

export default function Hero() {
  return (
    <section id="home" className="hero relative" data-enter aria-labelledby="hero-heading">
      <div className="wrap">
        <h1 id="hero-heading">
          Web &amp; mobile apps,
          <br />
          <span className="text-accent-primary">front to back.</span>
        </h1>
        <p className="hero-byline">Jonah del Rosario · Senior Fullstack &amp; Mobile Engineer</p>
        <p className="lead hero-lead">
          I build production web dashboards, React Native apps, and the APIs and cloud backends behind them—shipping across Japan and the Philippines.
        </p>
        <div className="btn-row">
          <a href="#work" className="btn btn--primary">
            View projects <ArrowIcon direction="down-right" />
          </a>
          <a href="#contact" className="btn btn--secondary">
            Contact Jonah
          </a>
        </div>
      </div>
    </section>
  );
}
