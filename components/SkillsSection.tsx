"use client";

import { motion, useReducedMotion } from "framer-motion";

type SkillGroup = {
  category: string;
  skills: string[];
};

const skillGroups: SkillGroup[] = [

  { category: "Backend", skills: ["Java","Spring Boot","Node.js", "Express js"] },
  { category: "Database", skills: ["MySQL", "MongoDB", "PostgreSQL"] },
  { category: "Cloud & DevOps", skills: ["Docker", "AWS"] },
    {
    category: "Frontend",
    skills: ["JavaScript","React", "HTML"],
  },
  {
    category: "Tools",
    skills: ["OpenAI APIs", "DBeaver", "Git", "Postman","Redis","Jira"],
  },
    {
    category: "Programming Languages",
    skills: ["Java", "Python", "C"],
  },
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="section-shell section-y relative">
      <div className="absolute right-0 top-0 w-72 h-72 rounded-full bg-[var(--accent2)] opacity-[0.025] blur-[100px] pointer-events-none" />

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <p className="eyebrow">Capabilities</p>
        <h2 className="mt-3 text-[32px] font-semibold tracking-tight gradient-text">
          Skills
        </h2>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.article
            key={group.category}
            initial={
              prefersReducedMotion
                ? {}
                : { opacity: 0, y: 25, scale: 0.95 }
            }
            whileInView={
              prefersReducedMotion ? {} : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.25, 0.4, 0.25, 1] as const,
            }}
            className="group glass rounded-2xl p-5 transition-all duration-500 hover:border-[rgba(198,134,66,0.2)] hover:shadow-glow"
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {group.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={
                    prefersReducedMotion ? {} : { opacity: 0, scale: 0.8 }
                  }
                  whileInView={
                    prefersReducedMotion ? {} : { opacity: 1, scale: 1 }
                  }
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.08 + si * 0.05,
                  }}
                  className="rounded-lg border border-[var(--line)] bg-[rgba(198,134,66,0.05)] px-3 py-1.5 text-sm text-[var(--ink)] transition-all duration-300 hover:border-[var(--accent)] hover:bg-[rgba(198,134,66,0.1)] hover:shadow-glow cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
