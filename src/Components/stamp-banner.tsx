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

function koi(c: Brush, t: number, gold: boolean) {
  const bend = sin(t) * 6;
  const tip = sin(t - 1) * 15;
  const body = new Path2D(
    `M38 0 C37 -21 0 -15 -34 ${bend - 3} Q-40 ${bend} -34 ${bend + 3} C0 15 37 21 38 0`,
  );
  c.save();
  c.translate(-4, 10);
  c.fillStyle = "#00162c42";
  c.fill(body);
  c.restore();
  c.fillStyle = gold ? "#ffd069be" : "#fff3debf";
  c.fill(
    new Path2D(
      `M-31 ${bend} Q-43 ${bend - 6} -58 ${tip - 13} Q-55 ${tip - 3} -48 ${tip} Q-55 ${tip + 3} -58 ${tip + 13} Q-43 ${bend + 6} -31 ${bend}`,
    ),
  );
  for (const side of [-1, 1]) {
    c.save();
    c.scale(1, side);
    c.translate(12, 8);
    c.rotate(0.16 * sin(t + 0.4));
    c.fill(new Path2D("M0 0 Q2 19 -16 15 Q-13 4 -6 0"));
    c.restore();
  }
  c.save();
  c.clip(body);
  c.fillStyle = gold ? "#ffb127" : "#fff6e4";
  c.fill(body);
  const ink = gold ? "#ff6812" : "#ff451f";
  oval(c, 24, -2, 9, 9, ink);
  oval(c, 5, 5, 12, 10, ink, 0.4);
  oval(c, -4, -4, 8, 7, ink);
  oval(c, -22, bend * 0.65, 5, 8, ink);
  if (!gold) {
    oval(c, 11, -9, 5, 6, "#172539");
    oval(c, -11, 5, 6, 5, "#182633");
  }
  const sheen = c.createLinearGradient(0, -14, 0, 14);
  sheen.addColorStop(0, "#46221070");
  sheen.addColorStop(0.38, "#ffffff44");
  sheen.addColorStop(0.54, "#ffffff00");
  sheen.addColorStop(1, "#49281780");
  c.fillStyle = sheen;
  c.fill(body);
  oval(c, 0, -2, 16, 1.5, "#fff9dd99");
  for (const side of [-1, 1]) oval(c, 30, side * 7, 1.65, 1.65, "#111d2b");
  c.restore();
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
      for (const [i, [cx, cy, rx, ry, size, phase]] of [
        [225, 110, 112, 70, 1.15, 0.55],
        [225, 110, 112, 70, 0.84, 3.7],
        [534, 116, 136, 71, 1.03, 2.25],
        [534, 116, 136, 71, 1.26, 5.45],
        [534, 116, 136, 71, 0.58, 3.28],
      ].entries()) {
        const a = phase + time * (i < 2 ? 0.33 : -0.29);
        c.save();
        c.translate(cx + rx * cos(a), cy + ry * sin(a));
        c.scale(1, Math.min(1, (canvas.width * 232) / (canvas.height * 768)));
        c.rotate(Math.atan2(ry * cos(a), -rx * sin(a)) + (i < 2 ? 0 : PI));
        c.scale(size, size);
        koi(c, time * 4.2 + i, i === 1 || i === 2);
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
        time += Math.min(60, now - last) / 1000;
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
