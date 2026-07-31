"use client";

import { ExternalLink, Github } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectVisual } from "@/components/ProjectVisual";
import { GlowCard } from "@/components/GlowCard";

type Project = {
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Distributed Code Execution Platform",
    description:
      "Built a distributed online code execution platform using Java and Spring Boot, enabling users to submit and execute code remotely inside isolated Docker containers for secure and independent execution. Implemented an asynchronous job processing and scheduling architecture with multi-worker execution, enabling parallel task handling, execution queue management, and improved scalability for real-time processing.",
    stack: ["Java", "Spring Boot", "Docker", "MySQL", "Redis"],
    github:
      "https://github.com/23-Karthick-B/Distributed-Code-Execution-Platform",
  },
  {
    title: "AI Cooking Assistant",
    description:
      "Designed and developed a Spring Boot backend with RESTful APIs for ingredient-based dish recommendation.Architected a scalable backend using layered architecture and designed logic to optimize AI generated cooking results.Integrated the OpenAI API with structured prompt templates and response validation to generate accurate, context aware recipes based on available ingredients and user preferences.",
    stack: ["Java", "Spring Boot", "OpenAI"],
    github: "https://github.com/23-Karthick-B/AICookingAssistant",
    demo: "https://ai-cooking-assistant-ashy.vercel.app/",
  },
    {
    title: "Employee Management System",
    description:
      "Built a full stack Employee Management System with Spring Boot and MySQL, featuring secure REST APIs, role-based authentication and authorization, and dedicated Admin and Employee workflows. Implemented CRUD operations, profile management, and an interactive frontend for seamless user experience.",
    stack: [
      "Java",
      "Spring Boot",
      "MySQL",
      "JavaScript",
    ],
    github: "https://github.com/23-Karthick-B/Employee-Management-System",
  },
  {
    title: "End to End E Commerce Backend",
    description:
      "Developed a RESTful e-commerce backend using Spring Boot with DTO based layered architecture and Spring Data JPA. Containerized services with Docker Compose and deployed the application on AWS EC2 for scalable cloud hosting.",
    stack: ["Java", "Spring Boot", "MySQL", "Docker", "AWS"],
    github: "https://github.com/23-Karthick-B/Ecommerce-Backend",
  },

];

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="section-shell section-y relative">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[var(--accent3)] opacity-[0.025] blur-[120px] pointer-events-none" />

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
            <div className="aspect-video overflow-hidden border-b border-[var(--line)]">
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
                    className="rounded-lg border border-[var(--line)] bg-[rgba(198,134,66,0.05)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[rgba(198,134,66,0.1)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-5 text-sm font-medium text-[var(--accent)]">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-[var(--accent2)]"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                  <ExternalLink size={12} aria-hidden="true" />
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-[var(--accent2)]"
                  >
                    Live Demo
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}