"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { MouseEvent, MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticLinkProps = Omit<HTMLMotionProps<"a">, "children" | "onMouseLeave" | "onMouseMove"> & {
  children: ReactNode;
  onMouseLeave?: MouseEventHandler<HTMLAnchorElement>;
  onMouseMove?: MouseEventHandler<HTMLAnchorElement>;
  strength?: number;
};

export function MagneticLink({
  children,
  className,
  onMouseLeave,
  onMouseMove,
  strength = 0.28,
  ...props
}: MagneticLinkProps) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.35 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.35 });

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * strength);
    y.set((event.clientY - rect.top - rect.height / 2) * strength);
    onMouseMove?.(event);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    x.set(0);
    y.set(0);
    onMouseLeave?.(event);
  };

  return (
    <motion.a
      className={cn("magnetic-surface", className)}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </motion.a>
  );
}
