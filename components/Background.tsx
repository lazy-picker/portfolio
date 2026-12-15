import Gear from "@/components/Gear";

export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* big age stains */}
      <div className="ink-drift absolute top-[8%] left-[6%] h-[30rem] w-[26rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(125,68,24,0.22),rgba(125,68,24,0.05)_55%,transparent_72%)] blur-2xl mix-blend-multiply" />
      <div
        className="ink-drift absolute top-[52%] right-[5%] h-[24rem] w-[22rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(115,60,22,0.2),transparent_70%)] blur-2xl mix-blend-multiply"
        style={{ animationDelay: "-9s" }}
      />
      <div
        className="ink-drift absolute -bottom-24 left-[32%] h-[26rem] w-[32rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(100,52,18,0.18),transparent_72%)] blur-3xl mix-blend-multiply"
        style={{ animationDelay: "-17s" }}
      />
      <div className="absolute top-[38%] left-[58%] h-44 w-56 -rotate-12 rounded-[60%_40%_55%_45%] bg-[radial-gradient(ellipse_at_center,rgba(120,62,20,0.13),transparent_72%)] blur-xl mix-blend-multiply" />
      <div className="absolute top-[72%] left-[12%] h-36 w-52 rotate-6 rounded-[45%_55%_50%_50%] bg-[radial-gradient(ellipse_at_center,rgba(130,72,26,0.12),transparent_72%)] blur-xl mix-blend-multiply" />

      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.28] [background-image:linear-gradient(to_right,rgba(60,38,18,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(60,38,18,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_72%_58%_at_50%_0%,black_5%,transparent_75%)]" />

      {/* coffee ring and ink splatter */}
      <div
        className="absolute top-[18%] right-[9%] h-40 w-40 rounded-full opacity-[0.5] mix-blend-multiply"
        style={{
          background:
            "radial-gradient(circle, transparent 58%, rgba(110,62,24,0.06) 59%, rgba(110,62,24,0.2) 66%, rgba(110,62,24,0.06) 74%, transparent 76%)",
        }}
      />
      <div
        className="absolute top-[18%] right-[9%] h-40 w-40 rounded-full opacity-[0.35] mix-blend-multiply"
        style={{
          background:
            "radial-gradient(circle at 62% 74%, transparent 66%, rgba(110,62,24,0.16) 68%, transparent 71%)",
        }}
      />
      {/* stains */}
      <div className="absolute top-[62%] right-[14%] h-28 w-40 rotate-[18deg] rounded-[55%_45%_60%_40%] bg-[radial-gradient(ellipse_at_center,rgba(115,60,20,0.16),rgba(115,60,20,0.04)_55%,transparent_75%)] blur-md mix-blend-multiply" />
      <div className="absolute top-[26%] left-[18%] h-20 w-32 -rotate-[12deg] rounded-[50%_50%_45%_55%] bg-[radial-gradient(ellipse_at_center,rgba(125,70,28,0.14),transparent_72%)] blur-md mix-blend-multiply" />
      <div className="absolute bottom-[28%] left-[42%] h-16 w-28 rotate-[8deg] rounded-[60%_40%_50%_50%] bg-[radial-gradient(ellipse_at_center,rgba(100,52,18,0.1),transparent_75%)] blur-sm mix-blend-multiply" />
      {/* ink splatter */}
      <div className="absolute top-[53%] left-[7%] h-1.5 w-1.5 rotate-12 rounded-[60%_40%_55%_45%] bg-[#3a2412]/25 blur-[0.4px]" />
      <div className="absolute top-[54%] left-[8%] h-1 w-1 rounded-full bg-[#3a2412]/20" />
      <div className="absolute top-[55.5%] left-[6.5%] h-[3px] w-[3px] rounded-full bg-[#3a2412]/15" />
      <div className="absolute bottom-[14%] right-[18%] h-2 w-2.5 -rotate-6 rounded-[45%_55%_40%_60%] bg-[#3a2412]/18 blur-[0.5px]" />
      <div className="absolute top-[34%] right-[28%] h-1 w-1.5 rotate-45 rounded-full bg-[#3a2412]/12" />

      {/* drafting circle */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute top-[26%] -left-48 h-[540px] w-[540px] text-ink opacity-[0.07]"
      >
        <circle cx="200" cy="200" r="178" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="200"
          cy="200"
          r="146"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
        <circle cx="200" cy="200" r="118" stroke="currentColor" strokeWidth="0.8" />
        {Array.from({ length: 36 }).map((_, index) => {
          const angle = (index / 36) * Math.PI * 2;
          const inner = index % 3 === 0 ? 164 : 170;
          return (
            <line
              key={index}
              x1={200 + Math.cos(angle) * inner}
              y1={200 + Math.sin(angle) * inner}
              x2={200 + Math.cos(angle) * 178}
              y2={200 + Math.sin(angle) * 178}
              stroke="currentColor"
              strokeWidth="1"
            />
          );
        })}
      </svg>

      {/* gears (kept) */}
      <Gear
        size={640}
        teeth={22}
        className="spin-slow absolute -top-72 -right-72 text-ink opacity-[0.09]"
      />
      <Gear
        size={420}
        teeth={14}
        className="spin-reverse absolute -bottom-56 -left-52 text-ink opacity-[0.08]"
      />
      <Gear
        size={190}
        teeth={12}
        className="spin-medium absolute top-[42%] right-[3%] hidden text-ink opacity-[0.07] lg:block"
      />

      {/* torn/burnt edge treatment */}
      <div className="burn-edges absolute inset-0" />
      <div className="edge-glow absolute inset-0" />

      {/* burning edge glow (subtle animated) */}
      <div
        className="edge-burn-flicker absolute inset-x-0 top-0 h-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,140,40,0.18) 0%, rgba(210,80,20,0.12) 25%, rgba(90,30,10,0.08) 55%, transparent 100%)",
        }}
      />
      <div
        className="edge-burn-flicker absolute inset-x-0 bottom-0 h-12"
        style={{
          background:
            "linear-gradient(to top, rgba(255,140,40,0.2) 0%, rgba(210,80,20,0.13) 25%, rgba(90,30,10,0.1) 55%, transparent 100%)",
          animationDelay: "-1.4s",
        }}
      />
      <div
        className="edge-burn-flicker absolute inset-y-0 left-0 w-10"
        style={{
          background:
            "linear-gradient(to right, rgba(255,140,40,0.16) 0%, rgba(210,80,20,0.1) 25%, rgba(90,30,10,0.08) 55%, transparent 100%)",
          animationDelay: "-2.1s",
        }}
      />
      <div
        className="edge-burn-flicker absolute inset-y-0 right-0 w-10"
        style={{
          background:
            "linear-gradient(to left, rgba(255,140,40,0.16) 0%, rgba(210,80,20,0.1) 25%, rgba(90,30,10,0.08) 55%, transparent 100%)",
          animationDelay: "-0.8s",
        }}
      />

      {/* torn / burnt irregular edge */}
      <div
        className="absolute inset-0 opacity-[0.7] mix-blend-multiply"
        style={{
          background:
            "linear-gradient(to bottom, rgba(40,16,4,0.62), rgba(70,30,8,0.18) 3%, transparent 6%, transparent 94%, rgba(70,30,8,0.2) 97%, rgba(35,14,3,0.68)), linear-gradient(to right, rgba(40,16,4,0.55), rgba(70,30,8,0.15) 2.2%, transparent 5%, transparent 95%, rgba(70,30,8,0.16) 97.8%, rgba(35,14,3,0.6))",
          filter: "url(#tornPaper)",
        }}
      />

      {/* scorched corner spots */}
      <div className="absolute top-0 left-0 h-40 w-48 bg-[radial-gradient(ellipse_at_top_left,rgba(30,10,2,0.45),rgba(80,35,10,0.18)_35%,transparent_70%)] mix-blend-multiply" />
      <div className="absolute top-0 right-0 h-36 w-44 bg-[radial-gradient(ellipse_at_top_right,rgba(30,10,2,0.4),rgba(80,35,10,0.16)_35%,transparent_70%)] mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 h-44 w-52 bg-[radial-gradient(ellipse_at_bottom_left,rgba(28,10,2,0.5),rgba(75,32,8,0.2)_35%,transparent_72%)] mix-blend-multiply" />
      <div className="absolute bottom-0 right-0 h-44 w-52 bg-[radial-gradient(ellipse_at_bottom_right,rgba(28,10,2,0.48),rgba(75,32,8,0.18)_35%,transparent_72%)] mix-blend-multiply" />

      {/* subtle ember glow spots near edges (very gentle) */}
      <div
        className="ember-glow absolute -top-6 left-[18%] h-24 w-64 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(210,110,35,0.22), rgba(160,60,20,0.08) 45%, transparent 75%)",
          animationDelay: "-1.2s",
        }}
      />
      <div
        className="ember-glow absolute -bottom-8 right-[22%] h-28 w-72 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(200,95,30,0.2), rgba(150,55,18,0.07) 45%, transparent 75%)",
          animationDelay: "-2.8s",
        }}
      />
      <div
        className="ember-glow absolute top-[35%] -left-8 h-56 w-20 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(190,90,30,0.16), transparent 70%)",
          animationDelay: "-0.6s",
        }}
      />
      <div
        className="ember-glow absolute top-[60%] -right-8 h-56 w-20 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(190,90,30,0.14), transparent 70%)",
          animationDelay: "-3.4s",
        }}
      />

      {/* vignette, fibers, grain */}
      <div className="vignette absolute inset-0" />
      <div className="fiber-lines absolute inset-0 opacity-80" />
      <div className="paper-grain absolute inset-0 opacity-[0.22]" />

      {/* torn paper edge filter (SVG def) */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="tornPaper" x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="4"
              seed="8"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
