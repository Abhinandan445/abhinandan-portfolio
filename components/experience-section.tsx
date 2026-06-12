"use client";

import { BriefcaseBusiness, CalendarDays, Sparkles } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { experiences, type Experience } from "@/data/portfolio";

type TimelineItemProps = {
  item: Experience;
  index: number;
};

function TimelineItem({ item, index }: TimelineItemProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.36 }}
      className="relative grid gap-5 pl-12 md:grid-cols-[1fr_88px_1fr] md:gap-0 md:pl-0"
    >
      <div className={isEven ? "md:col-start-1 md:pr-8" : "md:col-start-3 md:pl-8"}>
        <GlassCard className="group p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-4 flex size-11 items-center justify-center rounded-lg border border-cyan-200/20 bg-cyan-200/10 text-cyan-100 shadow-[0_0_34px_rgba(34,211,238,0.12)]">
                <BriefcaseBusiness size={19} />
              </div>
              <h3 className="text-2xl font-semibold text-white">{item.company}</h3>
              <p className="mt-1 text-sm font-medium text-cyan-100 sm:text-base">{item.role}</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs text-zinc-300">
              <CalendarDays size={14} />
              {item.period}
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-zinc-300">{item.summary}</p>

          <ul className="mt-5 space-y-3">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-6 text-zinc-300">
                <span className="mt-1.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-emerald-200/15 bg-emerald-200/10 text-emerald-100">
                  <Sparkles size={11} />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <div className="absolute left-0 top-6 md:static md:col-start-2 md:flex md:justify-center">
        <motion.span
          initial={{ scale: 0.74, opacity: 0.6 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid size-8 place-items-center rounded-full border border-cyan-200/30 bg-zinc-950 shadow-[0_0_34px_rgba(34,211,238,0.34)]"
        >
          <span className="size-2.5 rounded-full bg-cyan-200" />
        </motion.span>
      </div>

      <div
        aria-hidden="true"
        className={isEven ? "hidden md:col-start-3 md:block" : "hidden md:col-start-1 md:block"}
      >
        <div className="h-full rounded-lg border border-white/5 bg-white/[0.025]" />
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 42%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 28,
    mass: 0.35,
  });

  return (
    <MotionSection
      id="experience"
      eyebrow="Experience"
      title="A progression through product engineering, backend depth, and senior frontend architecture."
      description="Each role added a layer: enterprise discipline, service thinking, React scale, and now frontend systems leadership."
    >
      <div ref={timelineRef} className="relative">
        <div className="absolute left-4 top-0 h-full w-px overflow-hidden rounded-full bg-white/10 md:left-1/2 md:-translate-x-1/2">
          <motion.div
            style={{ scaleY }}
            className="h-full origin-top rounded-full bg-gradient-to-b from-cyan-200 via-emerald-200 to-fuchsia-200 shadow-[0_0_28px_rgba(34,211,238,0.42)]"
          />
        </div>

        <div className="absolute left-4 top-0 hidden h-24 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/60 to-transparent blur-sm md:left-1/2 md:block" />

        <div className="space-y-8 md:space-y-10">
          {experiences.map((item, index) => (
            <TimelineItem
              key={`${item.company}-${item.period}`}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
