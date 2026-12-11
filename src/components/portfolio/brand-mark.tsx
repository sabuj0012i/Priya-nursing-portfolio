"use client";

import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  const { t } = useLanguage();

  return (
    <span className={cn("font-display font-semibold", className)}>
      {t.firstName} <span className="text-primary">{t.highlightName}</span>
    </span>
  );
}
