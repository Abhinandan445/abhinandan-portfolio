"use client";

import { Layers, MoveUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { projects } from "@/data/portfolio";

const fields = ["challenge", "solution", "architecture", "impact"] as const;

export function ProjectsSection() {
  return (
    <MotionSection
      id="projects"
      eyebrow="Projects"
      title="Premium case studies built around challenge, architecture, and measurable product impact."
      description="Representative work shaped for enterprise frontend needs: modularity, speed, clarity, and dependable delivery."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <motion.article key={project.title} variants={fadeUp} whileHover={{ y: -6 }}>
            <GlassCard className="h-full overflow-hidden">
              <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(103,232,249,0.18),transparent_38%),rgba(255,255,255,0.04)] p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-cyan-100">
                    {project.category}
                  </span>
                  <MoveUpRight className="text-zinc-400" size={18} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">{project.title}</h3>
              </div>
              <div className="space-y-4 p-5">
                {fields.map((field) => (
                  <div key={field}>
                    <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                      <Layers size={13} />
                      {field}
                    </p>
                    <p className="text-sm leading-7 text-zinc-300">{project[field]}</p>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.article>
        ))}
      </div>
    </MotionSection>
  );
}
