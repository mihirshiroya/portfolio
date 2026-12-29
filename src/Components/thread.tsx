import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

export function ExperienceThread({ experience }: ExperienceThreadProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const childrenId = useId();

  if (experience.level === "detail") {
    return (
      <motion.div variants={childVariants} className="relative pl-8 pt-3 sm:pl-10">
        <div aria-hidden="true" className="absolute left-0 top-0 h-6 w-5 rounded-bl-lg border-b border-l border-muted-foreground/25 sm:w-7" />
        <span aria-hidden="true" className="absolute left-5 -translate-x-1/2 top-[20px] size-1.5 rounded-full bg-muted-foreground/60 sm:left-7" />
        <div className="space-y-4">
          {/* Key Responsibilities */}
          {experience.details.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-foreground md:text-[0.9375rem]">
                Key Responsibilities
              </h4>
              <ul className="list-outside list-disc space-y-2 pl-4 marker:text-muted-foreground/60">
                {experience.details.map((detail, index) => (
                  <motion.li
                    key={index}
                    variants={childVariants}
                    className="text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]"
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
              <h4 className="text-sm font-semibold text-foreground md:text-[0.9375rem]">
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
      </motion.div>
    );
  }

  const company = experience.level === "company";
  const Heading = company ? "h3" : "h4";

  return (
    <motion.div variants={childVariants} className={company ? "min-w-0" : "group/role relative min-w-0 pl-5 pt-3 md:pl-6"}>
      {!company && (
        <>
          <span aria-hidden="true" className="absolute left-0 top-0 h-6 w-5 rounded-bl-lg border-b border-l border-muted-foreground/25 md:w-6" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 border-l border-muted-foreground/25 group-last/role:hidden" />
        </>
      )}
      <Heading className="relative">
        {!company && (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute left-0 top-3 z-10 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted-foreground" />
            {isExpanded && (
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 top-3 border-l border-muted-foreground/25" />
            )}
          </>
        )}
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={childrenId}
          onClick={() => setIsExpanded((open) => !open)}
          className={`${company ? "" : "pl-3"} flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-md text-left transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2`}
        >
          {company && experience.logo && (
            <img src={experience.logo} alt="" className="size-9 shrink-0 rounded-full object-cover md:size-10" />
          )}
          <span className={`flex min-w-0 flex-1 flex-col gap-1 ${company ? "md:flex-row md:items-center md:justify-between" : ""}`}>
            <span className={`font-semibold leading-6 ${company ? "text-base" : "text-sm md:text-[0.9375rem]"}`}>
              {company ? experience.company : experience.role}
            </span>
            <span className="shrink-0 text-xs font-medium text-muted-foreground md:text-sm">
              {experience.startDate} — {experience.endDate}
            </span>
          </span>
        </button>
      </Heading>
      <div id={childrenId}>
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              variants={containerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="overflow-hidden"
            >
              <div className={company ? "ml-[18px] md:ml-5" : undefined}>
                {experience.replies.map((reply) => (
                  <ExperienceThread key={reply.id} experience={reply} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
