import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Download, Mail } from "lucide-react";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/mihirshiroya/",
    Icon: FaGithub,
    face: "#fff2cb",
    edge: "#c89e5a",
    ink: "#141215",
    tilt: -6,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mihir-shiroya/",
    Icon: FaLinkedinIn,
    face: "#188bff",
    edge: "#064fa9",
    ink: "#fff",
    tilt: 5,
  },
  {
    label: "Resume",
    href: "https://drive.google.com/uc?export=download&id=1-84U2ViBGCYbEnX2QA5LcLzLvgkgVAGi",
    Icon: Download,
    face: "#ff50bd",
    edge: "#b81478",
    ink: "#fff",
    tilt: -5,
  },
  {
    label: "Email",
    href: "mailto:mihirshiroya785@gmail.com",
    Icon: Mail,
    face: "#ffce34",
    edge: "#dd8016",
    ink: "#191516",
    tilt: 4,
  },
];

const outline = "M31 3C50 2 60 7 61 28S56 59 36 60 5 59 3 38 6 4 31 3Z";

export default function Socials() {
  return (
    <nav aria-label="Social links" className="flex justify-center gap-2 px-2 py-5 sm:gap-6">
      {links.map(({ label, href, Icon, face, edge, ink, tilt }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("https:") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex w-16 flex-col items-center gap-1.5 rounded-lg text-xs font-medium text-foreground/80 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
        >
          <span
            aria-hidden="true"
            style={{ rotate: `${tilt}deg` }}
            className="relative grid w-full max-w-16 place-items-center drop-shadow-sm motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1 motion-safe:group-active:scale-95"
          >
            <svg viewBox="0 0 64 64" className="block w-full">
              <path d={outline} fill="#141215" stroke="currentColor" strokeWidth="1.6" />
              <g transform="translate(5 5) scale(.84)">
                <path d={outline} fill={edge} />
                <path d={outline} fill={face} transform="scale(1 .91)" />
                <path d="M10 21Q12 12 20 10M9 29v4M54 14l2 7M52 45q-2 5-8 6" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
              </g>
            </svg>
            <Icon color={ink} className="absolute size-[48%] -translate-y-px" />
          </span>
          {label}
        </a>
      ))}
    </nav>
  );
}
