"use client";

import { motion } from "framer-motion";

const line1 = "I build";
const line2 = "fullstack";
const line3 = "solutions";

const lineVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      delay: 0.6 + i * 0.15,
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
};

const charVariants = {
  hidden: { opacity: 0, y: 80, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.03,
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
};

function AnimatedLine({
  text,
  className,
  lineIndex,
}: {
  text: string;
  className?: string;
  lineIndex: number;
}) {
  return (
    <motion.div
      className={`overflow-hidden ${className || ""}`}
      custom={lineIndex}
      initial="hidden"
      animate="visible"
      variants={lineVariants}
    >
      <div className="flex flex-wrap" style={{ perspective: "600px" }}>
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            custom={lineIndex * 8 + i}
            initial="hidden"
            animate="visible"
            variants={charVariants}
            className="inline-block"
            style={{ transformOrigin: "bottom" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 0.3 }}
          className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(232, 255, 71, 0.06) 0%, transparent 70%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(71, 255, 202, 0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Grid lines background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full pt-32 pb-20">
        {/* Top tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-12 flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse-slow" />
          <span className="font-mono text-xs text-text-secondary tracking-[0.2em] uppercase">
            Available for opportunities
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="font-display font-800 text-[clamp(3rem,10vw,9rem)] leading-[0.9] tracking-[-0.03em]">
          <AnimatedLine text={line1} lineIndex={0} />
          <AnimatedLine
            text={line2}
            lineIndex={1}
            className="text-accent-primary"
          />
          <AnimatedLine text={line3} lineIndex={2} />
        </div>

        {/* Bottom row */}
        <div className="mt-16 md:mt-24 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="font-body text-lg md:text-xl text-text-secondary max-w-md leading-relaxed"
          >
            Hey, I&apos;m Jonah — a fullstack developer who turns complex problems
            into clean, scalable code. From frontend interfaces to backend
            architectures, I build the whole picture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="flex items-center gap-6"
          >
            <a
              href="#work"
              className="group magnetic-btn flex items-center gap-3 font-body text-sm font-medium px-8 py-4 rounded-full bg-accent-primary text-surface-primary tracking-wide uppercase hover:scale-105 transition-transform duration-300"
            >
              View Projects
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#about"
              className="font-body text-sm text-text-secondary hover:text-text-primary link-underline transition-colors tracking-wide uppercase"
            >
              About Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] text-text-tertiary tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-text-tertiary to-transparent"
        />
      </motion.div>
    </section>
  );
}
