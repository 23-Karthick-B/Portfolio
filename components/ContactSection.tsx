"use client";

import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Code2,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ComponentType } from "react";
import { GlowCard } from "@/components/GlowCard";

type ContactLink = {
  label: string;
  href: string;
  display: string;
  icon: ComponentType<{
    size?: number;
    className?: string;
    "aria-hidden"?: boolean;
  }>;
};

const links: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:karthickbalaji23@gmail.com",
    display: "karthickbalaji23@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/karthick-b-24357a284/",
    display: "linkedin.com/in/karthick-b",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/23-Karthick-B",
    display: "github.com/23-Karthick-B",
    icon: Github,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Karthick-B/",
    display: "leetcode.com/u/Karthick-B",
    icon: Code2,
  },
];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="section-shell section-y relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-[500px] w-[500px] rounded-full bg-[var(--accent)] opacity-[0.03] blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <GlowCard delay={0.2} className="p-8 md:p-10">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">Contact</p>

            <h2 className="mt-3 text-[32px] font-semibold tracking-tight gradient-text">
              Let&apos;s build something together.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              I'm always interested in backend engineering, distributed systems,
              and exciting opportunities. Feel free to reach out.
            </p>
          </motion.div>

          <motion.address
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 grid gap-6 md:grid-cols-2 not-italic"
          >
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      size={18}
                      className="mt-0.5 text-[var(--accent)]"
                      aria-hidden
                    />

                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                        {link.label}
                      </span>

                      <span className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--ink)]">
                        {link.display}
                        <ExternalLink size={13} />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </motion.address>
        </GlowCard>
      </div>
    </section>
  );
}