export default function Hero() {
  return (
    <section id="home" className="hero relative" data-enter aria-labelledby="hero-heading">
      <div className="wrap relative z-10">
        <p className="eyebrow">Jonah del Rosario · Fullstack developer</p>
        <h1 id="hero-heading">Web applications,<br /><span className="text-accent-primary">front to back.</span></h1>
        <div className="hero-bottom">
          <p className="lead">I build web interfaces, APIs, and the databases behind them. My work spans trading tools, e-commerce, and real-time collaboration.</p>
          <div className="btn-row">
            <a href="#work" className="btn btn--primary">View projects <span aria-hidden="true">↘</span></a>
            <a href="#contact" className="btn btn--secondary">Contact Jonah</a>
          </div>
        </div>
      </div>
    </section>
  );
}
