import { ChevronDown } from "lucide-react";

interface Period {
  startDate: string;
  endDate: string;
}

interface Company extends Period {
  company: string;
  logo: string;
  replies: (Period & {
    id: string;
    role: string;
    replies: { details: string[]; tech: string[] }[];
  })[];
}

function Dates({ startDate, endDate }: Period) {
  return (
    <span className="flex items-center gap-2 text-xs tabular-nums text-muted-foreground">
      {endDate === "Present" && (
        <span className="size-1.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/10" />
      )}
      {startDate} – {endDate}
    </span>
  );
}

export function ExperienceThread({ experience }: { experience: Company }) {
  return (
    <article className="px-4 py-5 sm:px-6 sm:py-6">
      <header className="flex items-center gap-3 sm:gap-4">
        <img
          src={experience.logo}
          alt=""
          className="size-11 shrink-0 rounded-xl border border-divider bg-white object-contain p-1.5 shadow-sm sm:size-12"
        />
        <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-base font-semibold leading-snug tracking-tight sm:text-lg">
            {experience.company}
          </h3>
          <Dates {...experience} />
        </div>
      </header>
      <div className="ml-[21px] sm:ml-[23px]">
        {experience.replies.map((position) => {
          const current = position.endDate === "Present";
          const separateDates = position.startDate !== experience.startDate ||
            position.endDate !== experience.endDate;

          return (
            <details
              key={position.id}
              open={current}
              className="group relative pl-6 before:absolute before:inset-y-0 before:left-0 before:border-l before:border-divider last:before:bottom-auto last:before:h-7 sm:pl-10"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 pt-3 [&::-webkit-details-marker]:hidden">
                <span className="absolute -left-1 top-6 size-[9px] border border-muted-foreground/60 bg-background group-open:border-foreground group-open:bg-foreground" />
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-sm font-medium leading-6">{position.role}</span>
                  {separateDates && <Dates {...position} />}
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-divider text-muted-foreground group-hover:bg-muted group-open:bg-muted">
                  <ChevronDown aria-hidden className="size-4 group-open:rotate-180 motion-safe:transition-transform" />
                </span>
              </summary>
              {position.replies.map(({ details, tech }) => (
                <div key={details[0]} className="space-y-4 pt-3">
                  <ul className="list-disc space-y-2 pl-4 text-sm leading-6 text-foreground/75 marker:text-muted-foreground/60">
                    {details.map((detail) => (
                      <li key={detail}>
                        {detail.split("*").map((part, index) =>
                          index % 2 ? <strong key={index} className="font-medium text-foreground">{part}</strong> : part
                        )}
                      </li>
                    ))}
                  </ul>
                  <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                    {tech.map((name) => (
                      <li key={name} className="rounded-md border border-divider bg-muted/50 px-2 py-1 text-xs font-medium text-foreground/80">
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          );
        })}
      </div>
    </article>
  );
}
