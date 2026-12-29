import { useEffect, useState } from "react";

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
  const [selected, select] = useState<Day>();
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
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const describe = (day: Day) =>
    `${day.count} contribution${day.count === 1 ? "" : "s"} on ${format.format(Date.parse(day.date))}`;

  return (
    <figure className="p-3 text-xs text-muted-foreground" aria-label="GitHub contribution calendar">
      <div className="overflow-x-auto" dir="rtl">
        <svg direction="ltr" className="block w-full min-w-[720px]" viewBox={`0 0 ${columns * 16} 138`}
          onPointerLeave={() => select(undefined)}>
          {days.map((day, i) => {
            const x = Math.floor(i / 7) * 16;
            const y = 24 + i % 7 * 16;
            return (
              <g key={day.date}>
                {day.date.endsWith("-01") && x <= columns * 16 - 32 && (
                  <text x={x} y="15" fill="currentColor" fontSize="14">{month.format(Date.parse(day.date))}</text>
                )}
                <path d={piece(i, days.length)} transform={`translate(${x} ${y})`}
                  className="fill-foreground stroke-background hover:fill-sky-500"
                  fillOpacity={selected === day ? 1 : shades[day.level]}
                  strokeWidth="1.15" strokeLinejoin="round"
                  onPointerEnter={() => select(day)} onClick={() => select(day)}>
                  <title>{describe(day)}</title>
                </path>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span>
          {selected ? describe(selected) : `${total.toLocaleString()} contributions, ${format.format(Date.parse(days[0].date))} – ${format.format(Date.parse(days[days.length - 1].date))}`}. Source: {source}
        </span>
        <span className="flex items-center gap-1">Less
          {shades.map(opacity => <span key={opacity} className="size-3 bg-foreground" style={{ opacity }} />)}
          More
        </span>
      </figcaption>
    </figure>
  );
}
