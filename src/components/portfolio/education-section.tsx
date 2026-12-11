import { EducationCard } from "@/components/portfolio/education-card";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { education } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading kicker="Education" title="Qualifications & Certifications" />
        <div className="grid gap-6 sm:grid-cols-2">
          {education.map((item, index) => (
            <EducationCard key={item.title} item={item} delayMs={index * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
