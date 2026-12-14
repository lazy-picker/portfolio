import { gearPath } from "@/lib/gear";

type GearProps = {
  size?: number;
  teeth?: number;
  className?: string;
  stroke?: string;
  fill?: string;
  opacity?: number;
  strokeWidth?: number;
  rough?: boolean;
};

export default function Gear({
  size = 120,
  teeth = 16,
  className = "",
  stroke = "currentColor",
  fill = "rgba(53,39,24,0.04)",
  opacity = 1,
  strokeWidth = 1.25,
  rough = false,
}: GearProps) {
  return (
    <svg
      viewBox="-110 -110 220 220"
      width={size}
      height={size}
      className={className}
      aria-hidden
      focusable="false"
      style={{ opacity }}
    >
      <g
        filter={rough ? "url(#roughInk)" : undefined}
        stroke={stroke}
        fill="none"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      >
        <path d={gearPath(teeth)} fill={fill} fillRule="evenodd" />
        <circle r="8.5" />
      </g>
      <circle r="2.2" fill={stroke} opacity="0.75" />
    </svg>
  );
}
