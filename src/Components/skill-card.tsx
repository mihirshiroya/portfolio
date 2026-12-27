import React, { useState } from "react";
import { DottedText } from "./Ui/dotted-text";
import { Progress } from "./progress-bar";

interface SkillCardProps {
  title: string;
  icon: React.ReactNode;
  color?: string;
  progress: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({
  title,
  icon,
  color = "#61dafb",
  progress,
}) => {
  const completedValue = (progress / 100) * 10;
  const [hoverKey, setHoverKey] = useState(0);

  return (
    <div onMouseEnter={() => setHoverKey((n) => n + 1)}
     className="relative w-full md:w-[230px] h-40 bg-background group border border-dashed border-divider line-joints flex flex-col items-start justify-center gap-3 backdrop-blur-md px-4">

      <div className="line-joints pointer-events-none absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="text-5xl scale-150 absolute top-0 right-0 opacity-50 group-hover:opacity-100" style={{ color }}>
          {icon}
        </div>
      </div>

      <div className="flex items-center justify-between w-full mb-3">
        <DottedText text={title} dotSize={1.5} dotGap={0.7} />
      </div>


      <div className="h-2 mt-2 w-full">
        <Progress total={10} completed={completedValue} color={color}  parentHoverKey={hoverKey} />
      </div>

      <div className="h-2 mt-2 w-full flex items-center justify-between mb-3">
        <DottedText text="PROGRESS" dotSize={1} dotGap={0.5} />
        <DottedText text={`${progress} %`} dotSize={1} dotGap={0.5} />
      </div>
    </div>
  );
};