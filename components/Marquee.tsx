import Gear from "@/components/Gear";
import { marquee } from "@/lib/data";

export default function Marquee() {
  const group = (key: string) => (
    <div key={key} className="flex shrink-0 items-center gap-7 pr-7">
      {marquee.map((item) => (
        <span
          key={`${key}-${item}`}
          className="inline-flex items-center gap-7 font-label text-[13px] tracking-[0.22em] text-ink-soft uppercase"
        >
          {item}
          <Gear size={13} teeth={8} strokeWidth={1.4} className="text-ink/50" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-ink/25 bg-ink/[0.035] py-2.5">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/30 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-paper to-transparent" />

      <div className="animate-marquee flex w-max items-center">
        {group("a")}
        {group("b")}
      </div>
    </div>
  );
}
