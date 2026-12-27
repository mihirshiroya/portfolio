import { useInView } from "framer-motion";
import { useRef } from "react";
import "./footer.css";

const towers = [
  [65, 35, 52], [113, 31, 107], [168, 42, 161], [260, 40, 136],
  [323, 35, 90], [396, 46, 49], [455, 30, 68], [696, 33, 54],
  [87, 29, 72], [142, 38, 141], [207, 44, 195], [286, 36, 113],
  [348, 28, 62], [183, 29, 75], [244, 35, 92],
];

function Tower({ x, width, height }: { x: number; width: number; height: number }) {
  const crown = height === 195;
  return (
    <g transform={`translate(${x} ${256-height})`}>
      {crown && (
        <>
          <path d="M6 0v-13h5v-11h7l4-25 4 25h7v11h5V0" fill="url(#stone)" />
          <path d="M12 -13h20M16 -18h12M22 -21v-31" stroke="#958879" strokeWidth="2" />
          <circle cy="-51" cx="22" r="2" fill="#ffc583" className="city-beacon" />
        </>
      )}
      <path d={`M0 0l-9 5v${height}h9Z`} fill="#15151b" />
      <rect width={width} height={height} fill="url(#stone)" />
      <path d={`M0 0h${width}v${height}`} stroke="#b5a695" opacity=".38" fill="none" />
      <svg x="5" y="6" width={width-10} height={height-6}>
        <rect width="100%" height="100%" fill={x % 3 ? "url(#windows)" : "url(#ribs)"} />
      </svg>
      {crown && <path d="M4 4v180M40 4v180" stroke="#9c886e" strokeWidth="2" />}
    </g>
  );
}

const seats = Array.from({ length: 16 }, (_, i) => i * 22.5);

function Wheel() {
  return (
    <g transform="translate(581 130)">
      <defs>
        <linearGradient id="wheel-brass">
          <stop stopColor="#704224" />
          <stop offset=".32" stopColor="#ffdf99" />
          <stop offset=".58" stopColor="#be783e" />
          <stop offset="1" stopColor="#492916" />
        </linearGradient>
        <radialGradient id="wheel-glass">
          <stop stopColor="#fffade" />
          <stop offset=".65" stopColor="#ffcc73" />
          <stop offset="1" stopColor="#b45a21" />
        </radialGradient>
        <g id="carriage" stroke="#30231f" strokeLinejoin="round">
          <path d="M0 0v5" strokeWidth="2" />
          <circle r="1.7" fill="#ffdc94" />
          <path d="M-8 9H8L7 20Q0 23-7 20Z" fill="url(#wheel-brass)" />
          <path d="M-7 10Q0 7 7 10L6 17Q0 19-6 17Z" fill="url(#wheel-glass)" />
          <path d="M-4 9v9M0 8v10M4 9v9" />
          <path d="M-10 10Q-3 7 0 3Q3 7 10 10Q0 8-10 10Z" fill="url(#stone)" />
          <path d="M-8 9L0 4 8 9M-6 19Q0 21 6 19" fill="none" stroke="#e9b970" strokeWidth=".75" />
        </g>
        <g id="wheel-leg">
          <path d="M-3 0L-54 126H-38L3 0Z" fill="#211e23" stroke="#151418" strokeWidth="2" />
          <path d="M-14 32l4 6-10 7 5 8-12 7 6 9-13 7 7 10-15 9 8 10-16 12" fill="none" stroke="#807064" strokeWidth="2" />
          <path d="M-3 0L-54 126M3 0L-38 126" stroke="#c39c69" strokeWidth="1.4" />
        </g>
        <g id="wheel-sector" fill="none">
          <path d="M0-100L4.6-93.9 9.8-99.5 13.8-93 19.5-98.1 22.8-91.2 29-95.7 31.7-88.5 38.27-92.39" stroke="#9b8167" strokeWidth="1.5" />
          <path d="M0 0V-97M-12-24L0-97 12-24" stroke="#b38b5a" strokeWidth=".9" />
          <path d="M0-46L12-24 17.6-42.5" stroke="#766554" strokeWidth=".8" />
        </g>
      </defs>

      <g transform="translate(8 -2)" stroke="#302a2c" fill="none">
        <circle r="97" strokeWidth="7" />
        <circle r="99" stroke="#be8d53" strokeWidth="1.5" />
        <g className="city-rotor">
          {seats.map(angle => <path key={angle} transform={`rotate(${angle})`} d="M0 0V-98" />)}
        </g>
      </g>
      <g className="city-rotor">
        <circle r="97" fill="none" stroke="#272329" strokeWidth="7" />
        {seats.map(angle => <use key={angle} href="#wheel-sector" transform={`rotate(${angle})`} />)}
        <circle r="94" fill="none" stroke="#ce9c62" />
        <circle r="100" fill="none" stroke="#8a603d" strokeWidth="2" />
        <circle r="100" pathLength="64" fill="none" stroke="#ffe4ac" strokeWidth="3.2" strokeLinecap="round" strokeDasharray=".01 .99" className="city-bulbs" />
        {seats.map(angle => (
          <g key={angle} transform={`rotate(${angle}) translate(0 -97) rotate(${-angle})`}>
            <g className="city-cabin"><use href="#carriage" /></g>
          </g>
        ))}
      </g>
      <use href="#wheel-leg" />
      <use href="#wheel-leg" transform="scale(-1 1)" />
      <circle r="12" fill="url(#wheel-brass)" stroke="#37251c" strokeWidth="2" />
      <circle r="8" fill="none" stroke="#55301d" strokeWidth="2" />
      <circle r="5" fill="url(#wheel-glass)" className="city-bulbs" />
      <path d="M-31 126v-17L0 96l31 13v17" fill="url(#stone)" stroke="#34251d" />
      <path d="M-34 110Q-9 105 0 95Q9 105 34 110Z" fill="#29252a" stroke="#d19b58" />
      <path d="M-25 124v-10m7 0v10m36 0v-10m7 0v10" stroke="#ffd18a" strokeWidth="4" />
      <path d="M-10 126v-7a10 10 0 0 1 20 0v7" fill="url(#wheel-glass)" />
      <path d="M0 110v16m-6 0v-14m12 0v14m-16-7h20" stroke="#593722" strokeWidth="1.5" />
    </g>
  );
}

export default function Footer() {
  const footer = useRef<HTMLElement>(null);
  const visible = useInView(footer);
  return (
    <footer ref={footer} className="city-footer overflow-hidden pt-7" data-visible={visible}>
      <h2 className="playfair text-center text-3xl font-bold sm:text-5xl">Mihir Shiroya</h2>
      <svg viewBox="0 0 768 260" className="block w-full" aria-hidden="true">
        <defs>
          <linearGradient id="stone" x2="1" y2=".35">
            <stop stopColor="#686467" />
            <stop offset=".55" stopColor="#39383f" />
            <stop offset="1" stopColor="#24232a" />
          </linearGradient>
          <pattern id="windows" width="18" height="40" patternUnits="userSpaceOnUse">
            <path d="M4 0v40M13 0v40" stroke="#17171e" strokeWidth="4" strokeDasharray="5 5" />
            <path d="M4 1v4m0 16v4m9-14v4m0 16v4" stroke="#ffe2ae" strokeWidth="4" />
            <path d="M13 1v4M4 31v4" stroke="#b69269" strokeWidth="4" />
          </pattern>
          <pattern id="ribs" width="6" height="12" patternUnits="userSpaceOnUse">
            <path d="M2 0v12" stroke="#15151d" strokeWidth="3" />
            <path d="M4 1v9" stroke="#c9a974" />
          </pattern>
          <g id="house">
            <path d="M-5 0v-17L7-29l11 12V0" fill="#15151c" />
            <path d="M0 0v-17l12-12 12 12V0" fill="url(#stone)" />
            <path d="M6-15v5m6-5v5m6-5v5" stroke="#ffdaa1" strokeWidth="3" />
          </g>
          <g id="tree">
            <path d="M0 0v-18" stroke="#221e21" strokeWidth="4" />
            <circle cy="-22" r="12" fill="url(#stone)" />
            <circle cy="-29" cx="-2" r="9" fill="url(#stone)" />
          </g>
        </defs>
        <g opacity=".28">
          {Array.from({length: 30}, (_, i) => (
            <rect key={i} x={i*26} y={235-(i*17)%39} width="27" height="65" fill="#716971" />
          ))}
        </g>
        {towers.map(([x,width,height]) => <Tower key={x} x={x} width={width} height={height} />)}
        <Wheel />
        <g transform="translate(0 256)">
          {[12,42,105,158,292,366,427,478,508,645,677,727].map(x => <use key={x} x={x} href="#house" />)}
          {[78,137,272,333,411,465,662,714,758].map(x => <use key={x} x={x} href="#tree" />)}
          <rect width="768" height="5" fill="#19191e" />
        </g>
      </svg>
    </footer>
  );
}
