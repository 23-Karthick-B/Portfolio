"use client";

import { ExternalLink, Github, Linkedin, Mail, Send } from "lucide-react";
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
    href: "mailto:alexcarter@example.com",
    display: "alexcarter@example.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/alexcarter",
    display: "linkedin.com/in/alexcarter",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/alexcarter",
    display: "github.com/alexcarter",
    icon: Github,
  },
];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="section-shell section-y relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full bg-[var(--accent)] opacity-[0.03] blur-[150px]" />
      </div>

      <div className="relative grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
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
          </motion.div>

          <motion.address
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 space-y-5 not-italic"
          >
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="focus-ring group flex items-start gap-3 rounded-lg text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                >
                  <Icon
                    size={18}
                    className="mt-0.5 text-[var(--accent)]"
                    aria-hidden
                  />
                  <span>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                      {link.label}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[var(--accent)]">
                      {link.display}
                      <ExternalLink size={13} aria-hidden="true" />
                    </span>
                  </span>
                </a>
              );
            })}
          </motion.address>
        </div>

        <GlowCard delay={0.2} className="p-5 sm:p-6">
          <form>
            <div className="grid gap-5">
              <label className="grid gap-2">
                <span className="eyebrow">Name</span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="focus-ring rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 text-base text-[var(--ink)] transition-all placeholder:text-[var(--muted)] hover:border-[rgba(193,120,57,0.3)] focus:border-[var(--accent)] focus:shadow-glow"
                  placeholder="Alex Carter"
                />
              </label>
              <label className="grid gap-2">
                <span className="eyebrow">Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="focus-ring rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 text-base text-[var(--ink)] transition-all placeholder:text-[var(--muted)] hover:border-[rgba(193,120,57,0.3)] focus:border-[var(--accent)] focus:shadow-glow"
                  placeholder="you@example.com"
                />
              </label>
              <label className="grid gap-2">
                <span className="eyebrow">Message</span>
                <textarea
                  name="message"
                  rows={5}
                  className="focus-ring resize-y rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 text-base text-[var(--ink)] transition-all placeholder:text-[var(--muted)] hover:border-[rgba(193,120,57,0.3)] focus:border-[var(--accent)] focus:shadow-glow"
                  placeholder="Tell me about the product, team, or problem."
                />
              </label>
              <button
                type="submit"
                className="group focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--bg)] transition-all duration-300 hover:shadow-glow-strong hover:scale-[1.02]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent), var(--accent2))",
                }}
              >
                Send Message
                <Send
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </form>
        </GlowCard>
      </div>
    </section>
  );
}
