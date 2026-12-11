"use client";

import { EducationCard } from "@/components/portfolio/education-card";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { useLanguage } from "@/lib/language";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading kicker={t.educationKicker} title={t.educationTitle} />
        <div className="grid gap-6 sm:grid-cols-2">
          {t.education.map((item, index) => (
            <EducationCard key={item.title} item={item} delayMs={index * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
