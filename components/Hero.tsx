"use client";

import { motion, useReducedMotion, type Easing } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import CornerMarks from "@/components/CornerMarks";
import Gauge from "@/components/Gauge";
import Gear from "@/components/Gear";
import Seal from "@/components/Seal";
import SketchUnderline from "@/components/SketchUnderline";
import { profile } from "@/lib/data";

const ease: Easing = [0.22, 1, 0.36, 1];

const notes = [
  { label: "whoami", value: "aryan — software engineer" },
  { label: "focus", value: "engines · firmware · interfaces" },
  { label: "status", value: "open to work", accent: true },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-28 pb-24"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-[31%] right-0 hidden -scale-x-100 font-hand text-[10rem] leading-none text-ink/[0.045] select-none xl:block"
      >
        aryan
      </span>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
        <div>
          <motion.div
            {...fade(0.02)}
            className="flex items-center gap-3 font-label text-[13px] tracking-[0.26em] text-oxide uppercase"
          >
            <span className="h-px w-8 bg-oxide/50" />
            Confidential Personnel File · MMXXVI
          </motion.div>

          <motion.div
            {...fade(0.08)}
            className="mt-4 inline-flex items-center gap-3 rounded-[2px] border border-oxide/35 bg-oxide/[0.04] px-3 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-oxide animate-pulse" />
            <span className="font-label text-[12px] tracking-[0.28em] text-oxide uppercase">
              Dossier No. AP-01 · Restricted
            </span>
          </motion.div>

          <h1 className="mt-5 font-display text-[clamp(3.9rem,10vw,8.5rem)] leading-[0.84] font-medium tracking-[-0.02em]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.12, ease }}
              >
                Aryan
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block italic"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.24, ease }}
              >
                Patkar<span className="text-oxide">.</span>
              </motion.span>
            </span>
          </h1>

          <div className="relative mt-1 max-w-[19rem]">
            <SketchUnderline className="text-oxide/80" delay={0.7} width={300} />
            <motion.p
              {...fade(0.45)}
              className="mt-3 -rotate-1 font-hand text-[24px] text-oxide"
            >
              software engineer &amp; tinkerer
            </motion.p>
          </div>

          <motion.p
            {...fade(0.5)}
            className="mt-6 max-w-2xl text-[18px] leading-[1.75] text-ink-soft"
          >
            A software engineer of the old school —{" "}
            <span className="text-ink italic">rendering engines in C++</span>,
            firmware for microcontrollers, and web apps built to run smooth and
            last.
          </motion.p>

          <motion.div
            {...fade(0.6)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-3 font-label text-[13px] tracking-[0.18em] text-paper-light uppercase shadow-[0_10px_24px_-16px_rgba(53,39,24,0.9)] transition-all hover:-translate-y-0.5 hover:bg-oxide"
            >
              Inspect the works
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-ink/40 px-5 py-3 font-label text-[13px] tracking-[0.16em] text-ink uppercase transition-all hover:-translate-y-0.5 hover:border-oxide hover:text-oxide"
            >
              <Github size={14} />
              GitHub
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[2px] border border-ink/40 text-ink-soft transition-all hover:-translate-y-0.5 hover:border-oxide hover:text-oxide"
            >
              <Linkedin size={14} />
            </a>
          </motion.div>

          <motion.div
            {...fade(0.7)}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-[13px] tracking-[0.16em] text-muted uppercase"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={11} className="text-oxide" />
              {profile.location} · IST
            </span>
            <span className="h-3 w-px bg-ink/20" />
            <span>C++ · Go · TypeScript · Python</span>
          </motion.div>
        </div>

        <motion.div
          {...fade(0.5)}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <Gear
            size={440}
            teeth={22}
            className="spin-slow pointer-events-none absolute -top-28 -left-28 text-ink opacity-[0.12]"
          />

          <span className="absolute top-1/3 -left-8 hidden -rotate-90 font-label text-[12px] tracking-[0.32em] text-muted/70 uppercase lg:block">
            folio i
          </span>

          <div className="paper-panel relative rotate-[0.4deg] p-5 sm:p-6">
            <CornerMarks />

            <div className="flex items-end justify-between gap-4 border-b border-ink/20 pb-3">
              <div>
                <p className="font-label text-[13px] tracking-[0.28em] text-oxide uppercase">
                  Fig. I
                </p>
                <h2 className="mt-1 font-display text-[21px] italic text-ink">
                  The engineer&apos;s study
                </h2>
              </div>
              <p className="font-hand text-[17px] text-muted">anno MMXXVI</p>
            </div>

            <div className="relative my-4 h-[236px] sm:h-[250px]">
              <svg
                viewBox="0 0 220 220"
                fill="none"
                aria-hidden
                className="absolute -top-1 -left-2 h-[214px] w-[214px] text-ink/25"
              >
                <circle
                  cx="110"
                  cy="110"
                  r="104"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="3 6"
                />
                <line
                  x1="110"
                  y1="4"
                  x2="110"
                  y2="216"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="2 8"
                />
                <line
                  x1="4"
                  y1="110"
                  x2="216"
                  y2="110"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="2 8"
                />
              </svg>

              <Gear
                size={172}
                teeth={18}
                className="spin-medium absolute top-3 left-3 text-ink"
              />
              <Gear
                size={92}
                teeth={12}
                className="spin-reverse absolute top-0 right-4 text-ink"
              />
              <Gear
                size={54}
                teeth={9}
                className="spin-fast absolute right-14 bottom-2 text-ink/80"
              />

              <span className="absolute right-0 top-28 font-hand text-[18px] text-muted -rotate-3">
                firmware
              </span>
              <span className="absolute bottom-1 left-2 font-hand text-[18px] text-muted">
                fig. a — rendering
              </span>
              <span className="absolute right-2 bottom-10 font-hand text-[18px] text-muted rotate-2">
                interfaces
              </span>
            </div>

            <div className="ruled border-t border-ink/20 pt-1">
              {notes.map((note) => (
                <div
                  key={note.label}
                  className="flex h-7 items-center justify-between gap-3"
                >
                  <span className="font-label text-[12px] tracking-[0.2em] text-muted uppercase">
                    {note.label}
                  </span>
                  <span
                    className={`font-hand text-[18px] leading-none ${
                      note.accent ? "text-oxide" : "text-ink-soft"
                    }`}
                  >
                    {note.value}
                    {note.accent && (
                      <span className="animate-blink ml-1 inline-block h-3 w-[5px] translate-y-0.5 bg-oxide/70" />
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-ink/15 pt-3">
              <Gauge label="curiosity" value={92} size={96} />
              <Seal size={44} rotate={8} />
            </div>
          </div>

          <span className="absolute -right-3 -bottom-5 rotate-[-4deg] font-hand text-[17px] text-oxide/90">
            made by hand
          </span>

          <div className="pointer-events-none absolute -inset-x-6 -bottom-8 -z-10 h-20 bg-[radial-gradient(ellipse_at_center,rgba(53,39,24,0.14),transparent_70%)] blur-xl" />
        </motion.div>
      </div>

      <motion.a
        href="#work"
        aria-label="Scroll to projects"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-muted transition-colors hover:text-oxide md:flex"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      >
        <span className="font-hand text-lg">turn the page</span>
        <motion.svg
          width="16"
          height="26"
          viewBox="0 0 16 26"
          fill="none"
          aria-hidden
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M8 2 C 8 9, 8 16, 8 23 M3 18 C 5 20, 6.5 21.6, 8 23.5 C 9.5 21.6, 11 20, 13 18"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.a>
    </section>
  );
}
