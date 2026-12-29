import { FaReact, FaNodeJs, FaJava, FaFigma } from "react-icons/fa";
import {
  SiDotnet, SiExpress, SiFirebase, SiJavascript, SiJest, SiKotlin,
  SiMongodb, SiNextdotjs, SiPostgresql, SiRedux, SiStorybook,
  SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

const groups = [
  ["Languages", [
    ["TypeScript", SiTypescript], ["JavaScript", SiJavascript],
    ["Java", FaJava], ["Kotlin", SiKotlin], ["C#", TbBrandCSharp],
  ]],
  ["Frontend", [
    ["React", FaReact], ["Next.js", SiNextdotjs],
    ["Tailwind CSS", SiTailwindcss], ["Redux", SiRedux],
  ]],
  ["Backend", [
    ["Node.js", FaNodeJs], ["Express.js", SiExpress], [".NET", SiDotnet],
  ]],
  ["Databases", [
    ["PostgreSQL", SiPostgresql], ["MongoDB", SiMongodb], ["Firebase", SiFirebase],
  ]],
  ["Testing & Tools", [["Jest", SiJest], ["Storybook", SiStorybook]]],
  ["Design", [["Figma", FaFigma]]],
] as const;

export default function SkillSection() {
  return (
    <dl aria-label="Skills" className="divide-y divide-divider">
      {groups.map(([category, skills], index) => (
        <div key={category} className="grid sm:grid-cols-[10rem_1fr]">
          <dt className="flex items-center gap-2 px-4 pt-3 text-sm font-medium sm:border-r sm:border-dashed sm:border-divider sm:py-3">
            <span aria-hidden="true" className="font-mono text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            {category}
          </dt>
          <dd className="flex flex-wrap items-center gap-1.5 px-4 pt-2 pb-3 sm:py-4">
            {skills.map(([name, Icon]) => (
              <span key={name} className="inline-flex items-center gap-1.5 rounded-full border border-divider bg-foreground/5 px-2 py-1 font-mono text-xs leading-4">
                <Icon aria-hidden="true" className="size-3.5 text-muted-foreground" />
                {name}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
