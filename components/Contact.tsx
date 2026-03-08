"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 md:py-44 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(232, 255, 71, 0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative">
        <div ref={ref} className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs text-accent-primary tracking-[0.3em] uppercase block mb-4"
          >
            Get in Touch
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-800 tracking-tight leading-[0.95] mb-8"
          >
            Let&apos;s build
            <br />
            something{" "}
            <span className="shimmer-text">together</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-body text-lg text-text-secondary max-w-xl leading-relaxed mb-14"
          >
            Got a project idea, a role to fill, or just want to talk tech?
            I&apos;m always open to interesting conversations and new
            opportunities.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start gap-6"
          >
            <a
              href="mailto:delrosariojonahagliam@gmail.com"
              className="group magnetic-btn inline-flex items-center gap-4 font-body text-base font-medium px-10 py-5 rounded-full bg-accent-primary text-surface-primary tracking-wide hover:scale-105 transition-transform duration-300"
            >
              <span>delrosariojonahagliam@gmail.com</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </a>

            <a
              href="#"
              className="inline-flex items-center gap-3 font-body text-base text-text-secondary hover:text-text-primary transition-colors link-underline py-5"
            >
              <span>Download Resume</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Contact details grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-28 pt-12 border-t border-white/[0.06]"
        >
          <div>
            <h4 className="font-mono text-xs text-text-tertiary tracking-[0.2em] uppercase mb-4">
              Location
            </h4>
            <p className="font-body text-text-secondary">
              Open to remote
              <br />
              <span className="text-text-tertiary">& on-site opportunities</span>
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs text-text-tertiary tracking-[0.2em] uppercase mb-4">
              Socials
            </h4>
            <div className="flex flex-col gap-2">
              {["GitHub", "LinkedIn", "Twitter/X"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="font-body text-text-secondary hover:text-accent-primary link-underline transition-colors w-fit"
                  >
                    {social}
                  </a>
                )
              )}
            </div>
          </div>
          <div>
            <h4 className="font-mono text-xs text-text-tertiary tracking-[0.2em] uppercase mb-4">
              Availability
            </h4>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-body text-text-secondary">
                Available now
              </span>
            </div>
            <p className="font-body text-sm text-text-tertiary">
              Open to fulltime & freelance
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
