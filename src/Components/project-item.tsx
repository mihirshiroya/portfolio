import { useId, useState } from "react";
import type { ReactNode } from "react";
import {
  ChevronDown,
  TextAlignStart,
  Cpu,
  BadgeInfo,
  Link,
  Github,
  SquarePlay,
} from "lucide-react";
import {
  AnimatePresence,
  easeOut,
  motion,
} from "framer-motion";
import TechStack from "./tech-stack";

interface ProjectCardProps {
  id: string;
  image: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  details?: string[];
  link?: string;
  github: string;
  svg?: ReactNode;
  video?: string;
}

const parentVariants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  show: {
    opacity: 1,
    height: "auto",
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
      duration: 0.25,
      ease: easeOut,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.2,
      ease: easeOut,
    },
  },
};

const childVariants = {
  hidden: {
    opacity: 0,
    y: 3,
    filter: "blur(2px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.25,
      ease: easeOut,
    },
  },
};

export default function ProjectCard({
  image,
  title,
  shortDescription,
  fullDescription,
  technologies,
  details,
  link,
  github,
  svg,
  video,
}: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();

  return (
    <div className="overflow-hidden rounded-lg bg-background">
      {/* Project Header */}
      <div className="flex items-center gap-3 px-3 py-3 md:gap-4">
        {/* Project Logo */}
        <div
          className="
            relative flex size-12 shrink-0 items-center
            justify-center overflow-hidden rounded-md
            md:size-16
            [&_svg]:size-full
          "
        >
          {svg ? (
            svg
          ) : (
            <img
              src={image}
              alt={title}
              className="size-full object-contain"
            />
          )}
        </div>

        {/* Project Information */}
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="playfair text-sm font-semibold leading-tight text-foreground md:text-base">
            {title}
          </h3>

          <p className="text-xs leading-relaxed text-muted-foreground md:text-[13px]">
            {shortDescription}
          </p>
        </div>

        {/* Expand / Collapse Button */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          aria-label={`${isExpanded ? "Collapse" : "Expand"} ${title}`}
          className="
            flex size-7 shrink-0 items-center
            justify-center self-start rounded-md
            bg-primary/5 text-muted-foreground
            transition-colors hover:bg-primary/10
            hover:text-foreground
          "
        >
          <ChevronDown
            className={`size-4 transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Expandable Project Content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={contentId}
            key="expand-content"
            variants={parentVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="overflow-hidden"
          >
            <div
              className="
                space-y-3 border-t border-dashed
                border-muted-foreground/20
                px-3 py-3 md:space-y-4 md:px-4
              "
            >
              {/* Project Overview */}
              <motion.div variants={childVariants}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <h4 className="playfair flex items-center gap-1.5 text-xs font-semibold text-foreground md:text-sm">
                    <BadgeInfo className="size-3.5 shrink-0 text-muted-foreground md:size-4" />

                    Overview
                  </h4>

                  {/* Project Links */}
                  <div className="flex shrink-0 items-center gap-1">
                    {link && (
                      <IconLink
                        href={link}
                        label="Visit project"
                        icon={<Link className="size-3.5 md:size-4" />}
                      />
                    )}

                    {video && (
                      <IconLink
                        href={video}
                        label="Watch project demo"
                        icon={
                          <SquarePlay className="size-3.5 md:size-4" />
                        }
                      />
                    )}

                    {github && (
                      <IconLink
                        href={github}
                        label="View GitHub repository"
                        icon={
                          <Github className="size-3.5 md:size-4" />
                        }
                      />
                    )}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground md:text-[13px]">
                  {fullDescription}
                </p>
              </motion.div>

              {/* Key Features */}
              {details && details.length > 0 && (
                <motion.div variants={childVariants}>
                  <h4 className="playfair mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground md:text-sm">
                    <TextAlignStart className="size-3.5 shrink-0 text-muted-foreground md:size-4" />

                    Key Features
                  </h4>

                  <ul
                    className="
                      list-outside list-disc space-y-1
                      pl-4 marker:text-muted-foreground/60
                    "
                  >
                    {details.map((detail, index) => (
                      <motion.li
                        key={index}
                        variants={childVariants}
                        className="text-xs leading-relaxed text-muted-foreground md:text-[13px]"
                      >
                        {detail}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Tech Stack */}
              {technologies.length > 0 && (
                <motion.div variants={childVariants}>
                  <h4 className="playfair mb-2 flex items-center gap-1.5 text-xs font-semibold text-foreground md:text-sm">
                    <Cpu className="size-3.5 shrink-0 text-muted-foreground md:size-4" />

                    Tech Stack
                  </h4>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <TechStack items={technologies} />
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Project Link Button */
interface IconLinkProps {
  href: string;
  icon: ReactNode;
  label: string;
}

const IconLink = ({
  href,
  icon,
  label,
}: IconLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    title={label}
    aria-label={label}
    className="
      flex size-7 shrink-0 items-center
      justify-center rounded-md
      text-muted-foreground transition-colors
      hover:bg-accent hover:text-foreground
    "
  >
    {icon}
  </a>
);