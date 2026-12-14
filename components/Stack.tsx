import Gear from "@/components/Gear";
import Reveal from "@/components/Reveal";
import Seal from "@/components/Seal";
import SectionHeading from "@/components/SectionHeading";
import { stack } from "@/lib/data";

export default function Stack() {
  return (
    <section
      id="stack"
      className="relative border-t border-ink/15 px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            index="III"
            title="Instruments & materials."
            description="The languages, tools and hardware I reach for most often. Well-worn handles, all of them."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {stack.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.07}>
              <div className="group h-full rounded-[2px] border border-ink/20 bg-ink/[0.02] p-6 transition-colors hover:border-ink/40">
                <div className="flex items-center gap-3">
                  <span className="font-label text-[12px] tracking-[0.24em] text-oxide/80 uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[21px] text-ink">
                    {group.label}
                  </h3>
                  <span className="ml-auto h-px flex-1 bg-gradient-to-r from-ink/25 to-transparent" />
                  <Gear
                    size={17}
                    teeth={8}
                    className="spin-hover text-ink/40"
                  />
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-ink/25 bg-paper-light/30 px-2.5 py-1.5 font-label text-[13px] tracking-[0.08em] text-ink-soft uppercase transition-colors hover:border-oxide hover:text-oxide"
                    >
                      <span className="h-1 w-1 rounded-full bg-oxide/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-8">
          <div className="paper-panel relative flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
            <Gear size={34} teeth={11} className="spin-medium shrink-0 text-ink" />
            <p className="text-[17px] leading-relaxed text-ink-soft">
              <span className="text-ink italic">Always winding a new spring.</span>{" "}
              Currently going deeper on real-time rendering and low-level systems
              programming — if it runs close to the metal, it&apos;s probably on
              the bench.
            </p>
            <Seal size={40} className="ml-auto hidden sm:flex" rotate={6} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
