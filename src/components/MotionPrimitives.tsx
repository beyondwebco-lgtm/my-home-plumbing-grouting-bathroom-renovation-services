"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
}

export function Reveal({
  children,
  delay = 0,
  yOffset = 20,
  className = "",
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <Reveal
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"} ${className}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${
          isDark ? "text-aqua" : "text-blue"
        } ${isCenter ? "justify-center" : ""}`}
      >
        <span
          className={`h-px w-6 ${isDark ? "bg-aqua/70" : "bg-blue/60"}`}
          aria-hidden="true"
        />
        {eyebrow}
      </div>
      <h2
        className={`font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isDark ? "text-slate-300" : "text-slate-muted"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
