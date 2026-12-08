"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useHomeMotion } from "@/components/motion";

/**
 * Shared section heading: small orange eyebrow label, bold title, optional description.
 * Wrap the highlighted words of `title` in <Highlight> for the brand gradient.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
  align?: "center" | "left";
  className?: string;
}) {
  const reference = useHomeMotion();
  return (
    <motion.div
      initial={reference ? { opacity: 0, y: 24, filter: "blur(10px)" } : { opacity: 0, y: 20 }}
      whileInView={reference ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={reference ? { duration: 0.8, ease: [0.22, 1, 0.36, 1] } : { duration: 0.5, ease: "easeOut" }}
      className={`max-w-3xl mb-14 ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] mb-4 ${
          dark ? "text-amber-300" : "text-[#FF6600]"
        }`}
      >
        <span className={`h-px w-6 ${dark ? "bg-amber-300/60" : "bg-[#FF6600]/50"}`} />
        {eyebrow}
      </span>
      <h2
        className={`text-3xl sm:text-4xl md:text-[2.75rem] font-black tracking-tight leading-[1.15] ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base sm:text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-[#008080] via-teal-600 to-[#FF6600] bg-clip-text text-transparent">
      {children}
    </span>
  );
}
