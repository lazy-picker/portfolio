function round(value: number) {
  return Math.round(value * 100) / 100;
}

function circlePath(cx: number, cy: number, r: number) {
  return `M ${round(cx - r)} ${round(cy)} a ${r} ${r} 0 1 0 ${round(r * 2)} 0 a ${r} ${r} 0 1 0 ${round(-r * 2)} 0 Z`;
}

/**
 * Builds a watch-maker style gear silhouette centred on (0, 0) in a
 * -100..100 viewBox. The path includes the tooth ring, circular cut-outs and
 * a centre bore so it can be rendered with fill-rule="evenodd".
 */
export function gearPath(teeth = 16, radius = 100, root = 80) {
  const step = (Math.PI * 2) / teeth;
  const parts: string[] = [];

  const point = (r: number, angle: number) =>
    `${round(r * Math.cos(angle))} ${round(r * Math.sin(angle))}`;

  for (let i = 0; i < teeth; i += 1) {
    const angle = i * step;
    const tooth = [
      point(root, angle),
      point(radius, angle + step * 0.16),
      point(radius, angle + step * 0.34),
      point(root, angle + step * 0.5),
    ];

    parts.push(i === 0 ? `M ${tooth[0]}` : `L ${tooth[0]}`);
    parts.push(`L ${tooth[1]}`, `L ${tooth[2]}`, `L ${tooth[3]}`);
  }

  parts.push("Z");

  // Lightening holes around the face, cut out with the even-odd rule.
  const cutoutCount = 5;
  for (let i = 0; i < cutoutCount; i += 1) {
    const angle = (i / cutoutCount) * Math.PI * 2 - Math.PI / 2;
    parts.push(
      circlePath(
        Math.cos(angle) * root * 0.56,
        Math.sin(angle) * root * 0.56,
        root * 0.16,
      ),
    );
  }

  // Centre bore
  parts.push(circlePath(0, 0, root * 0.17));

  return parts.join(" ");
}
