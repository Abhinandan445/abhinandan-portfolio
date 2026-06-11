"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { testimonials } from "@/data/portfolio";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];
  const position = useMemo(() => `${index + 1} / ${testimonials.length}`, [index]);

  const goTo = (direction: number) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <MotionSection
      id="testimonials"
      eyebrow="Testimonials"
      title="Reusable social proof carousel for a polished portfolio experience."
      description="Concise testimonials that communicate engineering trust, collaboration, and product quality."
    >
      <GlassCard className="mx-auto max-w-4xl p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="grid size-12 place-items-center rounded-lg border border-white/10 bg-white/10 text-cyan-100">
            <Quote size={23} />
          </div>
          <p className="text-sm text-zinc-400">{position}</p>
        </div>
        <div className="relative mt-8 min-h-56 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-2xl font-medium leading-10 text-white">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-8">
                <p className="font-semibold text-cyan-100">{testimonial.name}</p>
                <p className="text-sm text-zinc-400">{testimonial.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Previous testimonial"
            className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/8 text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Next testimonial"
            className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/8 text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </GlassCard>
    </MotionSection>
  );
}
