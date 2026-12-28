import { useEffect, useRef } from "react";
import "./crystal-scout.css";

export default function CrystalScout() {
  const scout = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pet = scout.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let x = 12, y = innerHeight - 70;
    let targetX = x, targetY = y;
    let frame = 0, timer = 0, last = 0;

    function fly(now: number) {
      const step = Math.min(40, now - last);
      last = now;
      const dx = targetX - x, dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      const fraction = Math.min(1 - Math.exp(-step / 115), step * 0.65 / (distance || 1));
      x += dx * fraction;
      y += dy * fraction;
      pet.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.max(-18, Math.min(18, dx / 4))}deg)`;
      frame = distance > 1 ? requestAnimationFrame(fly) : 0;
      pet.classList.toggle("flying", !!frame);
    }

    function go(left: number, top: number) {
      targetX = Math.max(4, Math.min(innerWidth - pet.offsetWidth - 4, left));
      targetY = Math.max(4, Math.min(innerHeight - pet.offsetHeight - 4, top));
      if (!frame) frame = requestAnimationFrame(fly);
    }

    function home() {
      clearTimeout(timer);
      go(12, innerHeight - 70);
    }

    function follow(e: PointerEvent) {
      if (motion.matches || e.buttons > 1) return;
      const touch = e.pointerType === "touch";
      if (touch && e.type === "pointermove") return;
      const size = pet.offsetWidth;
      go(e.clientX - size / 2, e.clientY < 95 ? e.clientY + 28 : e.clientY - size - 20);
      clearTimeout(timer);
      timer = window.setTimeout(home, touch ? 1400 : 3200);
    }

    function leave(e: PointerEvent) {
      if (e.pointerType === "mouse") home();
    }

    home();
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    window.addEventListener("resize", home);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("resize", home);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={scout} className="crystal-scout" aria-hidden="true">
      <svg viewBox="0 0 64 64" strokeLinejoin="round" stroke="#14213d" strokeWidth="2">
        <defs>
          <g id="scout-fin">
            <path d="M24 27 2 16 7 35 18 44 25 36Z" fill="#5374ce" />
            <path d="M4 19 9 33 21 30Z" fill="#92f4ff" stroke="none" />
            <path d="M9 33 18 41 20 31Z" fill="#459ad9" stroke="none" />
          </g>
        </defs>
        <path d="M27 43 32 59 37 43" fill="#ffa247" />
        <g className="scout-fins">
          <use href="#scout-fin" />
          <use href="#scout-fin" transform="translate(64 0) scale(-1 1)" />
        </g>
        <path d="M32 5 47 21 51 37 40 49 24 49 13 37 17 21Z" fill="#4764b7" />
        <path d="M32 7 18 22 25 26 39 26 46 22Z" fill="#50d7ec" stroke="none" />
        <path d="M32 7 25 26 32 21 39 26Z" fill="#d2ffff" stroke="none" />
        <rect x="18" y="25" width="28" height="17" rx="8" fill="#0d1831" stroke="#89eaff" />
        <path className="scout-eyes" d="M27 31v5m10-5v5" stroke="#fff7aa" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}
