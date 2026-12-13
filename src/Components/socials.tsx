import type { ReactNode } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";

const Socials = () => {
  return (
    <div className="flex w-full items-center justify-between gap-2 px-2 py-2">
      <SocialCard
        icon={<Github className="size-4 md:size-5" />}
        link="https://github.com/mihirshiroya/"
        label="GitHub"
      />

      <SocialCard
        icon={<Linkedin className="size-4 md:size-5" />}
        link="https://www.linkedin.com/in/mihir-shiroya/"
        label="LinkedIn"
      />

      <SocialCard
        icon={<Download className="size-4 md:size-5" />}
        link="https://drive.google.com/uc?export=download&id=1-84U2ViBGCYbEnX2QA5LcLzLvgkgVAGi"
        label="Download Resume"
      />

      <SocialCard
        icon={<Mail className="size-4 md:size-5" />}
        link="mailto:mihirshiroya785@gmail.com"
        label="Email"
      />
    </div>
  );
};

interface SocialCardProps {
  icon: ReactNode;
  link?: string;
  label: string;
}

const corners = [
  "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
  "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  "right-0 top-0 translate-x-1/2 -translate-y-1/2",
  "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
];

const SocialCard = ({
  icon,
  link,
  label,
}: SocialCardProps) => {
  const Wrapper = link ? "a" : "div";

  return (
    <div className="flex flex-1 items-center justify-center p-1.5">
      <Wrapper
        href={link}
        target={link ? "_blank" : undefined}
        rel={link ? "noopener noreferrer" : undefined}
        aria-label={label}
        title={label}
        className="
          group relative flex size-9 shrink-0
          items-center justify-center overflow-hidden
          bg-background text-muted-foreground
          transition-colors duration-200
          hover:bg-muted/30 hover:text-foreground
          md:size-11
        "
      >
        {/* Decorative Corner Crosses */}
        {corners.map((position, index) => (
          <svg
            key={index}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={`
              pointer-events-none absolute
              size-8 stroke-muted-foreground/25
              transition-colors duration-200
              group-hover:stroke-muted-foreground/50
              md:size-10
              ${position}
            `}
          >
            <line
              x1="12"
              y1="5"
              x2="12"
              y2="19"
              strokeWidth="1"
            />

            <line
              x1="5"
              y1="12"
              x2="19"
              y2="12"
              strokeWidth="1"
            />
          </svg>
        ))}

        {/* Social Icon */}
        <div className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
          {icon}
        </div>
      </Wrapper>
    </div>
  );
};

export default Socials;