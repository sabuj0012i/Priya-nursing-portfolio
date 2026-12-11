"use client";

import { Reveal } from "@/components/portfolio/reveal";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  kicker: string;
  title: string;
};

export function SectionHeading({ kicker, title }: SectionHeadingProps) {
  const { locale } = useLanguage();

  return (
    <Reveal className="mb-12 text-center">
      <p
        className={cn(
          "text-sm font-medium text-primary",
          locale === "en" && "tracking-[0.25em] uppercase",
        )}
      >
        {kicker}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold break-words text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-5 h-px w-16 bg-primary/60" />
    </Reveal>
  );
}
