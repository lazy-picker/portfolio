export default function CornerMarks({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-2 ${className}`}
    >
      <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-ink/35" />
      <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-ink/35" />
      <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-ink/35" />
      <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-ink/35" />
    </span>
  );
}
