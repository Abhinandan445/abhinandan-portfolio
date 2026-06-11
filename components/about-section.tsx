"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { journey } from "@/data/portfolio";

export function AboutSection() {
  return (
    <MotionSection
      id="about"
      eyebrow="About"
      title="A frontend engineer shaped by enterprise delivery, platform thinking, and product craft."
      description="Abhinandan's journey spans internal tools, Node.js services, complex React applications, and senior-level architecture for modern frontend systems."
    >
      <div className="grid gap-4 md:grid-cols-4">
        {journey.map((item) => (
          <motion.div key={item.year} variants={fadeUp}>
            <GlassCard className="h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30">
              <p className="text-sm font-semibold text-cyan-200">{item.year}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-300">{item.body}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </MotionSection>
  );
}
