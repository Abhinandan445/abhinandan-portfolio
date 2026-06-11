"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <MotionSection
      id="skills"
      eyebrow="Skills"
      title="A full-stack frontend toolkit for building durable product surfaces."
      description="Interactive skill cards grouped around the systems Abhinandan designs, ships, and improves."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <motion.div key={group.title} variants={fadeUp} whileHover={{ y: -6 }}>
              <GlassCard className="group h-full overflow-hidden p-5">
                <div className={`h-1.5 rounded-full bg-gradient-to-r ${group.accent}`} />
                <div className="mt-5 flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-lg border border-white/10 bg-white/10 text-cyan-100">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-sm text-zinc-200 transition group-hover:border-white/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </MotionSection>
  );
}
