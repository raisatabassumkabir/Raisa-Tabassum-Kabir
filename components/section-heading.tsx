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
    <Reveal className="mb-14 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className={cn("eyebrow", dark && "!text-sage-light")}>
          {index} · {label}
        </p>
        <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.15]">{title}</h2>
      </div>
      {aside && (
        <div className={cn("text-[15px] leading-relaxed md:col-span-4 md:col-start-9", dark ? "text-paper/65" : "text-muted-foreground")}>
          {aside}
        </div>
      )}
    </Reveal>
  );
}
