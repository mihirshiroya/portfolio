import type { ReactNode } from "react";

export default function Section({ children }: { children: ReactNode }) {
  return (
    <div className="section-frame border-b border-dashed border-divider bg-background">
      <div className="line-joints relative mx-auto flex w-[calc(100%-16px)] max-w-[calc(48rem+2px)] flex-col justify-center border-x border-dashed border-divider">
        <div className="relative">
          {children}
        </div>
        <div aria-hidden="true" className="divider-glow" />
      </div>
    </div>
  );
}
