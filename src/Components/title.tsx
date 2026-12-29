import { shatter, type Pixel } from "./pixel-shatter";
import { useMemo } from "react";
import { PixelDivider } from "./Ui/pixel-divider";
import Section from "./section";
import "./title.css";

const colors = ["#20579b", "#3386d8", "#71baff", "#ff985d"];

// Seed each skyline with its title so rerenders never shuffle the pixels.
function pixelPaths(title: string) {
  let seed = [...title].reduce((value, char) => value * 31 + char.charCodeAt(0) | 0, 0);
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const pixels: Pixel[] = [];
  const paths = colors.map(() => "");
  const peaks = Array.from({ length: 54 }, (_, i) => 2 + random() * (i % 3 ? 6 : 13));
  for (let x = 0; x < 256; x++) {
    const i = Math.floor(x / 5);
    const depth = peaks[i] + (peaks[i + 1] - peaks[i]) * (x % 5) / 5;
    for (let y = x % 2; y < depth; y += 2) {
      const noise = random();
      if (noise < y * .02) continue;
      const shade = y >= 10 || noise > .98 ? 3 : noise > .86 ? 2 : y > 4 || noise > .58 ? 1 : 0;
      pixels.push({ x: x * 3, y: y * 3, color: colors[shade] });
      paths[shade] += `M${x * 3} ${y * 3}h3v3h-3Z`;
    }
  }
  return { paths, pixels };
}

export default function Title({ title }: { title: string }) {
  const { paths, pixels } = useMemo(() => pixelPaths(title), [title]);

  return (
    <Section>
      <PixelDivider />
      <h2 className="flex items-center gap-4 pl-4 text-xl font-bold playfair">
        <span className="shrink-0 py-1.5">{title}</span>
        <button
          type="button"
          className="title-pixels"
          aria-label={`Shatter ${title} pixels with sound`}
          onClick={event => shatter(event, pixels)}
        >
          <svg width="768" height="42" viewBox="0 0 768 48" preserveAspectRatio="none" shapeRendering="crispEdges">
            {paths.map((d, index) => <path key={colors[index]} d={d} fill={colors[index]} />)}
          </svg>
        </button>
      </h2>
      <PixelDivider />
    </Section>
  );
}
