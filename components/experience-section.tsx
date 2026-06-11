"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { experiences } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <MotionSection
      id="experience"
      eyebrow="Experience"
      title="A progression through product engineering, backend depth, and senior frontend architecture."
      description="Each role added a layer: enterprise discipline, service thinking, React scale, and now frontend systems leadership."
    >
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-300 via-white/20 to-transparent md:left-1/2" />
        <div className="space-y-6">
          {experiences.map((item, index) => (
            <motion.div
              key={`${item.company}-${item.period}`}
              variants={fadeUp}
              className="relative grid gap-5 pl-12 md:grid-cols-2 md:pl-0"
            >
              <div className={index % 2 === 0 ? "md:pr-12" : "md:col-start-2 md:pl-12"}>
                <GlassCard className="p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{item.company}</h3>
                      <p className="text-cyan-100">{item.role}</p>
                    </div>
                    <p className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs text-zinc-300">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-zinc-300">{item.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-6 text-zinc-300">
                        <span className="mt-2 size-1.5 rounded-full bg-cyan-300" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
              <span className="absolute left-2.5 top-6 size-3 rounded-full bg-cyan-200 shadow-[0_0_28px_rgba(103,232,249,0.9)] md:left-[calc(50%-6px)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
