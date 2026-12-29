import "./bunting.css";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-background pt-14 pb-20 text-center text-[min(12vw,5.75rem)] md:pt-20 md:pb-24">
      <h2 className="playfair bg-gradient-to-b from-foreground to-muted-foreground bg-clip-text text-[1em] font-normal opacity-65 leading-tight text-transparent">
        Mihir Shiroya
      </h2>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -mt-[0.45em] aspect-[2/1] w-[125%] -translate-x-1/2"
      >
        <div className="absolute inset-0 rounded-[50%] bg-linear-to-r from-red-500 from-45% to-blue-500 to-55% opacity-60 blur-[0.28em]" />
        <div className="absolute inset-0 rounded-[50%] border border-dashed border-divider bg-background" />
      </div>
      <Bunting />
    </footer>
  );
}

const colors = ["#f66b68", "#ffc255", "#46c9b2", "#619dff", "#ba8aef", "#fc9360"];

function Bunting() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute bottom-1 left-1/2 w-full min-w-[480px] -translate-x-1/2"
      viewBox="0 0 768 92"
    >
      <path d="M0 5 Q384 91 768 5" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
      {Array.from({ length: 23 }, (_, i) => {
        // Place each hem along the cord's quadratic curve and tangent.
        const t = (i + 0.5) / 23;
        const y = 5 + 172 * t * (1 - t);
        const angle = Math.atan(172 * (1 - 2 * t) / 768) * 180 / Math.PI;
        return (
          <g key={i} transform={`translate(${768 * t} ${y}) rotate(${angle})`}>
            <g className="footer-pennant" style={{ animationDelay: `${i * 0.17 - 4}s` }}>
              <path d="M-12 0H12L1 32Z" fill={colors[i % colors.length]} />
              <path d="M-12 0H-2L1 32Z" fill="white" opacity=".19" />
              <path d="M12 0H6L1 32Z" fill="#172142" opacity=".18" />
              <path d="M-10 3H10" stroke="white" strokeOpacity=".65" strokeDasharray="2 1" />
              <path d="M0 8L3 12L0 16L-3 12Z" fill="#fff8e7" opacity=".85" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
