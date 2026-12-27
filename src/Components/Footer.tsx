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
    <g transform="translate(585 139)">
      <circle r="96" cx="-5" cy="2" fill="none" stroke="#212027" strokeWidth="5" />
      <g className="city-rotor">
        {seats.map(angle => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 0V-96L37 -89Z" fill="none" stroke="#706561" strokeWidth="1.6" />
            <path d="M0 -96L-4 -77M0 -96L4 -77" stroke="#96836a" />
          </g>
        ))}
        <circle r="96" fill="none" stroke="#39373a" strokeWidth="6" />
        <circle r="96" fill="none" stroke="#ffce87" strokeWidth="2.6" strokeLinecap="round" strokeDasharray=".1 6.183" className="city-bulbs" />
        <circle r="86" stroke="#ac8a5d" strokeWidth="1" fill="none" />
        {seats.map(angle => (
          <g key={angle} transform={`rotate(${angle}) translate(0 -96) rotate(${-angle})`}>
            <g className="city-cabin"><use href="#carriage" /></g>
          </g>
        ))}
      </g>
      <path d="M-44 116L0 0l44 116" stroke="#1c1b22" strokeWidth="11" fill="none" />
      <path d="M-41 116L0 0l47 116" stroke="#706356" strokeWidth="2" fill="none" />
      <circle r="13" fill="url(#stone)" stroke="#28262c" strokeWidth="3" />
      <circle r="7" fill="#ffdca1" className="city-bulbs" />
      <path d="M-34 117v-15h68v15" fill="#25252b" />
      <path d="M-29 109h60" stroke="#ffdc99" strokeWidth="4" strokeDasharray="5 5" />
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
          <g id="carriage">
            <path d="M0 0v5" stroke="#312d30" strokeWidth="2" />
            <rect x="-8" y="4" width="16" height="15" rx="5" fill="url(#stone)" stroke="#16151c" />
            <path d="M-4 7v5m4-5v5m4-5v5" stroke="#ffdda0" strokeWidth="2.6" />
            <path d="M-6 15H6" stroke="#b87a47" />
          </g>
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
