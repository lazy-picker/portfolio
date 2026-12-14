import SketchUnderline from "@/components/SketchUnderline";

type SectionHeadingProps = {
  index: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  index,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4">
        <span className="font-label text-[13px] tracking-[0.28em] text-oxide uppercase">
          Folio {index}
        </span>
        <span className="h-px w-12 bg-gradient-to-r from-ink/35 to-transparent" />
        <span className="font-label text-[12px] tracking-[0.26em] text-muted/70 uppercase">
          from the notebook
        </span>
      </div>
      <h2 className="mt-4 max-w-4xl font-display text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl md:text-[2.9rem] md:leading-[1.1]">
        {title}
      </h2>
      <SketchUnderline
        className="mt-1 text-oxide/45"
        width={170}
        delay={0.1}
      />
      {description && (
        <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
