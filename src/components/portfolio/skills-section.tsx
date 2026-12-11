"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { SkillCard } from "@/components/portfolio/skill-card";
import { useLanguage } from "@/lib/language";

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading kicker={t.skillsKicker} title={t.skillsTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.map((skill, index) => (
            <SkillCard key={skill.title} skill={skill} delayMs={index * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
