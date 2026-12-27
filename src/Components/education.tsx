import { Fragment } from "react";
import { PixelDivider } from "./Ui/pixel-divider";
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
    <div className="w-full">
      {education.map((edu, index) => (
        <Fragment key={edu.id}>
          {index > 0 && <PixelDivider />}
          <article className="flex items-start gap-3 px-4 py-5 sm:items-center sm:gap-4 sm:p-6">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-divider bg-white sm:size-14">
              {edu.link ? (
                <a
                  href={edu.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${edu.college} website`}
                  className="flex size-full items-center justify-center"
                >
                  <img src={edu.logo} alt={edu.college} className="size-3/4 object-contain transition-transform hover:scale-110" />
                </a>
              ) : (
                <img src={edu.logo} alt={edu.college} className="size-3/4 object-contain" />
              )}
            </div>
            <div className="grid min-w-0 flex-1 gap-x-4 gap-y-1.5 md:grid-cols-[1fr_auto] md:items-center">
              <h3 className="playfair text-base font-semibold leading-snug md:text-lg">
                {edu.degree}
              </h3>
              <p className="text-sm text-muted-foreground md:col-start-1 md:row-start-2">
                {edu.college}, {edu.location}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs font-medium text-muted-foreground md:col-start-2 md:row-span-2 md:row-start-1 md:flex-col md:items-end md:pt-0 md:text-sm">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-yellow-500" />
                  {edu.startYear} — {edu.endYear}
                </span>
                <span className="flex items-center gap-1.5">
                  <BadgePercent className="size-3.5 text-green-500" />
                  {edu.cgpa}
                </span>
              </div>
            </div>
          </article>
        </Fragment>
      ))}
    </div>
  );
}
