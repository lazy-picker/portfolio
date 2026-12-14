type GaugeProps = {
  label: string;
  value: number;
  className?: string;
  size?: number;
};

const CX = 60;
const CY = 66;
const R = 44;

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return [CX + Math.cos(rad) * radius, CY + Math.sin(rad) * radius];
}

export default function Gauge({
  label,
  value,
  className = "",
  size = 118,
}: GaugeProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const ticks = Array.from({ length: 9 }, (_, index) => {
    const angle = 180 + (index * 180) / 8;
    const major = index % 2 === 0;
    const [x1, y1] = polar(angle, R + 3);
    const [x2, y2] = polar(angle, R - (major ? 7 : 4));
    return { x1, y1, x2, y2, major };
  });
  const needleAngle = 180 + (clamped / 100) * 180;
  const [nx, ny] = polar(needleAngle, R - 16);

  return (
    <div className={`flex flex-col items-center text-ink ${className}`}>
      <svg
        viewBox="0 0 120 84"
        width={size}
        height={(size * 84) / 120}
        aria-hidden
      >
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {ticks.map((tick, index) => (
          <line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke="currentColor"
            strokeOpacity={tick.major ? 0.7 : 0.4}
            strokeWidth={tick.major ? 1.3 : 0.8}
            strokeLinecap="round"
          />
        ))}
        <g
          className="needle-sway"
          style={{
            transformBox: "view-box",
            transformOrigin: `${CX}px ${CY}px`,
          }}
        >
          <line
            x1={CX}
            y1={CY}
            x2={nx}
            y2={ny}
            stroke="#8e3a22"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>
        <circle
          cx={CX}
          cy={CY}
          r="3.6"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.7"
        />
        <circle cx={CX} cy={CY} r="1.2" fill="#8e3a22" />
        <text
          x="17"
          y="79"
          fill="currentColor"
          fillOpacity="0.5"
          fontSize="5.5"
          fontFamily="Georgia, serif"
          fontStyle="italic"
        >
          calm
        </text>
        <text
          x="91"
          y="79"
          fill="currentColor"
          fillOpacity="0.5"
          fontSize="5.5"
          fontFamily="Georgia, serif"
          fontStyle="italic"
        >
          swift
        </text>
      </svg>
      <span className="font-hand -mt-1 text-[17px] leading-none text-muted">
        {label}
      </span>
    </div>
  );
}
