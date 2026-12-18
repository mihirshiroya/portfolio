import { useState } from "react";
import { ScatterChart } from "lucide-react";
import { Button } from "./Ui/Button";

function fade() {
  document.body.animate([{ opacity: 1 }, { opacity: 0.65 }, { opacity: 1 }], 300);
}

async function rebuild() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fade();

  const { default: capture } = await import("html2canvas-pro");
  const width = document.documentElement.clientWidth;
  const height = innerHeight;
  const background = getComputedStyle(document.body).backgroundColor;
  const snapshot = await capture(document.body, {
    width, height, x: scrollX, y: scrollY, scale: 1,
    logging: false, imageTimeout: 1500, backgroundColor: background,
  });

  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  layer.className = "fixed inset-0 z-[9999] pointer-events-none bg-background";
  const ctx = layer.getContext("2d");
  const source = snapshot.getContext("2d");
  if (!ctx || !source) return fade();

  // Keep the original pixels in each tile and skip empty background.
  const pixels = source.getImageData(0, 0, width, height).data;
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1, 1);
  const bg = ctx.getImageData(0, 0, 1, 1).data;
  const size = Math.max(5, Math.ceil(Math.sqrt(width * height / 22000)));
  function hasContent(x: number, y: number) {
    for (let row = y; row < Math.min(height, y + size); row++) {
      for (let col = x; col < Math.min(width, x + size); col++) {
        const i = (row * width + col) * 4;
        if (pixels[i] !== bg[0] || pixels[i + 1] !== bg[1] || pixels[i + 2] !== bg[2]) return true;
      }
    }
    return false;
  }

  const tiles = [];
  for (let y = 0; y < height; y += size) {
    for (let x = 0; x < width; x += size) {
      if (!hasContent(x, y)) continue;
      tiles.push({
        x, y, angle: Math.random() * Math.PI * 2,
        radius: Math.min(width, height) * (0.12 + Math.random() * 0.42),
        delay: y / height * 0.15 + Math.random() * 0.09,
      });
    }
  }

  document.body.append(layer);
  const start = performance.now();
  try {
    while (true) {
      const now = await new Promise<number>(resolve => requestAnimationFrame(resolve));
      const time = (now - start) / 1800;
      if (time >= 1 || width !== document.documentElement.clientWidth || height !== innerHeight) break;
      layer.style.opacity = String(Math.min(1, time * 10, (1 - time) * 10));
      ctx.clearRect(0, 0, width, height);
      for (const tile of tiles) {
        const progress = Math.min(1, Math.max(0, (time - tile.delay) / 0.76));
        const spread = Math.sin(progress * Math.PI) ** 2;
        const angle = tile.angle + progress * 3;
        const distance = tile.radius * spread;
        const side = size * (1 - spread * 0.55);
        ctx.drawImage(snapshot, tile.x, tile.y, size, size,
          tile.x + Math.cos(angle) * distance, tile.y + Math.sin(angle) * distance,
          side, side);
      }
    }
  } finally {
    layer.remove();
  }
}

export default function SwarmRebuild() {
  const [busy, setBusy] = useState(false);
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="md:w-auto md:px-3 cursor-pointer"
      aria-label="Swarm Rebuild"
      title="Swarm Rebuild"
      aria-busy={busy}
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await rebuild();
        } catch (error) {
          console.warn("Swarm capture failed", error);
          fade();
        } finally {
          setBusy(false);
        }
      }}
    >
      <ScatterChart className={busy ? "motion-safe:animate-spin" : ""} />
      <span className="hidden md:inline">Swarm Rebuild</span>
    </Button>
  );
}
