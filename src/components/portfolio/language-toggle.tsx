"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="inline-flex min-h-11 items-center rounded-full border border-border bg-background p-0.5">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-label="Switch to English"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={cn(
          "h-10 min-w-11 rounded-full px-3 text-xs font-semibold",
          locale === "en"
            ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
            : "text-muted-foreground hover:bg-transparent hover:text-primary",
        )}
      >
        EN
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-label="বাংলায় পরিবর্তন করুন"
        aria-pressed={locale === "bn"}
        onClick={() => setLocale("bn")}
        className={cn(
          "h-10 min-w-11 rounded-full px-3 text-xs font-semibold",
          locale === "bn"
            ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
            : "text-muted-foreground hover:bg-transparent hover:text-primary",
        )}
      >
        বাং
      </Button>
    </div>
  );
}
