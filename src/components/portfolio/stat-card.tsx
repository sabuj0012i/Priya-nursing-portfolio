"use client";

import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  const { locale } = useLanguage();

  return (
    <div className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm sm:p-6">
      <p className="font-display text-2xl font-semibold text-primary sm:text-3xl md:text-4xl">
        {value}
      </p>
      <p
        className={cn(
          "mt-1 text-xs leading-snug font-medium text-muted-foreground md:text-sm",
          locale === "en" && "tracking-wider uppercase",
        )}
      >
        {label}
      </p>
    </div>
  );
}
