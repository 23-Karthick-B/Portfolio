"use client";

import { motion, useReducedMotion } from "framer-motion";

type Experience = {
  role: string;
  company?: string;
  duration: string;
  dateTime: string;
  details: string[];
};

const experiences: Experience[] = [
  
  {
    role: "Frontend Developer Intern",
    company: "Edunet Foundations",
    duration: "August 2025 - September 2025",
    dateTime: "2023",
    details: [
      "Built a responsive e commerce platform for browsing and purchasing tech products.",
      "Implemented dynamic filtering and interactive UI using React and JavaScript.",
      "Designed a clean user experience with Tailwind CSS and modern frontend practices.",
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "Saksoft Limited",
    duration: "April 2026 - June 2026",
    dateTime: "2024-05/2024-08",
    details: [
      "Developed an Employee Management System using Spring Boot, REST APIs, and MySQL.",
      "Implemented role based authentication supporting Admin and Employee access.",
      "Built profile management, leave application feature and payslip download features with complete CRUD operations.",
    ],
  }
];

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="section-shell section-y relative">
      <div className="absolute right-0 bottom-0 w-64 h-64 rounded-full bg-[var(--accent)] opacity-[0.025] blur-[100px] pointer-events-none" />

      <div className="max-w-[760px]">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">Work History</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-tight gradient-text">
            Experience
          </h2>
        </motion.div>

        <div className="mt-12 relative">
          {/* Animated glowing timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? {} : { height: "0%" }}
              whileInView={prefersReducedMotion ? {} : { height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              className="w-full"
              style={{
                background:
                  "linear-gradient(180deg, var(--accent), var(--accent2), transparent)",
              }}
            />
          </div>

          <div className="space-y-12 pl-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.role}
                initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: [0.25, 0.4, 0.25, 1] as const,
                }}
                className="relative"
              >
                {/* Glowing dot */}
                <span className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-4 w-4 rounded-full bg-[var(--accent)] opacity-20 animate-glow-pulse" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-glow" />
                </span>

                <div className="glass rounded-2xl p-5 transition-all duration-500 hover:border-[rgba(198,134,66,0.2)] hover:shadow-glow">
                  <time className="eyebrow" dateTime={exp.dateTime}>
                    {exp.duration}
                  </time>
                  <h3 className="mt-2 text-sm font-semibold text-[var(--accent)]">
                    {exp.role}
                  </h3>
                  {exp.company ? (
                    <p className="mt-1 text-base font-medium text-[var(--ink)]">
                      {exp.company}
                    </p>
                  ) : null}
                  <ul className="mt-3 space-y-1.5 text-sm leading-[1.7] text-[var(--muted)]">
                    {exp.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
