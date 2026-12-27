import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import TechStack from "./tech-stack";

export type Experience = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  replies: Experience[];
  tech?: string[];
  logo?: string;
} & (
  | { level: "company" | "position"; details: string }
  | { level: "detail"; details: string[] }
);

interface ExperienceThreadProps {
  experience: Experience;
  depth?: number;
  isLast?: boolean;
}

const containerVariants = {
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      duration: 0.2,
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.2,
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const childVariants = {
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.15 },
  },
  closed: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.15 },
  },
};

const LINE_COLOR = "border-muted-foreground/25";

export function ExperienceThread({
  experience,
  depth = 0,
  isLast = false,
}: ExperienceThreadProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const childrenId = useId();
  const hasReplies = experience.replies.length > 0;

  return (
    <motion.div
      variants={childVariants}
      className="relative min-w-0"
    >
      {/* Parent Thread Connectors */}
      {depth > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-(--branch) w-(--branch)"
        >
          {/* Continuous Vertical Line */}
          {!isLast && (
            <div
              className={`absolute -bottom-5 left-0 top-0 border-l ${LINE_COLOR}`}
            />
          )}

          {/* Rounded L-Shaped Connector */}
          <div
            className={`absolute left-0 top-0 h-[11px] w-full rounded-bl-[8px] border-b border-l ${LINE_COLOR}`}
          />
        </div>
      )}

      {/* Experience Header and Content */}
      <div className="relative flex min-w-0 items-start gap-2">
        {/* Expand / Collapse Column */}
        <div className={`relative flex w-5 shrink-0 flex-col items-center ${depth === 0 ? "self-center" : ""}`}>
          {hasReplies ? (
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls={childrenId}
              aria-label={
                isExpanded
                  ? "Collapse experience"
                  : "Expand experience"
              }
              className="relative z-10 flex size-5 items-center justify-center rounded bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {isExpanded ? (
                <ChevronDown className="size-3.5" />
              ) : (
                <ChevronRight className="size-3.5" />
              )}
            </button>
          ) : (
            <div className="relative z-10 flex size-5 items-center justify-center">
              <span className="size-1.5 rounded-full bg-muted-foreground/60" />
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="relative min-w-0 flex-1">
          {/* Company Level */}
          {experience.level === "company" && (
            <div className="flex w-full items-center gap-3">
              {experience.logo && (
                <img
                  src={experience.logo}
                  alt={experience.company}
                  className="size-9 shrink-0 rounded-full object-cover md:size-10"
                />
              )}

              <div className="grid min-w-0 flex-1 grid-cols-1 gap-x-3 gap-y-1 md:grid-cols-[1fr_auto]">
                {/* Company Name */}
                <h3 className="text-sm font-semibold leading-5 text-foreground md:text-base">
                  {experience.company}
                </h3>

                {/* Employment Duration */}
                <p className="text-[11px] font-medium leading-normal text-muted-foreground md:text-right md:text-xs">
                  {experience.startDate} — {experience.endDate}
                </p>

                {/* Number of Positions */}
                <p className="text-[11px] font-medium text-muted-foreground md:text-xs">
                  Positions: {experience.replies.length}
                </p>
              </div>
            </div>
          )}

          {/* Position Level */}
          {experience.level === "position" && (
            <div className="space-y-1">
              <h3 className="text-xs font-semibold leading-5 text-foreground md:text-sm">
                {experience.role}
              </h3>

              <p className="text-[11px] font-medium leading-normal text-muted-foreground md:text-xs">
                {experience.startDate} — {experience.endDate}
              </p>
            </div>
          )}

          {/* Detail Level */}
          {experience.level === "detail" && (
            <div className="space-y-4">
              {/* Key Responsibilities */}
              {experience.details.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-foreground md:text-sm">
                    Key Responsibilities
                  </h4>

                  <ul className="list-outside list-disc space-y-2 pl-4 marker:text-muted-foreground/60">
                    {experience.details.map((detail, index) => (
                      <motion.li
                        key={index}
                        variants={childVariants}
                        className="text-xs leading-relaxed text-muted-foreground md:text-[13px]"
                      >
                        {detail}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              {experience.tech && experience.tech.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-foreground md:text-sm">
                    Tech Stack
                  </h4>

                  <motion.div
                    variants={childVariants}
                    className="flex text-xs [&>div]:flex-wrap [&>div]:gap-y-2 [&>div]:-space-x-1"
                  >
                    <TechStack items={experience.tech} />
                  </motion.div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Vertical Connector Below Chevron */}
        {hasReplies && isExpanded && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-[10px] ${depth === 0 ? "top-1/2" : "top-5"} border-l ${LINE_COLOR}`}
          />
        )}
      </div>

      {/* Expandable Nested Experience Threads */}
      <AnimatePresence initial={false}>
        {hasReplies && isExpanded && (
          <motion.div
            id={childrenId}
            key="children"
            variants={containerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="relative overflow-hidden"
          >
            <div className="relative space-y-5 pl-[calc(10px+var(--branch))] pt-3">
              {/* Connect Parent to First Child */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-[10px] top-0 h-3 border-l ${LINE_COLOR}`}
              />

              {experience.replies.map((reply, index) => (
                <ExperienceThread
                  key={reply.id}
                  experience={reply}
                  depth={depth + 1}
                  isLast={
                    index === experience.replies.length - 1
                  }
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}