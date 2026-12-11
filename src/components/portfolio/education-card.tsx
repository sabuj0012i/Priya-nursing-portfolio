import type { Education } from "@/data/portfolio";
import { Reveal } from "@/components/portfolio/reveal";

type EducationCardProps = {
  item: Education;
  delayMs: number;
};

export function EducationCard({ item, delayMs }: EducationCardProps) {
  const Icon = item.icon;

  return (
    <Reveal
      delayMs={delayMs}
      className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
        <Icon size={22} />
      </div>
      <div>
        <h3 className="font-display text-lg leading-snug font-semibold">{item.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
        <p className="mt-1 text-xs font-semibold tracking-wider text-primary uppercase">
          {item.period}
        </p>
        <ul className="mt-3 space-y-1">
          {item.lines.map((line) => (
            <li key={line} className="text-sm leading-relaxed text-muted-foreground">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
