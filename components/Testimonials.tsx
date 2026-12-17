"use client";

import Link from "next/link";
import { useState } from "react";
import { testimonials } from "@/lib/portfolio";
import { ArrowIcon } from "@/components/Icons";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const active = testimonials[activeIndex];
  const total = testimonials.length;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  function select(index: number) {
    setActiveIndex((index + total) % total);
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
            <div className="feedback-nav" role="group" aria-label="Switch testimonial">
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
          role="region"
          aria-roledescription="slide"
          aria-label={`Testimonial ${activeIndex + 1} of ${total}`}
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
                href={`/work/${active.projectSlug}`}
                className="link link-muted link-arrow testimonial-project-link"
              >
                Read case study{" "}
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
      </div>
    </section>
  );
}
