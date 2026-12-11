"use client";

import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { StatCard } from "@/components/portfolio/stat-card";
import { useLanguage } from "@/lib/language";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-secondary/50">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <SectionHeading kicker={t.aboutKicker} title={t.aboutTitle} />
        <Reveal className="space-y-5 text-center text-lg leading-relaxed text-muted-foreground">
          <p>{t.aboutP1}</p>
          <p>{t.aboutP2}</p>
        </Reveal>
        <Reveal delayMs={100} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {t.stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
