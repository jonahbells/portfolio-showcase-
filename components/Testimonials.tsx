"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "JD didn't just write code — he understood our product deeply and proposed solutions we hadn't even considered. Our platform's performance improved by 3x after his backend refactor. An absolute game-changer.",
    author: "Sarah Chen",
    role: "CTO, TradeFlow",
    avatar: "SC",
  },
  {
    quote:
      "Working with JD felt effortless. He took ownership of the entire stack, from designing the database schema to polishing the UI animations. Delivered ahead of schedule with zero hand-holding.",
    author: "Marcus Webb",
    role: "Founder, Nexora",
    avatar: "MW",
  },
  {
    quote:
      "JD is the rare developer who's equally comfortable debugging a Kubernetes deployment and fine-tuning a pixel-perfect frontend. His code is clean, well-documented, and a joy to maintain.",
    author: "Aisha Patel",
    role: "Engineering Lead, CloudPulse",
    avatar: "AP",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-32 md:py-44 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs text-accent-primary tracking-[0.3em] uppercase block mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-4xl md:text-6xl font-extrabold tracking-tight mb-20"
          >
            What people
            <br />
            <span className="text-gradient">say about me</span>
          </motion.h2>
        </div>

        {/* Testimonial Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quote */}
          <div className="lg:col-span-8">
            <div className="relative min-h-[200px]">
              {testimonials.map((testimonial, i) => (
                <motion.blockquote
                  key={i}
                  initial={false}
                  animate={{
                    opacity: activeIndex === i ? 1 : 0,
                    y: activeIndex === i ? 0 : 20,
                    position: activeIndex === i ? "relative" : "absolute",
                  }}
                  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  className="top-0 left-0 w-full"
                  style={{
                    pointerEvents: activeIndex === i ? "auto" : "none",
                  }}
                >
                  {/* Large quote mark */}
                  <span className="block font-display text-8xl text-accent-primary/10 leading-none mb-4 select-none">
                    &ldquo;
                  </span>
                  <p className="font-body text-xl md:text-2xl lg:text-3xl text-text-primary leading-relaxed -mt-16 ml-2">
                    {testimonial.quote}
                  </p>
                </motion.blockquote>
              ))}
            </div>
          </div>

          {/* Selector */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {testimonials.map((testimonial, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                onClick={() => setActiveIndex(i)}
                className={`group text-left p-6 rounded-xl border transition-all duration-500 ${
                  activeIndex === i
                    ? "border-accent-primary/20 bg-accent-muted"
                    : "border-white/[0.04] bg-transparent hover:border-white/[0.08] hover:bg-surface-secondary/30"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-medium transition-colors duration-300 ${
                      activeIndex === i
                        ? "bg-accent-primary text-surface-primary"
                        : "bg-surface-tertiary text-text-tertiary"
                    }`}
                  >
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div
                      className={`font-display text-sm font-semibold transition-colors duration-300 ${
                        activeIndex === i
                          ? "text-text-primary"
                          : "text-text-secondary"
                      }`}
                    >
                      {testimonial.author}
                    </div>
                    <div className="font-mono text-xs text-text-tertiary">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
