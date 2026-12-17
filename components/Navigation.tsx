"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { contactEmail } from "@/lib/portfolio";
import ThemeToggle from "@/components/ThemeToggle";
import SoundToggle from "@/components/SoundToggle";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/Icons";

export default function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const navLinks = [
    { label: "Work", href: isHome ? "#work" : "/work" },
    { label: "About", href: isHome ? "#about" : "/#about" },
    { label: "Skills", href: isHome ? "#skills" : "/#skills" },
    { label: "Feedback", href: isHome ? "#feedback" : "/#feedback" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const threshold = 16;
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 720px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => {
      document.body.style.overflow = originalOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  function openMenu() {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  }

  function navigateToSection(href: string) {
    dialogRef.current?.close();
    if (!href.startsWith("#")) return;
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true })
    );
  }

  return (
    <>
      <header className="nav-shell">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className={`nav-bar${scrolled ? " nav-bar--scrolled" : ""}`}>
          <a
            href={isHome ? "#home" : "/#home"}
            className="wordmark"
            aria-label="Jonah del Rosario, home"
          >
            JD<span aria-hidden="true">.</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isCurrent =
                (link.label === "Work" && (pathname === "/work" || pathname.startsWith("/work/"))) ||
                (link.label === "About" && pathname === "/experience");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link${isCurrent ? " nav-link--current" : ""}`}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-controls">
            <SoundToggle />
            <ThemeToggle />
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              aria-label="Open navigation menu"
              onClick={openMenu}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="mobile-menu"
        aria-labelledby="menu-title"
        onClose={() => setMenuOpen(false)}
      >
        <div className="wrap mobile-menu-inner">
          <div className="mobile-menu-head">
            <p id="menu-title">Navigation</p>
            <button
              type="button"
              className="menu-close"
              aria-label="Close navigation menu"
              onClick={() => dialogRef.current?.close()}
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => navigateToSection(link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${contactEmail}`}
            className="btn btn--primary"
            onClick={() => dialogRef.current?.close()}
          >
            Email Jonah <ArrowIcon direction="up-right" />
          </a>
        </div>
      </dialog>
    </>
  );
}
