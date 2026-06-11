"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { GlassCard } from "@/components/ui/card";
import { architectureDiagrams } from "@/data/portfolio";

export function ArchitectureSection() {
  return (
    <MotionSection
      id="architecture"
      eyebrow="Architecture"
      title="Visual systems for scalable frontend delivery."
      description="Architecture diagrams that model how enterprise React applications stay modular, observable, and fast."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {architectureDiagrams.map((diagram) => {
          const Icon = diagram.icon;
          return (
            <motion.div key={diagram.title} variants={fadeUp}>
              <GlassCard className="h-full p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{diagram.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-300">{diagram.description}</p>
                  </div>
                  <div className="grid size-12 shrink-0 place-items-center rounded-lg border border-cyan-200/20 bg-cyan-300/10 text-cyan-100">
                    <Icon size={23} />
                  </div>
                </div>

                <div className="mt-6 rounded-lg border border-white/10 bg-black/25 p-4">
                  <div className="grid grid-cols-2 gap-3">
                    {diagram.nodes.map((node, index) => (
                      <div
                        key={node}
                        className={
                          index === 0
                            ? "col-span-2 rounded-lg border border-cyan-200/30 bg-cyan-300/10 p-3 text-center text-sm font-semibold text-cyan-50"
                            : "rounded-lg border border-white/10 bg-white/8 p-3 text-center text-sm text-zinc-200"
                        }
                      >
                        {node}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {diagram.flows.map((flow) => (
                      <span
                        key={flow}
                        className="rounded-full border border-emerald-200/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-100"
                      >
                        {flow}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </MotionSection>
  );
}
