"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const items = [
  "REACT",
  "NEXT.JS",
  "TYPESCRIPT",
  "NODE.JS",
  "PYTHON",
  "POSTGRESQL",
  "DOCKER",
  "AWS",
  "TAILWIND CSS",
  "GRAPHQL",
  "REDIS",
  "MONGODB",
];

export default function Marquee() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className="py-10 border-y border-white/[0.06] overflow-hidden"
    >
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-2xl md:text-4xl font-700 text-text-tertiary/40 tracking-tight mx-8">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-accent-primary/30" />
          </span>
        ))}
      </div>
    </motion.div>
  );
}
