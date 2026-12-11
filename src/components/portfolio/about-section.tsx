import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { StatCard } from "@/components/portfolio/stat-card";
import { stats } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="bg-secondary/50">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <SectionHeading kicker="About Me" title="Career Objective" />
        <Reveal className="space-y-5 text-center text-lg leading-relaxed text-muted-foreground">
          <p>
            To build a career through a creative and challenging position, where
            there is a chance to work with people in a dynamic environment, gather
            knowledge, and contribute as well.
          </p>
          <p>
            I am studying for a Diploma in Midwifery at Manikganj Nursing College.
            I can read, write, and speak both Bangla and English.
          </p>
        </Reveal>
        <Reveal delayMs={100} className="mt-12 grid grid-cols-3 gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
