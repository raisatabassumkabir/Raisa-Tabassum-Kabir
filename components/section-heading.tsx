import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  label,
  title,
  aside,
  dark = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
}) {
  return (
    <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className={cn("eyebrow flex items-center gap-3", dark && "text-white/50")}>
          <span className={dark ? "text-primary" : "text-primary"}>{index}</span>
          <span className={cn("h-px w-8", dark ? "bg-white/20" : "bg-foreground/20")} />
          {label}
        </p>
        <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1]">{title}</h2>
      </div>
      {aside && (
        <div className={cn("text-base leading-relaxed md:col-span-4", dark ? "text-white/60" : "text-muted-foreground")}>
          {aside}
        </div>
      )}
    </Reveal>
  );
}
