"use client";

import { useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/portfolio/brand-mark";
import { CtaButton } from "@/components/portfolio/cta-button";
import { LanguageToggle } from "@/components/portfolio/language-toggle";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language";
import { scrollToSection } from "@/lib/scroll-to";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <a
          href="/"
          onClick={(event) => handleSectionClick(event, "/")}
          className="min-w-0 shrink truncate tracking-tight"
        >
          <BrandMark className="text-xl sm:text-2xl" />
        </a>

        <ul className="ml-auto hidden items-center gap-5 xl:flex">
          {t.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => handleSectionClick(event, link.href)}
                className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 xl:ml-0">
          <LanguageToggle />
          <ThemeToggle />
          <CtaButton href="/contact" variant="nav" className="hidden xl:inline-flex">
            {t.getInTouch}
          </CtaButton>
          <Button
            variant="ghost"
            size="icon"
            className="size-11 text-foreground hover:bg-accent xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>
      </nav>

      {menuOpen ? (
        <ul className="space-y-1 border-t border-border/60 bg-background px-4 py-4 sm:px-6 xl:hidden">
          {t.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => handleSectionClick(event, link.href)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <CtaButton
              href="/contact"
              className="w-full"
              variant="primary"
              onNavigate={() => setMenuOpen(false)}
            >
              {t.getInTouch}
            </CtaButton>
          </li>
        </ul>
      ) : null}
    </header>
  );
}
