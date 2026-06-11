import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "magnetic-surface inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-zinc-950 shadow-[0_0_40px_rgba(103,232,249,0.22)] hover:bg-cyan-100",
        secondary:
          "border border-white/15 bg-white/8 text-white backdrop-blur-xl hover:border-cyan-200/45 hover:bg-white/14",
        ghost: "text-zinc-300 hover:bg-white/10 hover:text-white",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function buttonClassName({
  className,
  variant,
}: VariantProps<typeof buttonVariants> & { className?: string }) {
  return cn(buttonVariants({ variant }), className);
}
