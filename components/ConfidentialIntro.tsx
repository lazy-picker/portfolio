"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Gear from "@/components/Gear";

export default function ConfidentialIntro() {
  const reduce = useReducedMotion();
  // Render the cover from first paint so the page never flashes before the dossier opens.
  const [show, setShow] = useState(true);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (reduce) {
      setShow(false);
    }
  }, [reduce]);

  useEffect(() => {
    if (!opened) return;
    const t = window.setTimeout(() => setShow(false), 1400);
    return () => window.clearTimeout(t);
  }, [opened]);

  const panelEase = [0.76, 0, 0.24, 1] as const;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, delay: opened ? 0.9 : 0 }}
          aria-hidden={opened}
        >
          {/* Left cover */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 border-r border-[#6b4a24]/40 bg-[#d8c79f]"
            initial={{ x: 0 }}
            animate={opened ? { x: "-102%" } : { x: 0 }}
            transition={{ duration: 1.15, ease: panelEase }}
            style={{
              backgroundImage:
                "radial-gradient(ellipse 90% 70% at 70% 30%, rgba(245,232,200,0.7), transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(120,65,25,0.18), transparent 60%), linear-gradient(180deg, #e2d2a8 0%, #cfbb8f 100%)",
              boxShadow: "inset -18px 0 40px -24px rgba(40,20,8,0.45)",
            }}
          >
            <div className="absolute inset-0 opacity-[0.18] [background-image:url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22p%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.8%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23p)%22%2F%3E%3C%2Fsvg%3E')] mix-blend-multiply" />
            <div className="absolute top-8 left-8 right-10 bottom-8 border border-[#6b4a24]/25">
              <div className="absolute top-3 left-3 right-3 bottom-3 border border-[#6b4a24]/15" />
            </div>
            <div className="absolute top-10 left-10 font-label text-[12px] tracking-[0.35em] text-[#6a4a2a]/80 uppercase">
              Bureau of Engineering
            </div>
            <div className="absolute bottom-10 left-10 font-label text-[12px] tracking-[0.28em] text-[#6a4a2a]/70 uppercase">
              File No. AP-1903-I
            </div>
            {/* torn/burnt edge hint */}
            <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[rgba(60,28,10,0.18)] to-transparent" />
          </motion.div>

          {/* Right cover */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 border-l border-[#6b4a24]/40 bg-[#d8c79f]"
            initial={{ x: 0 }}
            animate={opened ? { x: "102%" } : { x: 0 }}
            transition={{ duration: 1.15, ease: panelEase }}
            style={{
              backgroundImage:
                "radial-gradient(ellipse 90% 70% at 30% 30%, rgba(245,232,200,0.7), transparent 60%), radial-gradient(ellipse 60% 50% at 80% 75%, rgba(120,65,25,0.18), transparent 60%), linear-gradient(180deg, #e2d2a8 0%, #cfbb8f 100%)",
              boxShadow: "inset 18px 0 40px -24px rgba(40,20,8,0.45)",
            }}
          >
            <div className="absolute inset-0 opacity-[0.18] [background-image:url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22p%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.8%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23p)%22%2F%3E%3C%2Fsvg%3E')] mix-blend-multiply" />
            <div className="absolute top-8 right-8 left-10 bottom-8 border border-[#6b4a24]/25">
              <div className="absolute top-3 left-3 right-3 bottom-3 border border-[#6b4a24]/15" />
            </div>
            <div className="absolute top-10 right-10 text-right font-label text-[12px] tracking-[0.35em] text-[#6a4a2a]/80 uppercase">
              Strictly Private
            </div>
            <div className="absolute bottom-10 right-10 text-right font-label text-[12px] tracking-[0.28em] text-[#6a4a2a]/70 uppercase">
              Calcutta · MMXXVI
            </div>
            <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[rgba(60,28,10,0.18)] to-transparent" />
          </motion.div>

          {/* Center dossier emblem / seal (sits above panels, fades as it opens) */}
          <motion.div
            className="relative z-10 flex flex-col items-center px-6 text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={
              opened
                ? { opacity: 0, scale: 0.98, y: -10 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: opened ? 0.45 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mb-6 flex items-center justify-center">
              <Gear
                size={300}
                teeth={20}
                className="spin-slow absolute text-[#5a3a1a] opacity-[0.22]"
              />
              <Gear
                size={210}
                teeth={14}
                className="spin-reverse absolute text-[#5a3a1a] opacity-[0.18]"
              />
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-2 border-[#8a2f1a]/70 bg-[#d9c89f]/30 shadow-[inset_0_0_0_6px_rgba(216,199,159,0.5),inset_0_0_0_7px_rgba(138,47,26,0.25)] backdrop-blur-[1px]">
                <div className="absolute inset-3 rounded-full border border-[#8a2f1a]/45" />
                <div className="text-center">
                  <p className="font-label text-[12px] tracking-[0.4em] text-[#7a2a18] uppercase">
                    Confidential
                  </p>
                  <p className="mt-2 font-display text-[34px] leading-none font-semibold tracking-[0.06em] text-[#3a2412]">
                    A.P.
                  </p>
                  <div className="mx-auto mt-2 h-px w-12 bg-[#8a2f1a]/50" />
                  <p className="mt-2 font-label text-[9px] tracking-[0.3em] text-[#6a3a24] uppercase">
                    Dossier
                  </p>
                </div>
              </div>
            </div>

            <p className="font-label text-[13px] tracking-[0.45em] text-[#7a2a18]/90 uppercase">
              Confidential Personnel File
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[0.02em] text-[#2f1d0f] sm:text-5xl">
              Aryan Patkar
            </h2>
            <p className="mt-3 font-display text-xl italic text-[#5a3d22]">
              Software Engineer &amp; Maker of Machinery
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#7a2a18]/35" />
              <span className="font-label text-[12px] tracking-[0.3em] text-[#6a4a2a] uppercase">
                Dossier No. I · Folio MMXXVI
              </span>
              <span className="h-px w-10 bg-[#7a2a18]/35" />
            </div>

            <button
              type="button"
              onClick={() => setOpened(true)}
              disabled={opened}
              className="group mt-10 inline-flex items-center gap-3 rounded-[2px] border border-[#5a3a1a]/50 bg-[#efe3c3]/35 px-6 py-3 font-label text-[13px] tracking-[0.24em] text-[#3a2412] uppercase transition-all hover:-translate-y-0.5 hover:border-[#8a2f1a] hover:text-[#7a2a18] disabled:cursor-default disabled:hover:translate-y-0"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8a2f1a] animate-pulse" />
              {opened ? "Opening file..." : "Open dossier"}
            </button>

            <p className="mt-5 font-hand text-[18px] text-[#7a5a3a]">
              handle with care
            </p>
          </motion.div>

          {/* top/bottom burn frame */}
          <div className="pointer-events-none absolute inset-0 z-20">
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[rgba(45,20,8,0.28)] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[rgba(45,20,8,0.28)] to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
