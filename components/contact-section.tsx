"use client";

import { Link2, Mail, Send } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { MotionSection } from "@/components/motion-section";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { siteConfig } from "@/constants/site";

export function ContactSection() {
  return (
    <MotionSection
      id="contact"
      eyebrow="Contact"
      title="Let us build the next serious frontend system."
      description="Use the form or reach Abhinandan directly through email and LinkedIn."
      className="pb-28"
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={fadeUp}>
          <GlassCard className="h-full p-6">
            <h3 className="text-2xl font-semibold text-white">Direct channels</h3>
            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/8 p-4 text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
              >
                <Mail size={19} />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/8 p-4 text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
              >
                <Link2 size={19} />
                linkedin.com/in/abhinandan-tiwari
              </a>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={fadeUp}>
          <GlassCard className="p-6">
            <form action={`mailto:${siteConfig.email}`} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-zinc-200">
                  Name
                  <input
                    name="name"
                    required
                    className="min-h-12 rounded-lg border border-white/10 bg-black/25 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-200/50"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-zinc-200">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    className="min-h-12 rounded-lg border border-white/10 bg-black/25 px-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-200/50"
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium text-zinc-200">
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-200/50"
                  placeholder="Tell me about the product, platform, or frontend challenge."
                />
              </label>
              <Button type="submit" className="w-full sm:w-fit">
                Send Message
                <Send size={17} />
              </Button>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </MotionSection>
  );
}
