"use client";

import { Download, Link2, Mail } from "lucide-react";
import Link from "next/link";
import { MagneticLink } from "@/components/magnetic-link";
import { navItems, siteConfig } from "@/constants/site";
import { buttonClassName } from "@/components/ui/button";

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/55 backdrop-blur-2xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <Link href="#home" className="flex items-center gap-3 text-white">
          <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/10 font-semibold">
            AT
          </span>
          <span className="hidden text-sm font-semibold sm:block">{siteConfig.name}</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Open LinkedIn profile"
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/8 text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <Link2 size={17} />
          </Link>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email Abhinandan"
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/8 text-zinc-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <Mail size={17} />
          </a>
          <MagneticLink
            href={siteConfig.resume}
            target="_blank"
            rel="noopener noreferrer"
            download="Abhinandan-Tiwari-Resume.pdf"
            className={buttonClassName({
              variant: "secondary",
              className: "hidden min-h-10 px-4 py-2 sm:inline-flex",
            })}
          >
            <Download size={16} />
            Resume
          </MagneticLink>
        </div>
      </nav>
    </header>
  );
}
