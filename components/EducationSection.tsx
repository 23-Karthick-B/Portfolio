"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { GlowCard } from "@/components/GlowCard";

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="section-shell section-y relative">
      {/* Section glow */}
      <div className="absolute right-0 top-1/2 w-64 h-64 rounded-full bg-[var(--accent)] opacity-[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-[760px]">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">Education</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-tight gradient-text">
            My Education
          </h2>
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-base leading-[1.8] text-[var(--muted)] max-w-[600px]"
        >
        </motion.p>

        <div className="mt-8 grid gap-4">
          {/* College */}
          <GlowCard delay={0.25} className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap size={16} className="text-[var(--accent)]" />
              <p className="eyebrow">College</p>
            </div>

            <p className="text-base font-medium text-[var(--ink)]">
              Amrita Vishwa Vidyapeetham
            </p>

            <p className="mt-1 text-sm leading-[1.7] text-[var(--muted)]">
              B.Tech • Computer & Communication Engineering
            </p>

            <p className="text-sm text-[var(--muted)]">
              2023 – Present • GPA: 8.29 / 10
            </p>

            <div className="mt-3 flex items-center gap-2">
              <MapPin size={16} className="text-[var(--accent)]" />
              <span className="text-sm text-[var(--muted)]">
                Coimbatore, India
              </span>
            </div>
          </GlowCard>

          {/* Higher Secondary */}
          <GlowCard delay={0.35} className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap size={16} className="text-[var(--accent)]" />
              <p className="eyebrow">Higher Secondary</p>
            </div>

            <p className="text-base font-medium text-[var(--ink)]">
              DAV Senior Secondary School
            </p>

            <p className="mt-1 text-sm leading-[1.7] text-[var(--muted)]">
              Class XII
            </p>

            <p className="text-sm text-[var(--muted)]">
              2020 – 2022 • Grade: 77.8%
            </p>

            <div className="mt-3 flex items-center gap-2">
              <MapPin size={16} className="text-[var(--accent)]" />
              <span className="text-sm text-[var(--muted)]">
                Chennai, India
              </span>
            </div>
          </GlowCard>

          {/* School */}
          <GlowCard delay={0.45} className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap size={16} className="text-[var(--accent)]" />
              <p className="eyebrow">School</p>
            </div>

            <p className="text-base font-medium text-[var(--ink)]">
              DAV Higher Secondary School
            </p>

            <p className="mt-1 text-sm leading-[1.7] text-[var(--muted)]">
              Class X
            </p>

            <p className="text-sm text-[var(--muted)]">
              2008 – 2020 • Grade: 93.4%
            </p>

            <div className="mt-3 flex items-center gap-2">
              <MapPin size={16} className="text-[var(--accent)]" />
              <span className="text-sm text-[var(--muted)]">
                Chennai, India
              </span>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
