import Gear from "@/components/Gear";

export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* warm paper stains / age marks */}
      <div className="ink-drift absolute top-[10%] left-[8%] h-[28rem] w-[24rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(130,75,30,0.18),rgba(130,75,30,0.04)_55%,transparent_72%)] blur-2xl mix-blend-multiply" />
      <div
        className="ink-drift absolute top-[55%] right-[6%] h-[22rem] w-[20rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(120,65,25,0.16),transparent_70%)] blur-2xl mix-blend-multiply"
        style={{ animationDelay: "-9s" }}
      />
      <div
        className="ink-drift absolute -bottom-28 left-[35%] h-[24rem] w-[28rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(110,60,22,0.14),transparent_70%)] blur-3xl mix-blend-multiply"
        style={{ animationDelay: "-17s" }}
      />

      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(60,38,18,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(60,38,18,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_72%_58%_at_50%_0%,black_5%,transparent_75%)]" />

      {/* coffee ring and ink splatter */}
      <div
        className="absolute top-[18%] right-[9%] h-40 w-40 rounded-full opacity-[0.45] mix-blend-multiply"
        style={{
          background:
            "radial-gradient(circle, transparent 58%, rgba(120,72,32,0.05) 59%, rgba(120,72,32,0.16) 66%, rgba(120,72,32,0.05) 74%, transparent 76%)",
        }}
      />
      <div
        className="absolute top-[18%] right-[9%] h-40 w-40 rounded-full opacity-[0.3] mix-blend-multiply"
        style={{
          background:
            "radial-gradient(circle at 62% 74%, transparent 66%, rgba(120,72,32,0.14) 68%, transparent 71%)",
        }}
      />
      <div className="absolute top-[53%] left-[7%] h-1.5 w-1.5 rotate-12 rounded-[60%_40%_55%_45%] bg-ink/20 blur-[0.4px]" />
      <div className="absolute top-[54%] left-[8%] h-1 w-1 rounded-full bg-ink/15" />
      <div className="absolute bottom-[14%] right-[18%] h-2 w-2.5 -rotate-6 rounded-[45%_55%_40%_60%] bg-ink/[0.13] blur-[0.5px]" />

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

      {/* torn edge silhouette */}
      <div
        className="absolute inset-0 opacity-[0.55] mix-blend-multiply"
        style={{
          background:
            "linear-gradient(to bottom, rgba(55,28,10,0.35), transparent 4%, transparent 96%, rgba(55,28,10,0.35)), linear-gradient(to right, rgba(55,28,10,0.28), transparent 3%, transparent 97%, rgba(55,28,10,0.28))",
          filter: "url(#tornPaper)",
        }}
      />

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
