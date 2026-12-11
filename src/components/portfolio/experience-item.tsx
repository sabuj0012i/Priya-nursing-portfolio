"use client";

import type { ExperienceItem as ExperienceData } from "@/data/translations";
import { Reveal } from "@/components/portfolio/reveal";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

type ExperienceItemProps = {
  job: ExperienceData;
  index: number;
  isFirst?: boolean;
};

export function ExperienceItem({ job, index, isFirst = false }: ExperienceItemProps) {
  const isEven = index % 2 === 0;
  const { locale } = useLanguage();

  return (
    <Reveal
      className={cn(
        "relative pl-8 md:w-1/2 md:pl-0",
        isEven ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12",
      )}
    >
      <span
        className={cn(
          "absolute top-2 left-0 h-[15px] w-[15px] rounded-full border-2 border-primary md:left-auto",
          isEven ? "md:-right-[8px]" : "md:-left-[8px]",
          isFirst ? "bg-transparent" : "bg-background",
        )}
      />
      <p
        className={cn(
          "text-xs font-semibold text-primary",
          locale === "en" && "tracking-widest uppercase",
        )}
      >
        {job.period}
      </p>
      <h3 className="mt-1 font-display text-xl font-semibold break-words md:text-2xl">
        {job.role}
      </h3>
      <p className="text-sm font-medium break-words text-muted-foreground">{job.place}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{job.desc}</p>
    </Reveal>
  );
}
