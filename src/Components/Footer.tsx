import "./bunting.css";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-background pt-14 pb-[calc(22vw+5rem)] sm:pb-[calc(16vw+4rem)] lg:pb-32 text-center text-[min(12vw,5.75rem)] md:pt-20">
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

const flags = [
  ["ཨོཾ", "om", "#132e70", "#fff8de", 29, 42],
  ["མ", "ma", "#f2e5ce", "#183f35", 36, 40],
  ["ཎི", "ni", "#b51225", "#ffda79", 27, 39],
  ["པདྨ", "pad me", "#036448", "#f8dfa9", 26, 34],
  ["ཧཱུྃ", "hum", "#ffcf24", "#342112", 22, 33],
] as const;

function Bunting() {
  return (
    <svg aria-hidden="true" className="prayer-flags" viewBox="0 0 768 148">
      <defs>
        <linearGradient id="silk">
          <stop stopOpacity=".22" />
          <stop offset=".15" stopColor="white" stopOpacity=".13" />
          <stop offset=".43" stopOpacity=".07" />
          <stop offset=".77" stopColor="white" stopOpacity=".09" />
          <stop offset="1" stopOpacity=".2" />
        </linearGradient>
        <path id="cloth" d="M-32 0H32L33 65Q11 63 0 65T-32 65Z" />
        <g id="stitches" fill="none" stroke="currentColor" strokeWidth=".85">
          <rect x="-26" y="6" width="52" height="53" />
          {[-1, 1].flatMap(x => [-1, 1].map(y => (
            <path key={x + ":" + y} transform={`translate(${26*x} ${32.5+26.5*y}) scale(${x} ${y})`}
              d="M-5 0V-5H0V0H3V3H0V0M-5 0V3H-2V-2H3V-5H0" />
          )))}
        </g>
      </defs>
      {[10, 5].map(count => (
        <g key={count} className={count === 5 ? "sm:hidden" : "hidden sm:block"}
          transform={count === 5 ? "translate(-384 -118) scale(2)" : undefined}>
          <path d="M0 5 Q384 133 768 5" stroke="#ad9771" strokeWidth="2" fill="none" />
          {Array.from({ length: count }, (_, i) => {
            const t = (i - (count - 1) / 2) * .094 + .5;
            const angle = Math.atan((1 - 2*t) / 3) * 180 / Math.PI;
            const [glyph, label, fabric, ink, size, baseline] = flags[i % 5];
            return (
              <g key={i} transform={`translate(${768*t} ${5+256*t*(1-t)}) rotate(${angle})`}>
                <g className="footer-pennant" style={{ animationDelay: `${i * .29 - 4}s` }} color={ink}>
                  <use href="#cloth" fill={fabric} />
                  <use href="#stitches" />
                  <text lang="bo" textAnchor="middle" fill={ink} fontSize={size} y={baseline}>{glyph}</text>
                  <text textAnchor="middle" fill={ink} fontSize="11" y="55" fontFamily="sans-serif">{label}</text>
                  <use href="#cloth" fill="url(#silk)" />
                  <path d="M-31 2H31" stroke="white" strokeOpacity=".55" strokeDasharray="2 1" />
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
