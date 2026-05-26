"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
};

export function Section({ id, title, children, className = "", wide }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative border-t border-white/[0.08] bg-[#0B0B0B]/90 px-6 py-24 backdrop-blur-sm md:px-12 md:py-28 ${className}`}
    >
      <div className={`relative z-10 mx-auto ${wide ? "max-w-4xl" : "max-w-2xl"}`}>
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 md:mb-16"
        >
          <h2 className="text-3xl font-light tracking-tight text-white md:text-4xl">
            {title}
          </h2>
        </motion.header>
        {children}
      </div>
    </section>
  );
}

const fadeInProps = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      {...fadeInProps}
      transition={{ ...fadeInProps.transition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInItem({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.li
      {...fadeInProps}
      transition={{ ...fadeInProps.transition, delay }}
      className={className}
    >
      {children}
    </motion.li>
  );
}
