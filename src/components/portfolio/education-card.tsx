import type { Education } from "@/data/portfolio";
import { Reveal } from "@/components/portfolio/reveal";
import { cn } from "@/lib/utils";

type EducationCardProps = {
  item: Education;
  delayMs: number;
};

export function EducationCard({ item, delayMs }: EducationCardProps) {
  const Icon = item.icon;

  if (item.featured && item.yearResults) {
    return (
      <Reveal
        delayMs={delayMs}
        className="rounded-2xl border border-primary/25 bg-card p-6 shadow-sm sm:col-span-2 sm:p-8"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Icon size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                {item.period}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
              {item.board ? (
                <p className="mt-1 text-xs text-muted-foreground">{item.board}</p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {item.yearResults.map((result) => (
            <div
              key={result.label}
              className="rounded-2xl border border-border bg-secondary/40 px-4 py-5 text-center"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                {result.label}
              </p>
              <p className="mt-3 font-display text-4xl font-semibold text-primary">
                {result.gpa}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                CGPA out of {result.scale}
              </p>
            </div>
          ))}
        </div>

        {item.note ? (
          <p className="mt-6 rounded-xl bg-accent/70 px-4 py-3 text-center text-sm text-muted-foreground">
            {item.note}
          </p>
        ) : null}
      </Reveal>
    );
  }

  return (
    <Reveal
      delayMs={delayMs}
      className={cn(
        "flex items-start gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm",
        "hover:border-primary/40 hover:shadow-md",
      )}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
        <Icon size={22} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg leading-snug font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {[item.board, item.group].filter(Boolean).join(" · ")}
            </p>
          </div>
          {item.result ? (
            <div className="rounded-xl border border-border bg-secondary/40 px-4 py-3 text-center">
              <p className="font-display text-2xl font-semibold text-primary">{item.result}</p>
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                GPA / {item.scale}
              </p>
            </div>
          ) : null}
        </div>
        <p className="mt-3 text-xs font-semibold tracking-wider text-primary uppercase">
          {item.period}
        </p>
      </div>
    </Reveal>
  );
}
