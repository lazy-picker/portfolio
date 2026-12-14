type SealProps = {
  size?: number;
  className?: string;
  label?: string;
  rotate?: number;
};

export default function Seal({
  size = 64,
  className = "",
  label = "AP",
  rotate = -6,
}: SealProps) {
  return (
    <div
      aria-hidden
      className={`wax-seal shrink-0 ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      <span
        className="font-label"
        style={{ fontSize: size * 0.29, letterSpacing: "0.06em" }}
      >
        {label}
      </span>
    </div>
  );
}
