"use client";

import { ExternalLink, Github } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GlowCard } from "@/components/GlowCard";

type Project = {
  title: string;
  description: string;
  stack: string[];
};

const projects: Project[] = [
  {
    title: "AI Resume Analyzer",
    description: "Analyzes resumes and suggests improvements using AI.",
    stack: ["Next.js", "Python", "OpenAI"],
  },
  {
    title: "DevOps Monitoring Dashboard",
    description: "Infrastructure and deployment metrics at a glance.",
    stack: ["React", "Node.js", "Docker"],
  },
  {
    title: "Personal Finance Tracker",
    description: "Track expenses and manage budgets with clarity.",
    stack: ["TypeScript", "PostgreSQL", "Tailwind CSS"],
  },
];

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="section-shell section-y relative">
      <div className="absolute left-1/2 top-0 w-96 h-96 -translate-x-1/2 rounded-full bg-[var(--accent3)] opacity-[0.025] blur-[120px] pointer-events-none" />

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 max-w-[760px]"
      >
        <p className="eyebrow">Selected Work</p>
        <h2 className="mt-3 text-[32px] font-semibold tracking-tight gradient-text">
          Projects
        </h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <GlowCard key={project.title} delay={index * 0.12}>
            <div className="aspect-video border-b border-[var(--line)] overflow-hidden">
              <ProjectVisual title={project.title} />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[var(--muted)]">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--line)] bg-[rgba(193,120,57,0.05)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[rgba(193,120,57,0.1)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-5 text-sm font-medium text-[var(--accent)]">
                <a
                  href="https://github.com/alexcarter"
                  aria-label={`${project.title} GitHub repository`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-[var(--accent2)]"
                >
                  <Github size={15} aria-hidden="true" /> GitHub
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  aria-label={`${project.title} live demo`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-[var(--accent2)]"
                >
                  Live Demo <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
