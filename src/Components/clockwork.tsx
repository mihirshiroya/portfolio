import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import "./clockwork.css";

const cities = [
  ["New York", "America/New_York", 80, 105, 103, 91],
  ["London", "Europe/London", 198, 201, 103, 399],
  ["Dubai", "Asia/Dubai", 570, 201, 377, 399],
  ["Tokyo", "Asia/Tokyo", 688, 105, 377, 91],
  ["Surat", "Asia/Kolkata", 384, 151, 240, 245],
] as const;
const formats = cities.map(
  ([, timeZone]) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }),
);
const brass = "url(#clock-brass)";
const ticks = Array.from({ length: 60 }, (_, i) => i);
const roman = "XII I II III IV V VI VII VIII IX X XI".split(" ");

function Gear({
  x,
  y,
  r,
  seconds,
  reverse = false,
}: {
  x: number;
  y: number;
  r: number;
  seconds: MotionValue<number>;
  reverse?: boolean;
}) {
  const rotate = useTransform(seconds, (t) => t * (reverse ? -12 : 12));
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 40})`}>
      <motion.g
        style={{ rotate }}
        fill={brass}
        stroke="#603d21"
        strokeWidth=".7"
      >
        {ticks.slice(0, 20).map((i) => (
          <path
            key={i}
            transform={`rotate(${18 * i})`}
            d="M-4 -34 L-3 -40 H3 L4 -34Z"
          />
        ))}
        {ticks.slice(0, 6).map((i) => (
          <path
            key={i}
            transform={`rotate(${60 * i})`}
            d="M-5 0 L-2 -31 H2 L5 0Z"
          />
        ))}
        <circle r="31" stroke={brass} fill="none" strokeWidth="8" />
        <circle r="33" fill="none" />
        <circle r="10" />
        <circle r="5" fill="#33251c" />
      </motion.g>
    </g>
  );
}

function Dial({
  id,
  small,
  minute,
  seconds,
}: {
  id: number;
  small: boolean;
  minute: number;
  seconds: MotionValue<number>;
}) {
  const [city, , x, y, mx, my] = cities[id];
  const main = id === 4;
  const reduced = useReducedMotion();
  const stamp = formats[id].format(minute * 60000);
  const [hour, min] = stamp.split(":").map(Number);
  const sweep = useTransform(seconds, (t) => t * 6);
  return (
    <g transform={`translate(${small ? mx : x} ${small ? my : y})`}>
      <title>
        {city} {stamp}
      </title>
      <g transform={`scale(${main ? 1 : small ? 0.61 : 0.51})`}>
        <circle cy="5" r="121" fill="#0004" />
        <circle r="120" fill={brass} stroke="#57351b" strokeWidth="2" />
        <circle
          r="116"
          fill="none"
          stroke="#452d1e"
          strokeWidth="4"
          strokeDasharray="1 2"
        />
        <circle
          r="111"
          fill="url(#clock-face)"
          stroke="#553621"
          strokeWidth="3"
        />
        <circle r="108" fill="none" stroke={brass} strokeWidth="3" />
        <circle r="90" stroke="var(--detail)" strokeWidth=".7" fill="none" />
        {ticks.map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 6})`}
            d={i % 5 ? "M0 -103v6" : "M0 -103v11"}
            stroke={i % 5 ? "var(--detail)" : "var(--ink)"}
            strokeWidth={i % 5 ? 1.2 : 3.4}
          />
        ))}
        {roman.map((n, i) =>
          main || i % 3 === 0 ? (
            <text
              key={n}
              fontSize={main ? 18 : 29}
              x={Math.sin((i * Math.PI) / 6) * 75}
              y={-Math.cos((i * Math.PI) / 6) * 75 + (main ? 6 : 10)}
            >
              {main ? n : i || 12}
            </text>
          ) : null,
        )}
        {main && (
          <>
            <circle
              r="59"
              stroke="var(--detail)"
              strokeDasharray="1 3"
              fill="none"
            />
            <text y="-32" fontSize="14" letterSpacing="3">
              SURAT
            </text>
            <text y="-19" fontSize="9" letterSpacing="2" fill="var(--detail)">
              IST
            </text>
            <rect
              x="-26"
              y="24"
              width="52"
              height="20"
              rx="4"
              fill="var(--edge)"
              stroke="var(--detail)"
            />
            <text y="39" fontFamily="monospace" fontSize="15">
              {stamp}
            </text>
          </>
        )}
        <g fill="var(--ink)" stroke="var(--detail)" strokeWidth="1">
          <path
            transform={`rotate(${hour * 30 + min / 2})`}
            d="M0 13L-4 0L-3 -37L-6 -45L0 -64L6 -45L3 -37L4 0Z"
          />
          <path
            transform={`rotate(${min * 6})`}
            d="M0 14L-3 0L-2 -65L-4 -73L0 -94L4 -73L2 -65L3 0Z"
          />
        </g>
        {main && (
          <motion.g
            visibility={reduced ? "hidden" : "visible"}
            style={{ rotate: sweep }}
            stroke="var(--second)"
            strokeWidth="1.7"
          >
            <circle r="98" fill="none" stroke="none" />
            <path d="M0 -98V23" />
            <circle cy="27" r="4" fill="none" />
          </motion.g>
        )}
        <circle r="7" fill={brass} stroke="#422a1d" />
        <circle r="3" fill="#582a16" />
      </g>
      {!main && (
        <text className="city" y={small ? (my < 200 ? -85 : 95) : 82}>
          {city.toUpperCase()}
        </text>
      )}
    </g>
  );
}

export default function Clockwork() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const [small, setSmall] = useState(false);
  const [minute, setMinute] = useState(() => Math.floor(Date.now() / 60000));
  const seconds = useMotionValue((Date.now() / 1000) % 60);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSmall(entry.contentRect.width < 580),
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    function sync() {
      const now = Date.now();
      setMinute(Math.floor(now / 60000));
      if (!reduced) seconds.set((now / 1000) % 60);
    }
    sync();
    const timer = setInterval(sync, reduced ? 1000 : 40);
    return () => clearInterval(timer);
  }, [visible, seconds, reduced]);
  return (
    <div className="clockwork" ref={ref}>
      <svg
        viewBox={small ? "0 -26 480 546" : "0 0 768 308"}
        role="img"
        aria-label={cities
          .map(([name], i) => name + " " + formats[i].format(minute * 60000))
          .join(", ")}
      >
        <defs>
          <linearGradient id="clock-brass" x2=".65" y2="1">
            {[
              "#72431e",
              "#ffdf94",
              "#af662e",
              "#ffe4a0",
              "#885025",
              "#e8aa5b",
              "#6c3718",
            ].map((color, i) => (
              <stop key={color} offset={i / 6} stopColor={color} />
            ))}
          </linearGradient>
          <radialGradient id="clock-face" cx=".45" cy=".43" r=".58">
            <stop stopColor="var(--dial)" />
            <stop offset=".77" stopColor="var(--dial)" />
            <stop offset="1" stopColor="var(--edge)" />
          </radialGradient>
        </defs>
        {[false, true].map((flip) => (
          <g
            key={String(flip)}
            transform={
              flip ? `translate(${small ? 480 : 768} 0) scale(-1 1)` : undefined
            }
          >
            {[14, 9, 2].map((width, i) => (
              <path
                key={width}
                d={small ? "M103 91V399L240 245Z" : "M80 105L198 201L384 151Z"}
                stroke={["#56351f", brass, "#704022"][i]}
                strokeLinejoin="round"
                strokeWidth={width}
                fill="none"
              />
            ))}
            <Gear
              x={small ? 100 : 192}
              y={small ? 245 : 87}
              r={small ? 43 : 39}
              seconds={seconds}
            />
            <Gear
              x={small ? 44 : 133}
              y={small ? 211 : 134}
              r={small ? 26 : 40}
              seconds={seconds}
              reverse
            />
            <Gear
              x={small ? 44 : 245}
              y={small ? 279 : 123}
              r={small ? 26 : 29}
              seconds={seconds}
              reverse
            />
          </g>
        ))}
        {cities.map(([name], id) => (
          <Dial key={name} {...{ id, small, minute, seconds }} />
        ))}
      </svg>
    </div>
  );
}
