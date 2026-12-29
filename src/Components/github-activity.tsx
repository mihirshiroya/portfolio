import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Day = { date: string; count: number; level: number };
const profile = "https://github.com/mihirshiroya";
const shades = [0.09, 0.24, 0.41, 0.62, 0.86];
const format = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

// Trace clockwise. Opposite edges use the same curve in reverse.
function piece(index: number, length: number) {
  const row = index % 7;
  const edges = [row > 0, index + 7 < length, row < 6 && index + 1 < length, index >= 7];
  const corners = [[0, 0], [16, 0], [16, 16], [0, 16]];
  return "M0 0 " + edges.map((joined, side) => {
    const [x, y] = corners[side];
    const [endX, endY] = corners[(side + 1) % 4];
    const dx = (endX - x) / 16, dy = (endY - y) / 16;
    const sign = side < 2 ? 1 : -1;
    const point = (u: number, v = 0) =>
      `${x + u * dx - v * dy * sign} ${y + u * dy + v * dx * sign}`;
    const tab = joined
      ? `L${point(6)} C${point(4, 5)} ${point(12, 5)} ${point(10)} `
      : "";
    return tab + "L" + point(16);
  }).join(" ") + "Z";
}

export default function GitHubActivity() {
  const [days, setDays] = useState<Day[]>([]);
  const figure = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [selected, select] = useState<{ index: number; x: number; y: number; size: number }>();
  useEffect(() => {
    const clear = () => select(undefined);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") clear();
    };
    window.addEventListener("resize", clear);
    window.addEventListener("pointerdown", clear);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("resize", clear);
      window.removeEventListener("pointerdown", clear);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/github-activity.json", { signal: controller.signal })
      .then(response => response.json())
      .then(setDays)
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);

  const source = <a className="underline underline-offset-2" href={profile}>GitHub</a>;
  if (!days.length) return <p className="p-4 text-sm">{failed ? <>View activity on {source}</> : "Loading activity…"}</p>;

  const columns = Math.ceil(days.length / 7);
  function show(index: number, path: SVGPathElement) {
    const matrix = path.getScreenCTM();
    const bounds = figure.current?.getBoundingClientRect();
    if (!matrix || !bounds) return;
    const size = 16 * matrix.a;
    select({ index, x: matrix.e - bounds.left, y: matrix.f - bounds.top, size });
  }

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const describe = (day: Day) =>
    `${day.count} contribution${day.count === 1 ? "" : "s"} on ${format.format(Date.parse(day.date))}`;

  return (
    <figure ref={figure} className="relative p-3 text-xs text-muted-foreground" aria-label="GitHub contribution calendar">
      <div className="no-scrollbar overflow-x-auto" dir="rtl" onScroll={() => select(undefined)}>
        <svg direction="ltr" className="block w-full min-w-[848px]" viewBox={`0 0 ${columns * 16} 138`}
          onPointerLeave={e => { if (e.pointerType !== "touch") select(undefined); }}>
          {days.map((day, i) => {
            const x = Math.floor(i / 7) * 16;
            const y = 24 + i % 7 * 16;
            return (
              <g key={day.date}>
                {day.date.endsWith("-01") && x <= columns * 16 - 32 && (
                  <text x={Math.min(x + 16, columns * 16 - 32)} y="15" fill="currentColor" fontSize="14">{month.format(Date.parse(day.date))}</text>
                )}
                <path d={piece(i, days.length)} transform={`translate(${x} ${y})`}
                  className="cursor-pointer fill-foreground stroke-background"
                  fillOpacity={selected?.index === i ? 0 : shades[day.level]}
                  strokeWidth="2" strokeLinejoin="round"
                  aria-label={describe(day)}
                  onPointerEnter={e => { if (e.pointerType !== "touch") show(i, e.currentTarget); }}
                  onPointerLeave={() => select(undefined)}
                  onClick={e => show(i, e.currentTarget)}
                />
              </g>
            );
          })}
        </svg>
      </div>
      {selected && (
        <div className="pointer-events-none absolute inset-0 z-50">
          <motion.svg
            key={selected.index}
            aria-hidden="true"
            className="absolute overflow-visible drop-shadow-md"
            style={{ left: selected.x, top: selected.y }}
            width={selected.size} height={selected.size} viewBox="0 0 16 16"
            initial={reduced ? false : { y: 0, scale: 1 }}
            animate={{ y: -4, scale: 1.45 }}
            transition={{ duration: 0.2, ease: [0.2, 0.9, 0.35, 1.25] }}
          >
            <path d={piece(selected.index, days.length)} className="fill-sky-500 stroke-background" strokeWidth=".8" strokeLinejoin="round" />
          </motion.svg>
          <div
            role="tooltip"
            className="absolute w-52 -translate-x-1/2 rounded-md bg-foreground px-2 py-1.5 text-center text-background shadow-lg"
            style={{
              left: `clamp(7rem, ${selected.x + selected.size / 2}px, 100% - 7rem)`,
              top: selected.y + selected.size + 9,
            }}
          >
            {describe(days[selected.index])}
          </div>
        </div>
      )}
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span>
          {`${total.toLocaleString()} contributions, ${format.format(Date.parse(days[0].date))} – ${format.format(Date.parse(days[days.length - 1].date))}`}. Source: {source}
        </span>
        <span className="flex items-center gap-1">Less
          {shades.map(opacity => <span key={opacity} className="size-3 bg-foreground" style={{ opacity }} />)}
          More
        </span>
      </figcaption>
    </figure>
  );
}
