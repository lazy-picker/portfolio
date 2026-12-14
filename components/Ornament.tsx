export default function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-4 text-ink ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-ink/25 to-ink/40" />
      <svg width="52" height="20" viewBox="0 0 52 20" fill="none">
        <path
          d="M26 2.5 L30.5 10 L26 17.5 L21.5 10 Z"
          stroke="currentColor"
          strokeOpacity="0.7"
          strokeWidth="1"
          fill="rgba(53,39,24,0.06)"
        />
        <path
          d="M10 10 C 14 7.5, 17 12.5, 21 10"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M31 10 C 35 7.5, 38 12.5, 42 10"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="4" cy="10" r="1.2" fill="currentColor" opacity="0.5" />
        <circle cx="48" cy="10" r="1.2" fill="currentColor" opacity="0.5" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-ink/25 to-ink/40" />
    </div>
  );
}
