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
          Hi, I'm Karthick — a backend developer specializing in Java and Node.js,
          with a strong focus on building scalable, reliable, and high performance
          applications. I enjoy solving complex problems and turning ideas into
          efficient, maintainable systems.
        </p>

        <p>
          Alongside backend development, I have experience with DevOps practices and
          cloud infrastructure, and I'm comfortable working across the stack when
          needed. I believe in writing clean code, designing robust architectures, and
          building products that deliver real value.
        </p>
        </motion.div>
      </div>
    </section>
  );
}
