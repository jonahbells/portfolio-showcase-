import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} Jonah del Rosario</p>
          <div className="footer-links">
            <Link href="/work" className="link link-arrow">
              All projects{" "}
              <span className="arrow">
                <ArrowIcon direction="right" />
              </span>
            </Link>
            <a href="#main" className="link link-arrow link-arrow--up">
              Back to top{" "}
              <span className="arrow">
                <ArrowIcon direction="up" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
