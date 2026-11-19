"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { contactEmail } from "@/lib/portfolio";
import ThemeToggle from "@/components/ThemeToggle";
import SoundToggle from "@/components/SoundToggle";

export default function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const navLinks = [
    { label: "Work", href: isHome ? "#work" : "/work" },
    { label: "About", href: isHome ? "#about" : "/#about" },
    { label: "Skills", href: isHome ? "#skills" : "/#skills" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const threshold = 24; // px scrolled before the header turns blurry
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
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) dialogRef.current?.close(); };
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
    // Native dialog restores trigger focus; then move it to the chosen section.
    requestAnimationFrame(() => document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true }));
  }

  return (
    <>
      <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <a href="#main" className="skip-link">Skip to content</a>
          <a href={isHome ? "#home" : "/#home"} className="wordmark" aria-label="Jonah del Rosario, home">JD<span aria-hidden="true">.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => <a key={link.label} href={link.href} className="link" aria-current={link.label === "Work" && pathname === "/work" ? "page" : undefined}>{link.label}</a>)}
          </nav>
          <div className="nav-controls">
            <SoundToggle />
            <ThemeToggle />
            <button type="button" className="menu-toggle btn btn--secondary" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-haspopup="dialog" onClick={openMenu}>Menu <span aria-hidden="true">☰</span></button>
          </div>
        </div>
      </header>
      <dialog ref={dialogRef} id="mobile-menu" className="mobile-menu" aria-labelledby="menu-title" onClose={() => setMenuOpen(false)}>
        <div className="wrap mobile-menu-inner">
          <div className="mobile-menu-head">
            <p id="menu-title">Navigation</p>
            <button type="button" className="btn btn--secondary" onClick={() => dialogRef.current?.close()} autoFocus>Close menu <span aria-hidden="true">×</span></button>
          </div>
          <nav aria-label="Mobile navigation">
            {navLinks.map((link) => <a key={link.label} href={link.href} className="link" onClick={() => navigateToSection(link.href)}>{link.label}</a>)}
          </nav>
          <a href={`mailto:${contactEmail}`} className="btn btn--primary" onClick={() => dialogRef.current?.close()}>Email Jonah <span aria-hidden="true">↗</span></a>
        </div>
      </dialog>
    </>
  );
}
