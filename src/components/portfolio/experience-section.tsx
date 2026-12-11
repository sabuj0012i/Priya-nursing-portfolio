"use client";

import { ExperienceItem } from "@/components/portfolio/experience-item";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { useLanguage } from "@/lib/language";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="bg-secondary/50">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-24">
        <SectionHeading kicker={t.experienceKicker} title={t.experienceTitle} />
        <div className="relative space-y-10 pb-4 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-t before:from-primary/55 before:to-primary/15 md:before:left-1/2">
          {t.experience.map((job, index) => (
            <ExperienceItem
              key={`${job.place}-${job.role}`}
              job={job}
              index={index}
              isFirst={index === 0}
            />
          ))}
          <span
            aria-hidden
            className="absolute bottom-0 left-0 z-10 h-[15px] w-[15px] rounded-full border-2 border-primary bg-primary md:left-1/2 md:-translate-x-1/2"
          />
        </div>
      </div>
    </section>
  );
}
