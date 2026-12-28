import { useId, useRef } from "react";
import { useInView } from "framer-motion";
import { PixelDivider } from "./Ui/pixel-divider";
import Section from "./section";
import "./title.css";

// Batch the checkerboard into one path per color, shared across all headings.
const colors = ["#20579b", "#3386d8", "#71baff", "#ff985d"];
const paths = colors.map(() => "");
const depths = [3, 5, 7, 6, 10, 15, 9, 5, 8, 13, 6, 4, 7, 14, 5, 3, 6, 9, 6, 4];

for (let x = 0; x < 100; x++) {
  const i = Math.floor(x / 5);
  const depth = depths[i] + (depths[(i + 1) % depths.length] - depths[i]) * (x % 5) / 5;
  for (let y = x % 2; y < depth; y += 2) {
    const noise = (x * 37 + y * 17 + x * y * 7) % 101;
    if (noise < y * 2) continue;
    const shade = y >= 10 || noise > 98 ? 3 : noise > 86 ? 2 : y > 4 || noise > 58 ? 1 : 0;
    paths[shade] += `M${x * 3} ${y * 3}h3v3h-3Z`;
  }
}

export default function Title({ title }: { title: string }) {
  const patternId = useId();
  const row = useRef<HTMLHeadingElement>(null);
  const visible = useInView(row);

  return (
    <Section>
      <PixelDivider />
      <h2 ref={row} className="flex items-center gap-4 pl-4 text-2xl font-bold playfair">
        <span className="shrink-0 py-2">{title}</span>
        <span className="title-pixels" aria-hidden="true" data-visible={visible}>
          <svg width="1200" height="48" shapeRendering="crispEdges">
            <pattern id={patternId} width="300" height="48" patternUnits="userSpaceOnUse">
              {paths.map((d, index) => <path key={colors[index]} d={d} fill={colors[index]} />)}
            </pattern>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
        </span>
      </h2>
      <PixelDivider />
    </Section>
  );
}
