import type { MouseEvent } from "react";

export type Pixel = { x: number; y: number; color: string };

let audio: AudioContext | undefined;

async function crunch() {
  const ctx = audio ??= new AudioContext();
  if (ctx.state === "suspended") await ctx.resume();
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.36), ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  // A low impact with a scattering of progressively quieter cracks.
  let crack = 1;
  for (let i = 0; i < samples.length; i++) {
    const t = i / ctx.sampleRate;
    if (Math.random() < 16 / ctx.sampleRate) crack = Math.random();
    samples[i] = 0.24 * Math.sin(900 * t / (1 + 6 * t)) * Math.exp(-24 * t)
      + (Math.random() - 0.5) * crack * Math.exp(-8 * t) * 0.48;
    crack *= Math.exp(-120 / ctx.sampleRate);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  source.start();
}

export function shatter(event: MouseEvent<HTMLButtonElement>, pixels: Pixel[]) {
  const button = event.currentTarget;
  const svg = button.querySelector("svg");
  if (!svg || button.querySelector("canvas")) return;
  void crunch().catch(() => { /* Audio may be unavailable. */ });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    svg.animate({ opacity: [1, 0.15, 1] }, 350);
    return;
  }

  const rect = button.getBoundingClientRect();
  const hit = event.detail ? event.clientX - rect.left : rect.width / 2;
  const canvas = document.createElement("canvas");
  // Match the visible SVG crop on both axes, including fractional mobile widths.
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  canvas.className = "absolute inset-0 size-full pointer-events-none";
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / svg.viewBox.baseVal.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const shards = pixels.filter(p => p.x < rect.width).map(p => ({
    ...p,
    delay: Math.abs(p.x - hit) * 0.45,
    dx: Math.sign(p.x - hit) * (12 + Math.random() * 66),
    dy: Math.random() * 80 - 55,
  }));

  button.append(canvas);
  svg.style.visibility = "hidden";
  const start = performance.now();
  const draw = (now: number) => {
    const elapsed = Math.max(0, now - start);
    if (!button.isConnected || elapsed >= 1050 + rect.width * 0.45) {
      canvas.remove();
      svg.style.visibility = "";
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of shards) {
      const age = elapsed - p.delay;
      const progress = age > 650 ? Math.max(0, (1050 - age) / 400) : Math.max(0, age / 650);
      // Decelerate into the original pixel grid before showing the static layer.
      const t = age > 650 ? progress * progress : progress;
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = age > 0 && age < 65 ? "#ffbc62" : p.color;
      const x = (p.x + p.dx * t) * scaleX;
      const y = (p.y + p.dy * t + 85 * t * t) * scaleY;
      ctx.fillRect(Math.round(x), Math.round(y),
        Math.round(x + 3 * scaleX) - Math.round(x),
        Math.round(y + 3 * scaleY) - Math.round(y));
    }
    requestAnimationFrame(draw);
  };
  draw(start);
}
