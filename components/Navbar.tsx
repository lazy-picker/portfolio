"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { label: "Works", href: "#work" },
  { label: "Workshop", href: "#about" },
  { label: "Instruments", href: "#stack" },
  { label: "Correspond", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-[3px] px-3 py-2.5 transition-all duration-500 sm:px-4 ${
          scrolled || open
            ? "paper-panel-flat shadow-[0_18px_40px_-30px_rgba(53,39,24,0.65)] backdrop-blur-[2px]"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/45 font-display text-[14px] font-semibold text-ink shadow-[inset_0_0_0_2px_#f0e4ca,inset_0_0_0_3px_rgba(53,39,24,0.22)] transition-colors group-hover:border-oxide group-hover:text-oxide">
            AP
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-[14px] font-semibold tracking-[0.02em] text-ink">
              {profile.name}
            </span>
            <span className="font-label text-[10px] tracking-[0.24em] text-muted uppercase">
              confidential portfolio dossier
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-label text-[13px] tracking-[0.18em] text-muted uppercase transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-oxide transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-ink/25 text-ink-soft transition-all hover:-translate-y-0.5 hover:border-oxide hover:text-oxide"
          >
            <Github size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-ink/25 text-ink-soft transition-all hover:-translate-y-0.5 hover:border-oxide hover:text-oxide"
          >
            <Linkedin size={15} />
          </a>
          <a
            href="#contact"
            className="ml-1 hidden items-center gap-1.5 rounded-[2px] bg-ink px-3.5 py-2 font-label text-[13px] tracking-[0.15em] text-paper-light uppercase transition-all hover:-translate-y-0.5 hover:bg-oxide sm:flex"
          >
            Correspond
            <ArrowUpRight size={12} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-ink/30 text-ink transition-colors hover:border-oxide hover:text-oxide md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl md:hidden"
          >
            <div className="paper-panel rounded-[3px] p-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-[2px] px-4 py-3 font-label text-[10.5px] tracking-[0.2em] text-ink-soft uppercase transition-colors hover:bg-ink/[0.05] hover:text-oxide"
                >
                  {link.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex items-center justify-between rounded-[2px] border-t border-ink/15 px-4 py-3 font-label text-[10.5px] tracking-[0.2em] text-ink-soft uppercase transition-colors hover:bg-ink/[0.05] hover:text-oxide"
              >
                GitHub · {profile.githubHandle}
                <Github size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
