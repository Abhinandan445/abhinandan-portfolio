"use client";

import { ArrowDown, Download, Link2, Mail, MoveRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { InteractiveOrb } from "@/components/interactive-orb";
import { MagneticLink } from "@/components/magnetic-link";
import { Badge, GlassCard } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";
import { siteConfig } from "@/constants/site";
import { metrics } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 sm:px-8 lg:px-10"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_25%,rgba(34,211,238,0.20),transparent_30%),radial-gradient(circle_at_82%_12%,rgba(217,70,239,0.20),transparent_28%),radial-gradient(circle_at_50%_80%,rgba(16,185,129,0.14),transparent_30%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]"
      >
        <div>
          <motion.div variants={fadeUp}>
            <Badge>Available for high-impact frontend systems</Badge>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="mt-7 max-w-4xl text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl"
          >
            {siteConfig.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticLink href="#projects" className={buttonClassName({ variant: "primary" })}>
              View Case Studies
              <MoveRight size={18} />
            </MagneticLink>
            <MagneticLink href="#contact" className={buttonClassName({ variant: "secondary" })}>
              Start a Conversation
              <Mail size={18} />
            </MagneticLink>
            <MagneticLink
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              download="Abhinandan-Tiwari-Resume.pdf"
              className={buttonClassName({ variant: "secondary" })}
            >
              Download Resume
              <Download size={18} />
            </MagneticLink>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticLink
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
            >
              <Link2 size={16} />
              LinkedIn
            </MagneticLink>
            <MagneticLink
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
            >
              <Mail size={16} />
              {siteConfig.email}
            </MagneticLink>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {metrics.map((metric) => (
              <motion.div key={metric} variants={fadeUp}>
                <GlassCard className="min-h-24 p-4">
                  <p className="text-sm font-semibold text-white">{metric}</p>
                  <div className="mt-4 h-1.5 rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-fuchsia-300" />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="relative">
          <InteractiveOrb />
          <GlassCard className="absolute -left-3 top-10 hidden w-44 p-4 md:block">
            <p className="text-xs uppercase tracking-[0.16em] text-zinc-400">Current</p>
            <p className="mt-1 text-lg font-semibold text-white">HARMAN</p>
            <p className="text-sm text-cyan-100">Senior Software Engineer</p>
          </GlassCard>
          <GlassCard className="absolute -right-3 bottom-12 hidden w-48 p-4 md:block">
            <p className="text-xs uppercase tracking-[0.16em] text-zinc-400">Focus</p>
            <p className="mt-1 text-lg font-semibold text-white">Micro Frontends</p>
            <p className="text-sm text-emerald-100">Scalable UI architecture</p>
          </GlassCard>
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 bg-white/8 p-3 text-zinc-300 backdrop-blur-xl transition hover:text-white md:block"
      >
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
