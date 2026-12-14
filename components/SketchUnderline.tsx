"use client";

import { motion, useReducedMotion } from "framer-motion";

type SketchUnderlineProps = {
  className?: string;
  delay?: number;
  color?: string;
  width?: number;
};

export default function SketchUnderline({
  className = "",
  delay = 0.25,
  color = "currentColor",
  width = 240,
}: SketchUnderlineProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 14"
      width={width}
      height={(width * 14) / 240}
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <motion.path
        d="M3 9.2 C 34 5.4, 66 11.6, 99 7.8 S 165 3.6, 200 8.4 S 226 6.4, 237 8.8"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay, ease: "easeInOut" }}
      />
      <motion.path
        d="M9 12.4 C 62 9.4, 130 13.6, 231 10.8"
        fill="none"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.5"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: delay + 0.15, ease: "easeInOut" }}
      />
    </svg>
  );
}
