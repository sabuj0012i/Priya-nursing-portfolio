"use client";

import type { EducationItem } from "@/data/translations";
import { Reveal } from "@/components/portfolio/reveal";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

type EducationCardProps = {
  item: EducationItem;
  delayMs: number;
};

export function EducationCard({ item, delayMs }: EducationCardProps) {
  const Icon = item.icon;
  const { t, locale } = useLanguage();
  const enCaps = locale === "en";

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
              <p
                className={cn(
                  "text-xs font-semibold text-primary",
                  enCaps && "tracking-widest uppercase",
                )}
              >
                {item.period}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold break-words">
                {item.title}
              </h3>
              <p className="mt-1 text-sm break-words text-muted-foreground">{item.place}</p>
              {item.board ? (
                <p className="mt-1 text-xs break-words text-muted-foreground">{item.board}</p>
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
              <p
                className={cn(
                  "text-[11px] font-semibold text-muted-foreground",
                  enCaps && "tracking-[0.2em] uppercase",
                )}
              >
                {result.label}
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
                {result.gpa}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.cgpaOutOf} {result.scale}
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
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="font-display text-lg leading-snug font-semibold break-words">
              {item.title}
            </h3>
            <p className="mt-1 text-sm break-words text-muted-foreground">{item.place}</p>
            <p className="mt-1 text-xs break-words text-muted-foreground">
              {[item.board, item.group].filter(Boolean).join(" · ")}
            </p>
          </div>
          {item.result ? (
            <div className="w-full self-start rounded-xl border border-border bg-secondary/40 px-4 py-3 text-center sm:w-auto">
              <p className="font-display text-2xl font-semibold text-primary">{item.result}</p>
              <p
                className={cn(
                  "text-[10px] text-muted-foreground",
                  enCaps && "tracking-wider uppercase",
                )}
              >
                {t.gpaOutOf} {item.scale}
              </p>
            </div>
          ) : null}
        </div>
        <p
          className={cn(
            "mt-3 text-xs font-semibold text-primary",
            enCaps && "tracking-wider uppercase",
          )}
        >
          {item.period}
        </p>
      </div>
    </Reveal>
  );
}
