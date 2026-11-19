"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { featuredProjects } from "@/lib/portfolio";
import { projectAccent, projectMonogram } from "@/lib/project-visuals";

const MotionLink = motion.create(Link);

const fan = [
  { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 3 },
  { x: 62, y: 26, rotate: 8, scale: 0.9, opacity: 0.78, zIndex: 2 },
  { x: -62, y: 26, rotate: -8, scale: 0.9, opacity: 0.78, zIndex: 1 },
];

export default function Works() {
  const reduceMotion = useReducedMotion();
  const deckRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLAnchorElement>(null);
  const [stacked, setStacked] = useState(true);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 860px)");
    const update = () => {
      setStacked(query.matches);
      if (query.matches) setActive(null);
    };
    update();
    setReady(true);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setEntered(true), 1000);
    return () => window.clearTimeout(timer);
  }, [ready]);

  function select(next: number | null) {
    setActive((current) => (current === next ? current : next));
  }

  function onDeckPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (stacked) return;
    const center = centerRef.current?.getBoundingClientRect();
    if (!center) return;
    const { clientX: x, clientY: y } = event;
    if (y < center.top - 16 || y > center.bottom + 16) {
      select(null);
      return;
    }
    if (x >= center.left && x <= center.right) select(0);
    else if (x < center.left) select(2);
    else select(1);
  }

  function onDeckPointerLeave() {
    if (deckRef.current?.contains(document.activeElement)) return;
    select(null);
  }

  function onDeckFocus(event: React.FocusEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-deck-index]");
    if (!card) return;
    const index = Number(card.dataset.deckIndex);
    if (Number.isInteger(index)) select(index);
  }

  function onDeckBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    select(null);
  }

  function target(index: number) {
    const position = stacked
      ? { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 1 }
      : fan[index];
    const isActive = !stacked && active === index;
    const isCenter = index === 0;

    return {
      ...position,
      x: typeof position.x === "number" ? `${position.x}%` : position.x,
      y: isActive ? position.y - 2 : position.y,
      scale: isActive && !isCenter ? 0.96 : position.scale,
      opacity: isActive ? 1 : position.opacity,
      zIndex: isActive ? 6 : position.zIndex,
      transition: reduceMotion
        ? { duration: 0 }
        : {
            type: "spring" as const,
            stiffness: 200,
            damping: 26,
            delay: stacked || entered ? 0 : 0.04 + index * 0.07,
          },
    };
  }

  const hidden = {
    opacity: 0,
    x: "0%",
    y: 34,
    rotate: 0,
    scale: 0.95,
    transition: { duration: 0 },
  };

  return (
    <section id="work" className="section work-section" aria-labelledby="work-heading" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-heading">Selected projects</h2>
          <a className="work-all link link-arrow" href="/work">All projects <span className="arrow" aria-hidden="true">→</span></a>
        </div>

        <div
          ref={deckRef}
          className={`project-deck${stacked ? " project-deck--stacked" : ""}`}
          onPointerMove={onDeckPointerMove}
          onPointerLeave={onDeckPointerLeave}
          onFocus={onDeckFocus}
          onBlur={onDeckBlur}
        >
          {featuredProjects.map((project, index) => {
            const isCenter = !stacked && index === 0;

            return (
              <MotionLink
                key={project.slug}
                ref={index === 0 ? centerRef : undefined}
                data-deck-index={index}
                href={`/work#${project.slug}`}
                aria-labelledby={`deck-title-${project.slug}`}
                className={`deck-card${isCenter ? " deck-card--center" : ""}`}
                style={stacked ? { position: "relative" } : { position: "absolute" }}
                initial={reduceMotion ? false : hidden}
                animate={reduceMotion ? target(index) : ready ? target(index) : hidden}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              >
                <div className="deck-pills">
                  <span className="pill pill--solid">#{index + 1} {project.category}</span>
                  <span className="pill">{project.year}</span>
                </div>
                <span
                  className="deck-mark"
                  style={{ backgroundColor: projectAccent(project.slug) }}
                  aria-hidden="true"
                >
                  {projectMonogram(project.title)}
                </span>
                <h3 id={`deck-title-${project.slug}`} className="deck-title">{project.title}</h3>
                <p className="deck-description">{project.description}</p>
                <ul className="deck-tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <span className="deck-action">View project <span aria-hidden="true">→</span></span>
              </MotionLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
