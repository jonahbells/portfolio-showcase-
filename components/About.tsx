"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "4+", label: "Years building" },
  { value: "30+", label: "Projects shipped" },
  { value: "15+", label: "Technologies" },
  { value: "100%", label: "Passion driven" },
];

const principles = [
  {
    number: "01",
    title: "End-to-End Thinking",
    description:
      "I don't just build features — I think about the full lifecycle. From database schema to deployment pipeline, every decision connects.",
  },
  {
    number: "02",
    title: "Clean, Scalable Code",
    description:
      "Code should read like well-written prose. I write maintainable systems that your future self (or team) will thank you for.",
  },
  {
    number: "03",
    title: "Ship, Iterate, Improve",
    description:
      "Perfect is the enemy of done. I believe in shipping fast, gathering feedback, and continuously refining until it's right.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-32 md:py-44 relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section intro */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-28">
          <div className="md:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs text-accent-primary tracking-[0.3em] uppercase block mb-4"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-800 tracking-tight leading-[1.05]"
            >
              Code is
              <br />
              <span className="text-gradient">my craft</span>
            </motion.h2>
          </div>

          <div className="md:col-span-7 md:pt-12">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-body text-lg md:text-xl text-text-secondary leading-relaxed mb-6"
            >
              I&apos;m JD — a fullstack developer and software engineer who thrives
              at the intersection of frontend finesse and backend robustness. I
              love taking an idea from concept to deployment, owning every layer
              of the stack.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="font-body text-base text-text-tertiary leading-relaxed"
            >
              Whether it&apos;s architecting RESTful APIs, designing responsive
              interfaces, optimizing database queries, or setting up CI/CD
              pipelines — I bring the same level of care and precision to every
              part of the process.
            </motion.p>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden mb-28"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-surface-primary p-8 md:p-12 text-center"
            >
              <div className="font-display text-3xl md:text-5xl font-800 tracking-tight text-accent-primary mb-2">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-text-tertiary tracking-wider uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Principles */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="font-mono text-xs text-text-tertiary tracking-[0.3em] uppercase block mb-12"
          >
            How I Work
          </motion.span>

          <div className="space-y-0">
            {principles.map((principle, i) => (
              <PrincipleRow key={principle.number} principle={principle} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PrincipleRow({
  principle,
  index,
}: {
  principle: (typeof principles)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 border-t border-white/[0.06] hover:border-accent-primary/20 transition-colors duration-500"
    >
      <div className="md:col-span-1">
        <span className="font-mono text-sm text-accent-primary/50 group-hover:text-accent-primary transition-colors">
          {principle.number}
        </span>
      </div>
      <div className="md:col-span-4">
        <h3 className="font-display text-xl md:text-2xl font-700 tracking-tight group-hover:text-accent-primary transition-colors duration-300">
          {principle.title}
        </h3>
      </div>
      <div className="md:col-span-7">
        <p className="font-body text-text-secondary leading-relaxed">
          {principle.description}
        </p>
      </div>
    </motion.div>
  );
}
