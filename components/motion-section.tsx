"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { cn } from "@/lib/utils";

type MotionSectionProps = HTMLMotionProps<"section"> & {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
};

export function MotionSection({
  eyebrow,
  title,
  description,
  children,
  className,
  ...props
}: MotionSectionProps) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={staggerContainer}
      className={cn("relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10", className)}
      {...props}
    >
      {(eyebrow || title || description) && (
        <motion.div variants={fadeUp} className="mb-10 max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className="text-3xl font-semibold leading-[1.08] text-white sm:text-5xl">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-5 text-base leading-8 text-zinc-300 sm:text-lg">{description}</p>
          ) : null}
        </motion.div>
      )}
      {children}
    </motion.section>
  );
}

export { motion };
