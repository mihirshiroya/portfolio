import { useTheme } from "../context/ThemeContext";
import daylight from "../assets/waterfront-day.webp";
import { useInView } from "framer-motion";
import { useRef } from "react";
import "./footer.css";

import waterfront from "../assets/waterfront.webp";

const seats = Array.from({ length: 16 }, (_, i) => i * 22.5);

function Wheel() {
  return (
    <g transform="translate(1610 350) scale(2.92)">
      <defs>
        <linearGradient id="stone" x2="1" y2=".35">
          <stop stopColor="#686467" />
          <stop offset=".55" stopColor="#39383f" />
          <stop offset="1" stopColor="#24232a" />
        </linearGradient>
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
  const { theme } = useTheme();
  return (
    <footer ref={footer} className="city-footer relative bg-background" data-visible={visible}>
      <img src={theme === "dark" ? waterfront : daylight} alt="" width="1983" height="793" loading="lazy" className="block w-full" />
      <svg viewBox="0 0 1983 793" className="pointer-events-none absolute inset-0 w-full" aria-hidden="true">
        <defs>
          <radialGradient id="lamp-glow">
            <stop stopColor="#ffdf95" stopOpacity=".65" />
            <stop offset="1" stopColor="#ff9622" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="1610" cy="716" rx="185" ry="10" fill="#130e0b" opacity=".7" />
        <Wheel />
        {[[225,646],[481,646],[681,648],[770,654],[857,617],[1124,617],[1205,654],[1350,649]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="45" fill="url(#lamp-glow)" className="city-light" />
        ))}
        {[[347,55],[310,318],[387,430],[149,617],[300,650],[634,518],[1920,637]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="16" fill="url(#lamp-glow)" className="city-light" />
        ))}
        <g fill="#ffd382">
          {[765,839,970,1040,1063,1128,1210].map((x,i) => (
            <path key={x} transform={`translate(${x} ${i >= 2 && i <= 4 ? 703 : 755})`}
              className="city-glint" d="M-8 0h19l-10 2Zm-3 8h24l-17 2Zm6 7h15l-7 2Zm-11 9h28L0 26Zm9 8h22L0 34Z" />
          ))}
        </g>
      </svg>
      <div className="city-snow" aria-hidden="true" />
    </footer>
  );
}
