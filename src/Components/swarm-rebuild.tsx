import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { Button } from "./Ui/Button";
import "./swarm-rebuild.css";

const colors = ["#ff5936", "#ad65ff", "#08bd83", "#ffba00", "#08baff", "#fb4785"];
const speeds = [1, 2, 4, 0.5];

function collectLayers() {
  const layers: Element[] = [];
  function visit(node: Element) {
    const rect = node.getBoundingClientRect();
    if (rect.width && rect.height && node.matches(
      "svg,img,canvas,button,a,h1,h2,h3,h4,p,pre,video,input,li"
    )) {
      layers.push(node);
    } else if (rect.width && rect.height && Array.from(node.childNodes).some(
      child => child.nodeType === Node.TEXT_NODE && child.textContent?.trim()
    )) {
      layers.push(node);
    } else {
      Array.from(node.children).forEach(visit);
    }
  }
  visit(document.getElementById("root")!);
  return layers.map(node => ({ node, rect: node.getBoundingClientRect() }))
    .sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left);
}

function drawFrame(ctx: CanvasRenderingContext2D, rect: DOMRect, progress: number, guide: boolean) {
  const { x, y, width, height } = rect;
  const w = width * Math.min(1, progress * 2);
  const h = height * Math.min(1, progress * 2);
  ctx.strokeStyle = "#129bff";
  if (guide) {
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = "#129bff99";
    ctx.beginPath();
    ctx.moveTo(0, y + h);
    ctx.lineTo(innerWidth, y + h);
    ctx.moveTo(x + w, 0);
    ctx.lineTo(x + w, innerHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#129bff";
  }
  ctx.fillStyle = "#393c41";
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = "white";
  for (const left of [x, x+w]) {
    for (const top of [y, y+h]) {
      ctx.fillRect(left-3, top-3, 6, 6);
      ctx.strokeRect(left-3, top-3, 6, 6);
    }
  }
  const label = Math.round(w) + " × " + Math.round(h);
  ctx.font = "bold 11px system-ui";
  const length = ctx.measureText(label).width + 10;
  const left = Math.max(0, Math.min(innerWidth-length, x+(w-length)/2));
  ctx.fillStyle = "#129bff";
  ctx.fillRect(left, y+h+7, length, 17);
  ctx.fillStyle = "white";
  ctx.fillText(label, left+5, y+h+20);
}

function tick(audio: AudioContext) {
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  tone.frequency.value = 700 + Math.random()*400;
  gain.gain.value = 0.035;
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.06);
  tone.connect(gain).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.07);
}

function RebuildTour({ close }: { close: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const options = useRef({ tour: true, speed: 1, sound: false });
  const [controls, setControls] = useState(options.current);
  const [counts, setCounts] = useState({ done: 0, total: 0, agents: 0 });

  function change(update: Partial<typeof controls>) {
    options.current = { ...options.current, ...update };
    setControls(options.current);
  }

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    const layers = collectLayers();
    if (!ctx || !layers.length) {
      close();
      return;
    }
    const root = document.getElementById("root")!;
    const originalY = scrollY;
    const width = innerWidth;
    const height = innerHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    surface.width = width * ratio;
    surface.height = height * ratio;
    ctx.scale(ratio, ratio);
    root.inert = true;
    layers.forEach(({ node }) => node.setAttribute("data-rebuilding", ""));
    const agents = Array.from({ length: width < 600 ? 9 : 24 }, () => ({
      x: Math.random()*width, y: Math.random()*height,
      homeX: Math.random()*width, homeY: Math.random()*height,
    }));
    const arrow = new Path2D("M0 0 L18 8 L9 10 L7 19 Z");
    const interval = Math.max(55, Math.min(180, 16000 / layers.length));
    const duration = 550;
    let elapsed = 0;
    let last = performance.now();
    let done = 0;
    setCounts({ done, total: layers.length, agents: agents.length });
    let frame = 0;
    function render(now: number) {
      const { tour, speed, sound } = options.current;
      const delta = Math.max(0, Math.min(60, now-last));
      last = now;
      elapsed += delta * speed;
      const current = Math.min(layers.length-1, Math.floor(elapsed / interval));
      const next = Math.min(layers.length, Math.max(0, Math.floor((elapsed-duration)/interval)+1));
      if (next !== done) {
        while (done < next) layers[done++].node.removeAttribute("data-rebuilding");
        setCounts({ done, total: layers.length, agents: agents.length });
        if (done && sound && audio.current) tick(audio.current);
      }
      if (tour) {
        const target = Math.max(0, layers[current].rect.top + originalY - height * 0.54);
        window.scrollTo({ top: scrollY + (target-scrollY)*Math.min(1, delta/150), behavior: "instant" });
      }
      ctx!.clearRect(0, 0, width, height);
      const targets = new Map<number, { x: number, y: number }>();
      for (let i = done; i <= current; i++) {
        const rect = layers[i].node.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > height) continue;
        const progress = (elapsed-i*interval)/duration;
        drawFrame(ctx!, rect, progress, i === current);
        const scale = Math.min(1, progress*2);
        targets.set(i % agents.length, { x: rect.x + rect.width*scale, y: rect.y + rect.height*scale });
      }
      agents.forEach((agent, i) => {
        const target = targets.get(i);
        const x = target?.x ?? agent.homeX + Math.sin(elapsed/620+i)*width*0.14;
        const y = target?.y ?? agent.homeY + Math.cos(elapsed/740+i)*height*0.12;
        const ease = Math.min(1, delta/(target ? 65 : 380));
        agent.x += (x-agent.x)*ease;
        agent.y += (y-agent.y)*ease;
        ctx!.save();
        ctx!.translate(agent.x, agent.y);
        ctx!.fillStyle = colors[i % colors.length];
        ctx!.strokeStyle = "white";
        ctx!.lineWidth = 1.6;
        ctx!.lineJoin = "round";
        ctx!.shadowColor = "#0005";
        ctx!.shadowBlur = 4;
        ctx!.fill(arrow);
        ctx!.stroke(arrow);
        ctx!.restore();
      });
      if (elapsed > layers.length*interval + duration + 500) close();
      else frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    const resize = () => { if (innerWidth !== width) close(); };
    window.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
      layers.forEach(({ node }) => node.removeAttribute("data-rebuilding"));
      root.inert = false;
      window.scrollTo({ top: originalY, behavior: "instant" });
      void audio.current?.close();
    };
  }, [close]);

  return createPortal(<>
    <canvas ref={canvas} aria-hidden className="fixed inset-0 size-full pointer-events-none z-[9998]" />
    <div className="rebuild-bar" role="group" aria-label="Rebuild controls">
      <span className="hidden sm:flex" aria-hidden>
        {Array.from("MIHIR", (letter, i) => <b key={i} style={{ background: colors[i] }}>{letter}</b>)}
      </span>
      <span className="hidden min-[460px]:inline">{counts.agents} agents</span>
      <span>{counts.done} / {counts.total} layers</span>
      <progress aria-label="Layers built" value={counts.done} max={counts.total || 1} />
      <button autoFocus aria-pressed={controls.tour} title="Follow the rebuild" onClick={() => change({tour: !controls.tour})}>Tour</button>
      <button aria-label="Playback speed" onClick={() => change({speed: speeds[(speeds.indexOf(controls.speed)+1)%speeds.length]})}>{controls.speed}×</button>
      <button aria-label="Sound" aria-pressed={controls.sound} onClick={() => {
        audio.current ??= new AudioContext();
        if (!controls.sound) tick(audio.current);
        change({sound: !controls.sound});
      }}>{controls.sound ? <Volume2 size={15}/> : <VolumeX size={15}/>}</button>
      <button aria-label="Close rebuild" onClick={close}><X size={16}/></button>
    </div>
  </>, document.body);
}

export default function SwarmRebuild() {
  const [busy, setBusy] = useState(false);
  const close = useCallback(() => setBusy(false), []);
  return <>
    <Button type="button" variant="outline" size="icon"
      className="min-[420px]:w-auto min-[420px]:px-3 cursor-pointer"
      aria-label="Rebuild" title="Rebuild" disabled={busy}
      onClick={() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          document.body.animate([{ opacity: 1 }, { opacity: 0.65 }, { opacity: 1 }], 300);
        } else setBusy(true);
      }}>
      <RotateCcw />
      <span className="hidden min-[420px]:inline">Rebuild</span>
    </Button>
    {busy && <RebuildTour close={close} />}
  </>;
}
