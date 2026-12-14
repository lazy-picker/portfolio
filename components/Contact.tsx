"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import CornerMarks from "@/components/CornerMarks";
import Gear from "@/components/Gear";
import Ornament from "@/components/Ornament";
import Reveal from "@/components/Reveal";
import Seal from "@/components/Seal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/lib/data";

const channels = [
  {
    icon: Github,
    label: "GitHub",
    handle: profile.githubHandle,
    href: profile.github,
    note: "source, experiments & the archive",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: profile.linkedinHandle,
    href: profile.linkedin,
    note: "the professional ledger",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Clipboard access is best-effort; the mailto link below still works.
    }
    setCopied(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-ink/15 px-6 pt-24 pb-10 sm:pt-28"
    >
      <Gear
        size={560}
        teeth={20}
        className="spin-slow pointer-events-none absolute -right-60 -bottom-72 text-ink opacity-[0.06]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-24 right-[6%] hidden -scale-x-100 font-hand text-[7rem] leading-none text-ink/[0.04] select-none lg:block"
      >
        vale
      </span>

      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            index="IV"
            title="Let's build something worth keeping."
            description="Have a project, a role, or an interesting problem? The workshop is open — send word and I'll answer."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <Reveal className="space-y-5">
            <button
              type="button"
              onClick={copyEmail}
              className="paper-panel group relative flex w-full max-w-lg items-center gap-4 p-4 pr-5 text-left transition-all hover:-translate-y-0.5 hover:border-ink/55"
            >
              <CornerMarks />
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-ink/30 bg-ink/[0.03] text-ink">
                <Mail size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-label text-[12px] tracking-[0.24em] text-muted uppercase">
                  Correspondence
                </span>
                <span className="mt-0.5 block truncate font-display text-[18px] text-ink">
                  {profile.email}
                </span>
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/25 text-ink-soft transition-colors group-hover:border-oxide group-hover:text-oxide">
                {copied ? <Check size={13} /> : <Copy size={12} />}
              </span>
              <Seal
                size={46}
                rotate={-8}
                className="absolute -top-3 -right-3 hidden sm:flex"
              />
            </button>

            <div className="min-h-5" aria-live="polite">
              {copied && (
                <span className="font-hand text-[17px] text-oxide">
                  noted — address copied to the ledger
                </span>
              )}
            </div>

            <p className="max-w-lg text-[15.5px] leading-[1.8] text-ink-soft">
              Prefer the post? Write to the address above, or find me on{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-oxide underline decoration-oxide/30 underline-offset-4 transition-colors hover:decoration-oxide"
              >
                GitHub
              </a>{" "}
              and{" "}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-oxide underline decoration-oxide/30 underline-offset-4 transition-colors hover:decoration-oxide"
              >
                LinkedIn
              </a>
              . I answer every genuine enquiry.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-3 font-label text-[13px] tracking-[0.18em] text-paper-light uppercase shadow-[0_10px_24px_-16px_rgba(53,39,24,0.9)] transition-all hover:-translate-y-0.5 hover:bg-oxide"
            >
              <Mail size={13} />
              Open a commission
            </a>
          </Reveal>

          <Reveal delay={0.12} className="space-y-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center gap-4 rounded-[2px] border border-ink/20 bg-ink/[0.02] px-5 py-5 transition-all hover:-translate-y-0.5 hover:border-ink/45 hover:bg-ink/[0.035]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/30 bg-paper-light/30 text-ink transition-colors group-hover:border-oxide group-hover:text-oxide">
                  <channel.icon size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[18px] text-ink">
                    {channel.label}
                  </span>
                  <span className="mt-0.5 block truncate font-label text-[12px] tracking-[0.14em] text-muted uppercase">
                    {channel.handle}
                  </span>
                  <span className="mt-1 block font-hand text-[17px] leading-none text-ink-soft/80">
                    {channel.note}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="ml-auto shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oxide"
                />
              </a>
            ))}

            <p className="pt-1 text-right font-hand text-[18px] text-oxide/90">
              — a. patkar
            </p>
          </Reveal>
        </div>

        <Ornament className="mt-16" />

        <footer className="mt-6 flex flex-col gap-3 pb-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-label text-[12px] tracking-[0.2em] text-muted uppercase">
            © {new Date().getFullYear()} {profile.name} · all parts hand-fitted
          </p>
          <div className="flex items-center gap-5 font-label text-[12px] tracking-[0.16em] text-muted uppercase">
            <Gear size={13} teeth={8} className="spin-slow text-ink/40" />
            <span className="hidden sm:inline">
              Cormorant · EB Garamond · ink &amp; SVG
            </span>
            <a href="#top" className="transition-colors hover:text-oxide">
              Back to top ↑
            </a>
          </div>
        </footer>

        <p className="mt-4 text-center font-display text-lg text-ink/35 italic">
          — fin —
        </p>
      </div>
    </section>
  );
}
