import type { Experience } from "@/data/portfolio";
import { Reveal } from "@/components/portfolio/reveal";
import { cn } from "@/lib/utils";

type ExperienceItemProps = {
  job: Experience;
  index: number;
  isFirst?: boolean;
};

export function ExperienceItem({ job, index, isFirst = false }: ExperienceItemProps) {
  const isEven = index % 2 === 0;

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
      <p className="text-xs font-semibold tracking-widest text-primary uppercase">
        {job.period}
      </p>
      <h3 className="mt-1 font-display text-2xl font-semibold">{job.role}</h3>
      <p className="text-sm font-medium text-muted-foreground">{job.place}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{job.desc}</p>
    </Reveal>
  );
}
