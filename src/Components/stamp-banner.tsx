import { useEffect, useRef } from "react";

type Brush = CanvasRenderingContext2D;
const { sin, cos, PI } = Math;
const circle = 2 * PI;

function oval(
  c: Brush,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string | CanvasGradient,
  angle = 0,
) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, circle);
  c.fill();
}

// Paint the floating garden once per resize or theme change.
function garden(c: Brush, dark: boolean) {
  for (const [x, y, r] of [
    [4, 75, 43],
    [65, 16, 34],
    [102, 64, 22],
    [27, 14, 32],
    [14, 129, 18],
    [125, 8, 14],
    [752, 146, 38],
    [690, 222, 41],
    [728, 196, 34],
    [641, 219, 18],
    [766, 86, 16],
    [40, 230, 23],
    [740, 2, 28],
  ]) {
    c.save();
    c.translate(x, y);
    c.rotate(x);
    c.scale(r, r);
    oval(c, 0, 0.15, 1, 1, "#00182750");
    const leaf = c.createRadialGradient(-0.32, -0.4, 0, 0, 0, 1);
    leaf.addColorStop(0, dark ? "#439988" : "#b2dc70");
    leaf.addColorStop(0.65, dark ? "#15615e" : "#54ab73");
    leaf.addColorStop(1, dark ? "#093d43" : "#207f70");
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, 1, 0.16, circle - 0.12);
    c.closePath();
    c.fillStyle = leaf;
    c.fill();
    c.strokeStyle = "#f1ffb34d";
    c.lineWidth = 0.018;
    c.stroke();
    for (let i = 1; i < 23; i++) {
      c.rotate(circle / 23);
      oval(c, 0.47, 0, 0.43, 0.009, "#e8ffbe35");
    }
    oval(c, 0, 0, 0.06, 0.06, "#fffbaaac");
    c.restore();
  }
  for (const [x, y, r] of [
    [57, 49, 28],
    [710, 179, 23],
    [744, 215, 11],
  ]) {
    c.save();
    c.translate(x, y);
    oval(c, 1, 4, r, r, "#06153255");
    for (let i = 0; i < 24; i++) {
      c.rotate(2.4);
      const length = r * (1 - i / 36);
      const petal = c.createLinearGradient(0, 0, length, 0);
      petal.addColorStop(0, "#e74183");
      petal.addColorStop(0.65, i < 10 ? "#ff98ba" : "#ffd1e2");
      petal.addColorStop(1, "#fffdf7");
      c.fillStyle = petal;
      c.fill(
        new Path2D(
          `M0 0 Q${length * 0.45} ${length * -0.47} ${length} 0 Q${length * 0.45} ${length * 0.47} 0 0`,
        ),
      );
    }
    oval(c, 0, 0, r * 0.17, r * 0.17, "#ffd463");
    c.restore();
  }
}

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));
const destination = () => ({
  x: 68 + Math.random() * 632,
  y: 42 + Math.random() * 148,
});

function school() {
  return [
    [142, 139, -0.36, 1.12],
    [275, 62, 0.25, 0.95],
    [400, 159, 2.77, 0.83],
    [557, 90, 3.56, 1.23],
    [652, 137, -1.2, 0.74],
  ].map(([x, y, angle, size], id) => ({
    x,
    y,
    angle,
    size,
    id,
    goal: destination(),
    phase: id,
    speed: 25,
    turn: 0,
    until: 0,
    facing: 0,
  }));
}
type Fish = ReturnType<typeof school>[number];

function swim(
  f: Fish,
  others: Fish[],
  dt: number,
  time: number,
  aspect: number,
) {
  const feeding = time < f.until;
  let dx = f.goal.x - f.x,
    dy = (f.goal.y - f.y) / aspect;
  const distance = Math.hypot(dx, dy);
  if (!feeding && (f.until > 0 || distance < 50)) {
    f.goal = destination();
    f.until = 0;
  }
  // Ease apart when paths cross, including while gathering at a ripple.
  for (const other of others) {
    if (other === f) continue;
    const x = f.x - other.x,
      y = (f.y - other.y) / aspect;
    const d = Math.hypot(x, y);
    const force = (Math.max(0, 48 - d) * Math.min(distance, 120)) / 30;
    dx += (x * force) / (d || 1);
    dy += (y * force) / (d || 1);
  }
  const arrived = feeding && distance < 10;
  const error = (arrived ? f.facing : Math.atan2(dy, dx)) - f.angle;
  const delta = Math.atan2(sin(error), cos(error));
  const rate = feeding ? 3.2 : 1.65;
  const desiredTurn = clamp(delta * 3, -rate, rate);
  f.turn += (desiredTurn - f.turn) * (1 - Math.exp(-8 * dt));
  f.angle += f.turn * dt;
  const cruise = feeding
    ? Math.min(164, distance * 2)
    : 34 + 12 * sin(time * 1.3 + f.id);
  const target = arrived ? 0 : cruise * (0.18 + 0.82 * Math.max(0, cos(delta)));
  f.speed += (target - f.speed) * (1 - Math.exp(-5 * dt));
  f.phase += dt * (3 + f.speed * 0.053);
  f.x = clamp(f.x + cos(f.angle) * f.speed * dt, 25, 743);
  f.y = clamp(f.y + sin(f.angle) * f.speed * dt * aspect, 24, 208);
}

function koi(c: Brush, f: Fish) {
  const { phase: t, id } = f;
  const gold = id === 1;
  const fin = gold ? "#ffe692bd" : "#fffae1aa";
  const beat = 0.48 + Math.min(1, f.speed / 90);
  // The wave travels down the spine and amplifies towards the forked tail.
  const bend = sin(t) * 4 * beat + f.turn * 3;
  const tail = sin(t - 1.2) * 10 * beat + f.turn * 7;
  const body = new Path2D(
    `M36 0 C36 -5 25 -10 16 -11 C-4 -15 -20 ${bend - 4} -43 ${tail - 2.4} L-43 ${tail + 2.4} C-20 ${bend + 4} -4 15 16 11 C25 10 36 5 36 0`,
  );
  c.save();
  c.translate(-4, 9);
  c.fillStyle = "#00182945";
  c.fill(body);
  c.restore();
  function feather(path: string, rays: number[][]) {
    const shape = new Path2D(path);
    c.fillStyle = fin;
    c.fill(shape);
    c.save();
    c.clip(shape);
    c.lineWidth = 0.55;
    c.strokeStyle = "#fffce8bb";
    for (const [x, y] of rays) {
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(x, y);
      c.stroke();
    }
    c.restore();
  }
  c.save();
  c.translate(-40, tail);
  c.rotate(Math.atan2(bend - tail, 24) + 0.28 * sin(t - 2));
  feather(
    "M0 -2 Q-8 -3 -26 -15 Q-24 -5 -16 0 Q-24 6 -26 15 Q-9 3 0 2Z",
    tailRays,
  );
  c.restore();
  for (const side of [-1, 1]) {
    c.save();
    c.scale(1, side);
    c.translate(15, 8);
    c.rotate(0.23 * sin(t * 0.75));
    feather("M0 0 C3 6 -6 17 -17 14 Q-16 8 -9 0Z", finRays);
    c.restore();
    oval(c, -14, bend * 0.43 + side * 8, 7, 2.5, fin, -side * 0.48);
  }
  c.save();
  c.clip(body);
  c.fillStyle = gold ? "#ffb21c" : "#fff9e8";
  c.fill(body);
  const pigment = gold ? "#e97c04" : "#ed3911";
  // Uneven islands of pigment follow the individual fish's back.
  function patch(x: number, y: number, r: number, color: string) {
    oval(c, x, y, r, r * 0.84, color);
    for (let i = 0; i < 9; i++) {
      const a = (i * circle) / 9;
      oval(
        c,
        x + cos(a) * r * 0.83,
        y + sin(a) * r * 0.72,
        r * (0.3 + 0.17 * sin(i * 7 + id + x)),
        r * 0.32,
        color,
        a,
      );
    }
  }
  patch(24, id === 2 ? 0 : -2, id === 2 ? 6 : 8, pigment);
  if (id !== 2) {
    patch(6, id % 2 ? 4 : -5, 10, pigment);
    patch(-7, bend * 0.24 + 4, 7, pigment);
    patch(-26, tail * 0.5, 5, pigment);
  }
  if (id === 0 || id === 3 || id === 4) {
    patch(12, id === 3 ? 7 : -8, 5, "#162333");
    patch(-13, bend * 0.5 - 3, 5, "#101e29");
    patch(-22, tail * 0.4 + 4, 3, "#13232c");
  }
  // Staggered scale arcs and a translucent dorsal ridge.
  c.lineWidth = 0.5;
  c.strokeStyle = gold ? "#9d470978" : "#53280942";
  c.stroke(scales);
  const sheen = c.createLinearGradient(0, -12, 0, 12);
  sheen.addColorStop(0, "#30211365");
  sheen.addColorStop(0.38, "#fffde370");
  sheen.addColorStop(0.57, "#ffffff00");
  sheen.addColorStop(1, "#45291888");
  c.fillStyle = sheen;
  c.fill(body);
  oval(c, -5, bend * 0.18, 15, 1.5, "#fffde79c", -bend * 0.025);
  c.restore();
  for (const side of [-1, 1]) {
    c.save();
    c.scale(1, side);
    c.lineWidth = 0.7;
    c.strokeStyle = "#693e2955";
    c.stroke(new Path2D("M16 3 Q12 8 19 11"));
    oval(c, 27, 6.8, 2.4, 1.65, "#e9be72", -0.5);
    oval(c, 27, 6.8, 1.8, 1.2, "#091928", -0.5);
    oval(c, 27.5, 6.5, 0.52, 0.52, "white");
    c.strokeStyle = "#ffecdab0";
    c.stroke(new Path2D("M34 2 Q40 4 36 8"));
    c.restore();
  }
}
const tailRays = Array.from({ length: 15 }, (_, i) => [-28, (i - 7) * 2]);
const finRays = Array.from({ length: 10 }, (_, i) => [-i * 2, 16 - i * 0.9]);
const scales = new Path2D();
for (let row = -4; row <= 4; row++) {
  for (let x = -30; x < 13; x += 3.8) {
    const u = x + (row % 2) * 1.9;
    scales.moveTo(u, row * 2.6 - 1.5);
    scales.quadraticCurveTo(u - 2.6, row * 2.6, u, row * 2.6 + 1.5);
  }
}

// Cache two overlapping wave patterns so the water can drift without per-frame pixel work.
function reflections() {
  const tile = document.createElement("canvas");
  tile.width = 864;
  tile.height = 296;
  const ctx = tile.getContext("2d")!;
  const pixels = ctx.createImageData(tile.width, tile.height);
  for (let y = 0; y < tile.height; y++) {
    for (let x = 0; x < tile.width; x++) {
      const u = x * 0.06 + sin(y * 0.08) + 0.4 * cos(x * 0.12 + y * 0.04);
      const v = y * 0.09 + sin(x * 0.06) + 0.25 * sin(y * 0.17 - x * 0.07);
      const wave = sin(u + v) + cos(v - u) + sin(u * 1.7 - v * 0.55);
      const i = (y * tile.width + x) * 4;
      pixels.data[i] = 158;
      pixels.data[i + 1] = 255;
      pixels.data[i + 2] = 255;
      pixels.data[i + 3] = 30 / (1 + wave * wave * 65) + 9 * cos(u + v) + 9;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return tile;
}

export default function ProfileHeader() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const water = reflections();
    const layer = document.createElement("canvas");
    const plants = layer.getContext("2d")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      time = 0,
      last = 0;
    const fish = school();
    const aspect = () =>
      Math.min(1, (canvas.width * 232) / (canvas.height * 768));
    let ripple = { x: 0, y: 0, start: -3 };
    function draw() {
      c.clearRect(0, 0, 768, 232);
      c.drawImage(
        water,
        -48 + 42 * sin(time * 0.18),
        -32 + 25 * cos(time * 0.25),
      );
      c.save();
      c.translate(768, 232);
      c.rotate(PI);
      c.globalAlpha = 0.65;
      c.drawImage(
        water,
        -48 + 36 * cos(time * 0.24),
        -32 + 23 * sin(time * 0.19),
      );
      c.restore();
      for (const f of fish) {
        c.save();
        c.translate(f.x, f.y);
        c.scale(f.size, f.size * aspect());
        c.rotate(f.angle);
        koi(c, f);
        c.restore();
      }
      for (let i = 0; i < 112; i++) {
        const x = (i * 197 + time * 3) % 768,
          y = 116 + 110 * sin(i * 36) + 5 * sin(time + i);
        oval(
          c,
          x,
          y,
          1.6,
          0.85,
          `rgba(220,255,255,${0.35 + 0.32 * sin(time * 2 + i)})`,
        );
      }
      for (const [x, y, age] of [
        [372, 81, time % 5],
        [600, 159, (time + 2) % 5],
        [ripple.x, ripple.y, time - ripple.start],
      ]) {
        for (const delay of [0, 0.32, 0.68]) {
          const p = (age - delay) / 2;
          if (p <= 0 || p >= 1) continue;
          c.beginPath();
          c.arc(x, y, 90 * Math.sqrt(p), 0, circle);
          c.strokeStyle = `rgba(211,255,255,${0.65 * (1 - p)})`;
          c.lineWidth = 1.4 - p;
          c.stroke();
        }
      }
      c.drawImage(layer, 0, 0, 768, 232);
    }
    function tick(now: number) {
      if (now - last >= 32) {
        const dt = Math.min(60, now - last) / 1000;
        time += dt;
        for (const f of fish) swim(f, fish, dt, time, aspect());
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      const ratio = Math.min(devicePixelRatio, 2);
      layer.width = canvas.width = Math.round(canvas.clientWidth * ratio);
      layer.height = canvas.height = Math.round(canvas.clientHeight * ratio);
      for (const ctx of [plants, c])
        ctx.setTransform(canvas.width / 768, 0, 0, canvas.height / 232, 0, 0);
      garden(plants, document.documentElement.classList.contains("dark"));
      draw();
      if (visible && !motion.matches) frame = requestAnimationFrame(tick);
    }
    function splash(e: PointerEvent) {
      ripple = {
        x: (e.offsetX * 768) / canvas.clientWidth,
        y: (e.offsetY * 232) / canvas.clientHeight,
        start: time,
      };
      if (motion.matches) return;
      const centerX = clamp(ripple.x, 75, 693),
        centerY = clamp(ripple.y, 67, 165);
      for (const f of fish) {
        const a = (f.id * circle) / fish.length;
        f.goal = { x: centerX + 46 * cos(a), y: centerY + 43 * sin(a) };
        f.facing = Math.atan2(
          (ripple.y - f.goal.y) / aspect(),
          ripple.x - f.goal.x,
        );
        f.until = time + 7;
      }
    }
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    view.observe(canvas);
    motion.addEventListener("change", refresh);
    canvas.addEventListener("pointerdown", splash);
    return () => {
      resize.disconnect();
      theme.disconnect();
      view.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", refresh);
      canvas.removeEventListener("pointerdown", splash);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Koi swimming among water lilies"
      className="pond block w-full h-[clamp(146px,31vw,232px)]"
    />
  );
}
