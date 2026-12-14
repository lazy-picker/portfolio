import { BookOpen, Cpu, Hammer, Handshake } from "lucide-react";
import CornerMarks from "@/components/CornerMarks";
import Gear from "@/components/Gear";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const current = [
  { icon: Hammer, label: "Building", value: "WatcherEngine" },
  { icon: BookOpen, label: "Studying", value: "OS internals, ISA, kernels & Vulkan" },
  { icon: Cpu, label: "Tinkering", value: "ESP32 / Raspberry Pi Pico" },
  { icon: Handshake, label: "Commission", value: "Internships & collaborations" },
];

const principles = [
  {
    numeral: "I",
    title: "Measure twice",
    body: "Profile before optimising. Intuition is a useful foreman, but the numbers sign off on the work.",
  },
  {
    numeral: "II",
    title: "Own the layer",
    body: "Understand the abstraction below you, then decide whether it has earned its place in the machine.",
  },
  {
    numeral: "III",
    title: "Make it feel fast",
    body: "Latency is a feature. Tight feedback loops and immediate interfaces are worth the extra effort.",
  },
  {
    numeral: "IV",
    title: "Leave it legible",
    body: "Code is read far more often than it is written. Clear names and small parts outlive clever tricks.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative border-t border-ink/15 px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            index="II"
            title="Notes from the workshop."
            description="A little context on the person at the bench — what I work on, what I'm learning, and how I like to build."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <Reveal>
            <p className="dropcap text-[18px] leading-[1.8] text-ink-soft">
              I&apos;m Aryan, a software engineer who spends most of his time
              between a terminal and a shader. The problems I like best live
              where performance, graphics and systems meet — building an engine
              from the ground up, teaching a microcontroller to draw on an OLED,
              or shaving milliseconds off an API.
            </p>
            <p className="mt-5 text-[18px] leading-[1.8] text-ink-soft">
              I care about software that feels{" "}
              <span className="text-ink italic">immediate</span>: tight feedback
              loops, small binaries, and interfaces that stay out of the way. Off
              the clock I&apos;m usually reading other people&apos;s source —
              engine internals, kernel patches, and the occasional RFC.
            </p>
            <p className="mt-5 text-[18px] leading-[1.8] text-ink-soft">
              Most of what I know came from taking things apart and putting them
              back together slightly better. That habit shows up in the
              repositories above.
            </p>

            <blockquote className="mt-8 border-l border-oxide/50 pl-5">
              <p className="font-display text-[21px] leading-snug text-ink-soft italic">
                &ldquo;Study without desire spoils the memory, and it retains
                nothing that it takes in.&rdquo;
              </p>
              <cite className="mt-2 block font-label text-[12px] tracking-[0.22em] text-muted not-italic uppercase">
                — Leonardo da Vinci
              </cite>
            </blockquote>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-ink/30 to-transparent" />
              <Gear size={20} teeth={9} className="spin-slow text-ink/50" />
              <span className="h-px flex-1 bg-gradient-to-l from-ink/30 to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="paper-panel relative overflow-hidden p-6 sm:p-7">
              <CornerMarks />
              <Gear
                size={190}
                teeth={16}
                className="spin-reverse pointer-events-none absolute -top-16 -right-16 text-ink opacity-[0.08]"
              />

              <div className="relative flex items-end gap-3 border-b border-ink/20 pb-3">
                <h3 className="font-display text-xl italic text-ink">
                  Marginalia
                </h3>
                <span className="mb-0.5 ml-auto font-label text-[12px] tracking-[0.22em] text-muted uppercase">
                  now
                </span>
              </div>

              <ul className="relative mt-1 divide-y divide-ink/10">
                {current.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-4 py-4 first:pt-5 last:pb-1"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-ink/25 bg-ink/[0.03] text-ink">
                      <item.icon size={13} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-label text-[12px] tracking-[0.22em] text-muted uppercase">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-hand text-[18px] leading-tight text-ink-soft">
                        {item.value}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <p className="relative mt-4 border-t border-ink/15 pt-3 font-hand text-[17px] text-oxide/90">
                the kettle is always on
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <Reveal key={principle.numeral} delay={index * 0.06}>
              <div className="group h-full rounded-[2px] border border-ink/20 bg-ink/[0.02] p-5 transition-colors hover:border-ink/40 hover:bg-ink/[0.035]">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-lg text-oxide/70 transition-colors group-hover:text-oxide">
                    {principle.numeral}
                  </span>
                  <span className="h-px w-8 bg-ink/20" />
                </div>
                <h4 className="mt-3 font-display text-[17px] text-ink">
                  {principle.title}
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {principle.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
