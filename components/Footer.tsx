"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer ref={ref} className="py-10 border-t border-white/[0.04]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-2">
            <span className="font-display font-800 text-base tracking-tight text-text-secondary">
              JD
            </span>
            <span className="text-accent-primary font-display font-800 text-base">
              .
            </span>
            <span className="font-mono text-xs text-text-tertiary ml-4">
              &copy; {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="font-mono text-xs text-text-tertiary hover:text-text-secondary transition-colors tracking-wider uppercase"
            >
              GitHub
            </a>
            <a
              href="#"
              className="font-mono text-xs text-text-tertiary hover:text-text-secondary transition-colors tracking-wider uppercase"
            >
              LinkedIn
            </a>
            <span className="font-mono text-xs text-text-tertiary/50">
              Designed & built by JD
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
