"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type NavItem = {
  label: string;
  href: string;
  id: string;
};

const navItems: NavItem[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navigation() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Add a small delay to ensure all DOM elements are fully mounted
    const timeoutId = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target.id) {
            setActive(visible.target.id);
          }
        },
        { 
          rootMargin: "-20% 0px -60% 0px",
          threshold: [0],
        },
      );

      const observedElements: Element[] = [];
      
      navItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          observer.observe(el);
          observedElements.push(el);
        }
      });

      return () => {
        observedElements.forEach((el) => observer.unobserve(el));
        observer.disconnect();
      };
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="sticky top-0 z-50 py-4"
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-[1100px] items-center justify-between px-5 sm:px-8 transition-all duration-700 ${
          scrolled
            ? "glass-strong rounded-2xl mx-5 sm:mx-8 px-6 py-3"
            : ""
        }`}
      >
        <a
          href="#top"
          className="focus-ring rounded-sm text-sm font-bold tracking-[0.06em] gradient-text"
        >
          Karthick B
        </a>
        <div className="hidden items-center gap-1 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-300 ${
                active === item.id
                  ? "text-[var(--accent)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {item.label}
              {active === item.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-0.5 left-3 right-3 h-[2px] rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--accent), var(--accent2))",
                  }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
