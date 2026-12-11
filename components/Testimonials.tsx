"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { testimonials } from "@/lib/portfolio";
import { ArrowIcon } from "@/components/Icons";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (testimonials.length === 0) return null;

  const active = testimonials[activeIndex];
  const total = testimonials.length;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  function select(index: number, focusTab = false) {
    const next = (index + total) % total;
    setActiveIndex(next);
    if (focusTab) {
      tabRefs.current[next]?.focus();
    }
  }

  function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(index + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      select(total - 1, true);
    }
  }

  return (
    <section
      id="feedback"
      className="section section-rule"
      aria-labelledby="feedback-heading"
      tabIndex={-1}
    >
      <div className="wrap">
        <div className="section-head feedback-head">
          <h2 id="feedback-heading">Client feedback</h2>

          <div className="feedback-controls">
            <span className="feedback-counter" aria-live="polite">
              <span>{formattedIndex}</span> / {formattedTotal}
            </span>
            <div className="feedback-nav" aria-label="Switch testimonial">
              <button
                type="button"
                className="feedback-arrow-btn"
                aria-label="Previous testimonial"
                onClick={() => select(activeIndex - 1)}
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                className="feedback-arrow-btn"
                aria-label="Next testimonial"
                onClick={() => select(activeIndex + 1)}
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </div>
        </div>

        <div
          id={`testimonial-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`testimonial-tab-${active.id}`}
          className="testimonial-stage"
        >
          <div key={active.id} className="testimonial-content">
            <div className="testimonial-meta-row">
              <div className="testimonial-project">
                {active.projectIcon && (
                  <span
                    className={`project-icon project-icon--sm${
                      active.projectIconFill ? " project-icon--full" : " project-icon--image"
                    }`}
                    style={active.projectIconBg ? { backgroundColor: active.projectIconBg } : undefined}
                    aria-hidden="true"
                  >
                    <img
                      src={active.projectIcon}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                )}
                <span className="testimonial-project-name">{active.project}</span>
                <span className="testimonial-sep" aria-hidden="true">
                  ·
                </span>
                <span className="testimonial-year">{active.year}</span>
              </div>

              <Link
                href={`/work#${active.projectSlug}`}
                className="link link-muted link-arrow testimonial-project-link"
              >
                View project{" "}
                <span className="arrow">
                  <ArrowIcon direction="right" />
                </span>
              </Link>
            </div>

            <blockquote className="testimonial-quote">
              <p>&ldquo;{active.quote}&rdquo;</p>
            </blockquote>

            <div className="testimonial-author-row">
              <span className="testimonial-avatar" aria-hidden="true">
                {active.initials}
              </span>
              <div className="testimonial-author-info">
                <div className="testimonial-author">{active.author}</div>
                <div className="testimonial-role">{active.role}</div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="testimonial-tabs" role="tablist" aria-label="Select client feedback">
          {testimonials.map((item, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`testimonial-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`testimonial-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                className={`testimonial-tab${isSelected ? " testimonial-tab--active" : ""}`}
                onClick={() => select(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span className="testimonial-tab-dot" aria-hidden="true" />
                <span className="testimonial-tab-text">
                  <span className="testimonial-tab-author">{item.author}</span>
                  <span className="testimonial-tab-role">{item.role}</span>
                </span>
              </button>
            );
          })}
        </div> */}
      </div>
    </section>
  );
}
