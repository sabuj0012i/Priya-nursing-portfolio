import { ExperienceItem } from "@/components/portfolio/experience-item";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { experience } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="commitment" className="bg-secondary/50">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-24">
        <SectionHeading kicker="Commitment" title="How I Work" />
        <div className="relative space-y-10 before:absolute before:top-2 before:left-[7px] before:h-[calc(100%-16px)] before:w-px before:bg-primary/30 md:before:left-1/2">
          {experience.map((job, index) => (
            <ExperienceItem key={job.role} job={job} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
