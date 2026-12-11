import { ArrowIcon } from "@/components/Icons";

export default function Hero() {
  return (
    <section id="home" className="hero relative" data-enter aria-labelledby="hero-heading">
      <div className="wrap">
        <h1 id="hero-heading">
          Web applications,
          <br />
          <span className="text-accent-primary">front to back.</span>
        </h1>
        <p className="hero-byline">Jonah del Rosario · Fullstack developer</p>
        <p className="lead hero-lead">
          I build web interfaces, APIs, and the databases behind them. My work spans trading tools, e-commerce, and real-time collaboration.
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
