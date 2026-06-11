"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { achievements } from "@/data/portfolio";

export function AchievementsSection() {
  return (
    <MotionSection
      id="achievements"
      eyebrow="Achievements"
      title="Signals of senior engineering impact."
      description="A compact snapshot of the capabilities Abhinandan brings into enterprise product teams."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <motion.div key={achievement.title} variants={fadeUp}>
              <GlassCard className="flex h-full min-h-36 flex-col items-start justify-between p-5">
                <Icon className="text-cyan-100" size={25} />
                <h3 className="mt-8 text-lg font-semibold leading-6 text-white">
                  {achievement.title}
                </h3>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </MotionSection>
  );
}
