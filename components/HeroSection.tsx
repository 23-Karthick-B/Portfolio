"use client";

import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/AnimatedText";

export function HeroSection() {
  return (
    <section
      id="top"
      className="section-shell min-h-screen flex items-center justify-center relative"
    >
      {/* Decorative glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--accent)] opacity-[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[var(--accent2)] opacity-[0.04] blur-[100px] pointer-events-none" />

      <div className="text-center max-w-[800px] mx-auto py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-6 tracking-[0.3em]">Full Stack Developer</p>
        </motion.div>

        <AnimatedText
          text="Alex Carter"
          as="h1"
          delay={0.2}
          className="text-[clamp(48px,8vw,96px)] font-bold leading-[1.05] tracking-tight gradient-text-shimmer"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-xl leading-relaxed text-[var(--muted)] max-w-[600px] mx-auto"
        >
          Building thoughtful digital experiences with modern technologies.
          Crafting code that feels like art.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row justify-center"
        >
          <a
            href="#projects"
            className="group focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-[var(--bg)] transition-all duration-300 hover:shadow-glow-strong hover:scale-[1.02]"
            style={{
              background:
                "linear-gradient(135deg, var(--accent), var(--accent2))",
            }}
          >
            View Projects
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <a
            href="#contact"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-all duration-300 hover:border-[var(--accent)] hover:shadow-glow glass"
          >
            Contact Me <Mail size={16} aria-hidden="true" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-[var(--line)] flex items-start justify-center p-1.5"
          >
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3], y: [0, 8, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1 h-1.5 rounded-full bg-[var(--accent)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
