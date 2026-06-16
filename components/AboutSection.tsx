"use client";

import { MapPin, GraduationCap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { GlowCard } from "@/components/GlowCard";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="section-shell section-y relative">
      {/* Section glow */}
      <div className="absolute -left-20 top-1/2 w-64 h-64 rounded-full bg-[var(--accent)] opacity-[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-[760px]">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">About</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-tight gradient-text">
            About Me
          </h2>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 space-y-5 text-base leading-[1.8] text-[var(--muted)]"
        >
          <p>
            Hello, I&apos;m Alex Carter &mdash; a software engineer who enjoys
            turning complex problems into simple, elegant products. I care
            deeply about code quality, design consistency, and building things
            that actually work.
          </p>
          <p>
            I&apos;ve worked across frontend systems, backend APIs, cloud
            infrastructure, and AI integrations. I&apos;m always looking for
            ways to make things faster, cleaner, and more maintainable.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          <GlowCard delay={0.25} className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap
                size={16}
                className="text-[var(--accent)]"
              />
              <p className="eyebrow">Education</p>
            </div>
            <p className="text-base font-medium text-[var(--ink)]">
              University of California
            </p>
            <p className="mt-1 text-sm leading-[1.7] text-[var(--muted)]">
              B.S. Computer Science · 2020&ndash;2024
            </p>
          </GlowCard>

          <GlowCard delay={0.35} className="p-5 flex items-center">
            <div className="flex items-center gap-3">
              <MapPin
                size={18}
                className="text-[var(--accent)]"
                aria-hidden="true"
              />
              <span className="text-sm leading-[1.7] text-[var(--muted)]">
                San Francisco, USA
              </span>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
