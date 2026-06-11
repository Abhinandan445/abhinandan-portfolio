import * as React from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass-card rounded-lg border border-white/10 bg-white/[0.075] shadow-[0_24px_90px_rgba(0,0,0,0.34)] backdrop-blur-2xl",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
        className,
      )}
      {...props}
    />
  );
}
