"use client";

import { BrandMark } from "@/components/portfolio/brand-mark";
import { useLanguage } from "@/lib/language";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground md:flex-row">
        <BrandMark className="text-lg text-foreground" />
        <p className="max-w-prose text-center break-words md:text-right">
          © {new Date().getFullYear()} {t.fullName}. {t.rights}
        </p>
      </div>
    </footer>
  );
}
