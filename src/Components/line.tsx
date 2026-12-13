type CurveProps = {
  width?: number;
  height?: number;
  strokeColorClass?: string; // tailwind text-* or stroke-* utility
  strokeWidth?: number;
  radius?: number;
};

export function Line({
  width = 80,
  height = 48,
  strokeColorClass = "stroke-current", // default tailwind stroke
  strokeWidth = 2,
  radius = 48,
}: CurveProps) {
  const startX = 0;
  const startY = 0;

  const verticalEndY = height * 0.6;
  const curveRadius = Math.min(radius, height / 2);

  const controlX = startX;
  const controlY = verticalEndY + curveRadius;

  const curveEndX = curveRadius;
  const curveEndY = verticalEndY + curveRadius;

  const d = `
    M ${startX} ${startY}
    V ${verticalEndY}
    Q ${controlX} ${controlY}, ${curveEndX} ${curveEndY}
    H ${width}
  `;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <path
        d={d}
        fill="none"
        className={strokeColorClass}   // <-- Tailwind Class Applied
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
