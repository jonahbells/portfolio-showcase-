export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} Jonah del Rosario</p>
        <div className="footer-links">
          <a href="/work" className="link link-arrow">All projects <span className="arrow" aria-hidden="true">→</span></a>
          <a href="#main" className="link link-arrow link-arrow--up">Back to top <span className="arrow" aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
