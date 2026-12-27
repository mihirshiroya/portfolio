import { BadgePercent, Calendar } from "lucide-react";
import ssasitLogo from "../assets/ssasit-logo.png";
import tdecLogo from "../assets/tdec-logo.png";

export interface EducationItem {
  id: string;
  logo: string;
  college: string;
  degree: string;
  location: string;
  cgpa: string;
  link?: string;
  startYear: string;
  endYear: string;
}

interface EducationSectionProps {
  education: EducationItem[];
}

const Education = () => {
  const educationData: EducationItem[] = [
    {
      id: "edu1",
      logo: ssasitLogo,
      college: "SSASIT",
      degree: "BE in Computer Engineering",
      location: "Surat",
      cgpa: "8.23",
      link: "https://ssasit.edu.in/",
      startYear: "2022",
      endYear: "2025",
    },
    {
      id: "edu2",
      logo: tdecLogo,
      college: "TDEC",
      degree: "Diploma in Computer Engineering",
      location: "Surat",
      cgpa: "8.08",
      link: "https://tapidiploma.org/",
      startYear: "2019",
      endYear: "2022",
    },
  ];

  return <EducationSection education={educationData} />;
};

export default Education;

export function EducationSection({
  education,
}: EducationSectionProps) {
  return (
    <div className="w-full divided-rows divide-y divide-dashed divide-divider">
      {education.map((edu) => (
        <div
          key={edu.id}
          className="flex items-center gap-3 bg-background px-3 py-3 md:gap-4"
        >
          {/* College Logo */}
          <div
            className="
              flex size-12 shrink-0 items-center
              justify-center overflow-hidden rounded-full
              border border-ring/40 md:size-16
            "
          >
            {edu.link ? (
              <a
                href={edu.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${edu.college} website`}
                className="flex size-full items-center justify-center"
              >
                <img
                  src={edu.logo}
                  alt={edu.college}
                  className="
                    size-3/4 object-contain
                    transition-transform duration-300
                    hover:scale-110
                  "
                />
              </a>
            ) : (
              <img
                src={edu.logo}
                alt={edu.college}
                className="size-3/4 object-contain"
              />
            )}
          </div>

          {/* Education Information */}
          <div className="min-w-0 flex-1 space-y-1">
            {/* Degree and Desktop Duration */}
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <h3 className="playfair text-sm font-semibold leading-tight text-foreground md:text-base">
                {edu.degree}
              </h3>

              <span className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground md:flex">
                <Calendar className="size-3.5 text-yellow-500/80" />

                {edu.startYear} — {edu.endYear}
              </span>
            </div>

            {/* College and Location */}
            <p className="text-xs font-medium leading-normal text-muted-foreground md:text-[13px]">
              {edu.college}, {edu.location}
            </p>

            {/* Additional Information */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {/* Mobile Duration */}
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground md:hidden">
                <Calendar className="size-3.5 text-yellow-500/80" />

                {edu.startYear} — {edu.endYear}
              </span>

              {/* CGPA */}
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <BadgePercent className="size-3.5 text-green-500/80" />

                {edu.cgpa}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}