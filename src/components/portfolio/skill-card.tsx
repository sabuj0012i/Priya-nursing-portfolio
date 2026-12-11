import type { SkillItem } from "@/data/translations";
import { Reveal } from "@/components/portfolio/reveal";

type SkillCardProps = {
  skill: SkillItem;
  delayMs: number;
};

export function SkillCard({ skill, delayMs }: SkillCardProps) {
  const Icon = skill.icon;

  return (
    <Reveal
      delayMs={delayMs}
      className="group rounded-2xl border border-border bg-card p-7 shadow-sm hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold">{skill.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.desc}</p>
    </Reveal>
  );
}
