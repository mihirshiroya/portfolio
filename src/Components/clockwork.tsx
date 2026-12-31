import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import "./clockwork.css";

type Brush = CanvasRenderingContext2D;
type Paint = string | CanvasGradient;
const { PI, sin, cos } = Math;
const tau = 2 * PI;
const gold = [
  "#704225",
  "#ffe7ab",
  "#bc803e",
  "#663418",
  "#f7c879",
  "#fff4c9",
  "#98602e",
  "#482615",
  "#db9d52",
  "#fff3ca",
  "#704225",
];
const steel = [
  "#34373d",
  "#eeeeea",
  "#757981",
  "#292931",
  "#c3c6cc",
  "#50535a",
  "#fcfcf3",
  "#34373d",
];

function metal(c: Brush, palette = gold, angle = 0) {
  const g = c.createConicGradient(angle, 0, 0);
  palette.forEach((color, i) =>
    g.addColorStop(i / (palette.length - 1), color),
  );
  return g;
}
function disk(c: Brush, r: number, fill: Paint) {
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  c.fillStyle = fill;
  c.fill();
}
function ring(c: Brush, r: number, width: number, color: Paint) {
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function bearing(c: Brush, r: number, jewel = false) {
  disk(c, r + 1, "#120b09");
  disk(c, r, metal(c));
  disk(c, r * 0.76, "#302017");
  disk(c, r * 0.63, metal(c, steel));
  if (jewel) {
    const ruby = c.createRadialGradient(-2, -2, 0, 0, 0, r * 0.56);
    ruby.addColorStop(0, "#ffcdcf");
    ruby.addColorStop(0.25, "#ea1744");
    ruby.addColorStop(1, "#4d0019");
    disk(c, r * 0.54, ruby);
  } else {
    c.fillStyle = "#1d1a19";
    c.fillRect(-r * 0.56, -0.9, r * 1.12, 1.8);
  }
}

// Cut the wheel and spoke windows as a single shape. All gears share a 2.85-unit module.
const moduleSize = 2.85,
  driver = 24;
function wheel(teeth: number, axis: number) {
  const radius = (teeth * moduleSize) / 2;
  const path = new Path2D();
  const pitch = tau / teeth;
  for (let i = 0; i < teeth; i++) {
    for (const [offset, depth] of [
      [-0.5, -1.25],
      [-0.32, -1.25],
      [-0.235, 0],
      [-0.13, 1],
      [0.13, 1],
      [0.235, 0],
      [0.32, -1.25],
    ]) {
      const a = (i + offset) * pitch,
        r = radius + depth * moduleSize;
      path.lineTo(r * cos(a), r * sin(a));
    }
  }
  path.closePath();
  const spokes = teeth >= 36 ? 6 : 5;
  for (let i = 0; i < spokes; i++) {
    const a = (tau * i) / spokes,
      b = a + tau / spokes;
    const r = radius - 9;
    path.moveTo(13 * cos(a + 0.23), 13 * sin(a + 0.23));
    path.arc(0, 0, r, a + 0.09, b - 0.09);
    path.arc(0, 0, 13, b - 0.23, a + 0.23, true);
    path.closePath();
  }
  const center = teeth === driver;
  const distance = center ? 0 : radius + (driver * moduleSize) / 2;
  // At the contact point the two tooth phases must sum to a half pitch.
  const phase = center ? 0 : axis + PI + (driver * axis + PI) / teeth;
  return {
    path,
    radius,
    phase,
    x: distance * cos(axis),
    y: distance * sin(axis),
    ratio: center ? 1 : -driver / teeth,
  };
}
const train = [
  wheel(driver, 0),
  wheel(40, PI),
  wheel(32, 0),
  wheel(36, PI / 2),
  wheel(28, -PI / 2),
];

function casework(c: Brush, dark: boolean) {
  c.clearRect(-265, -265, 530, 530);
  const brass = metal(c),
    silver = metal(c, steel);
  const ink = dark ? "#ffe4b2" : "#302419";
  c.save();
  c.translate(0, 7);
  c.shadowColor = "#10080095";
  c.shadowBlur = 28;
  c.shadowOffsetY = 12;
  disk(c, 235, "#392112");
  c.restore();
  disk(c, 238, brass);
  ring(c, 235, 1, "#ffedbb");
  ring(c, 231, 3, "#432718");
  for (let i = 0; i < 360; i++) {
    c.rotate(tau / 360);
    c.fillStyle = "#1e10099e";
    c.fillRect(-0.7, 221, 1.4, 8);
    c.fillStyle = "#fff3d588";
    c.fillRect(0.1, 221, 0.6, 8);
  }
  ring(c, 219, 4, "#301b11");
  ring(c, 217, 4, silver);
  ring(c, 214, 3, brass);
  const enamel = c.createRadialGradient(-45, -65, 20, 0, 0, 214);
  enamel.addColorStop(0, dark ? "#364552" : "#fffefa");
  enamel.addColorStop(0.89, dark ? "#17212c" : "#f7ecd6");
  enamel.addColorStop(1, dark ? "#080c11" : "#b69a73");
  disk(c, 212, enamel);
  ring(c, 207, 0.7, ink);
  ring(c, 193, 0.65, ink);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 22px Georgia, serif";
  const numbers = "XII I II III IV V VI VII VIII IX X XI".split(" ");
  for (let i = 0; i < 60; i++) {
    c.save();
    c.rotate((i * tau) / 60);
    c.fillStyle = ink;
    if (i % 5 === 0) {
      c.fillRect(-1.8, -206, 3.6, 12);
      c.translate(0, -178);
      if (i > 15 && i < 45) c.rotate(PI);
      c.fillText(numbers[i / 5], 0, 1);
    } else c.fillRect(-0.7, -205, 1.4, 7);
    c.restore();
  }
  disk(c, 163, brass);
  ring(c, 160, 2, "#382010");
  disk(c, 157, "#0e0d10");
  for (let i = 0; i < 78; i++) ring(c, 2 * i, 0.6, "#ffffff1e");
  for (let i = 0; i < 12; i++) {
    c.save();
    c.rotate(((i + 0.5) * tau) / 12);
    c.translate(0, -151);
    bearing(c, 4);
    c.restore();
  }
  // Open bridges over the engraved backplate, behind the wheels.
  for (const sign of [-1, 1]) {
    c.save();
    c.scale(sign, 1);
    const bridge = new Path2D("M0 -146 L0 -78 Q85 -94 96 0 Q96 62 0 90 L0 150");
    for (const [width, color] of [
      [22, "#000"],
      [18, silver],
      [13, "#37373b"],
      [11, silver],
      [1, "#141418"],
    ] as const) {
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke(bridge);
    }
    for (const [x, y] of [
      [65, -61],
      [76, 48],
      [0, -136],
    ]) {
      c.save();
      c.translate(x, y);
      bearing(c, 6);
      c.restore();
    }
    c.restore();
  }
}

function movement(c: Brush, time: number, reduced: boolean) {
  c.clearRect(-265, -265, 530, 530);
  const seconds = time / 1000 + 19800;
  const rotation = reduced ? 0 : ((seconds % 25200) * tau) / 60;
  for (const g of train) {
    c.save();
    c.translate(g.x, g.y);
    const finish = metal(c, g.ratio === 1 ? steel : gold, 0.35);
    const angle = g.phase + rotation * g.ratio;
    const shape = new Path2D();
    shape.addPath(g.path, new DOMMatrix().rotate((angle * 180) / PI));
    c.save();
    c.translate(0, 3);
    c.fillStyle = "#492610";
    c.fill(shape, "evenodd");
    c.restore();
    c.fillStyle = finish;
    c.fill(shape, "evenodd");
    c.strokeStyle = "#fff0b997";
    c.lineWidth = 0.68;
    c.stroke(shape);
    ring(c, g.radius - 6.5, 0.8, "#4c2517");
    ring(c, g.radius - 5.5, 0.55, "#fff2b0");
    bearing(c, 10, true);
    c.restore();
  }
  const brass = metal(c);
  for (const [period, length, width] of [
    [43200, 131, 7],
    [3600, 191, 5],
  ]) {
    c.save();
    c.rotate(((seconds % period) * tau) / period);
    const hand = new Path2D(
      `M0 23 L${-width} 3 L-3 ${-length + 38} L${-width - 1} ${-length + 28} L0 ${-length} L${width + 1} ${-length + 28} L3 ${-length + 38} L${width} 3Z`,
    );
    c.shadowColor = "#000";
    c.shadowBlur = 6;
    c.shadowOffsetY = 4;
    c.fillStyle = "#112836";
    c.fill(hand);
    c.shadowColor = "transparent";
    c.strokeStyle = "#ffda89";
    c.lineWidth = 2;
    c.stroke(hand);
    c.fillStyle = "#eaffee";
    c.fillRect(-1.25, -length + 37, 2.5, length - 55);
    c.restore();
  }
  if (!reduced) {
    c.save();
    c.rotate(rotation);
    c.fillStyle = "#ff5439";
    c.fillRect(-1, -205, 2, 241);
    c.translate(0, 42);
    ring(c, 6, 2.4, "#ff5439");
    c.restore();
  }
  disk(c, 12, brass);
  bearing(c, 9, true);
}

export default function Clockwork() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = root.current!;
    const [base, front] = Array.from(
      el.querySelectorAll("canvas"),
      (canvas) => {
        const c = canvas.getContext("2d")!;
        c.setTransform(2, 0, 0, 2, 530, 530);
        return c;
      },
    );
    const theme = () =>
      casework(base, document.documentElement.classList.contains("dark"));
    theme();
    const observer = new MutationObserver(theme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    let minute = -1;
    function draw() {
      const now = Date.now();
      if (reduced && minute === Math.floor(now / 60000)) return;
      if (Math.floor(now / 60000) !== minute) {
        minute = Math.floor(now / 60000);
        el.setAttribute(
          "aria-label",
          `Mechanical clock, Surat, ${format.format(now)} IST`,
        );
      }
      movement(front, now, !!reduced);
    }
    let timer: number | undefined;
    const view = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) {
        draw();
        timer = window.setInterval(draw, reduced ? 1000 : 40);
      }
    });
    view.observe(el);
    return () => {
      clearInterval(timer);
      view.disconnect();
      observer.disconnect();
    };
  }, [reduced]);
  return (
    <div className="clockwork" role="img" ref={root}>
      <canvas width="1060" height="1060" />
      <canvas width="1060" height="1060" />
    </div>
  );
}
