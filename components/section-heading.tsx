import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function SectionHeading({ title, aside }: { title: ReactNode; aside?: ReactNode }) {
  return (
    <Reveal className="mb-12 grid gap-5 md:mb-14 md:grid-cols-12 md:items-end">
      <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.15] md:col-span-7">{title}</h2>
      {aside && (
        <div className="max-w-md text-[15px] leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9">
          {aside}
        </div>
      )}
    </Reveal>
  );
}
