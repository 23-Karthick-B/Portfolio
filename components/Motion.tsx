"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type MotionBlockProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  as?: "div" | "section" | "article";
};

const ease = [0.25, 0.1, 0.25, 1] as const;

export function MotionBlock({
  children,
  className,
  delay = 0,
  id,
  as = "div",
}: MotionBlockProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as];

  if (prefersReducedMotion) {
    const StaticComponent = as;
    return (
      <StaticComponent id={id} className={className}>
        {children}
      </StaticComponent>
    );
  }

  return (
    <Component
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease, delay }}
    >
      {children}
    </Component>
  );
}

export function HeroMotion({
  children,
  delay = 0,
  className,
}: Omit<MotionBlockProps, "as" | "id">) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export const cardHover = {
  y: -2,
  boxShadow: "0 8px 18px rgba(26, 26, 26, 0.08)",
};
