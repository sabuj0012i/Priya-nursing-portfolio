"use client";

import Image from "next/image";
import { CtaButton } from "@/components/portfolio/cta-button";
import { Reveal } from "@/components/portfolio/reveal";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { t, locale } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 sm:gap-12 sm:py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <p
            className={cn(
              "text-sm font-medium text-primary",
              locale === "en" && "tracking-[0.3em] uppercase",
            )}
          >
            {t.role}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight font-semibold break-words sm:text-5xl md:text-6xl">
            {t.fullName}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.heroIntro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CtaButton href="/education">{t.viewEducation}</CtaButton>
            <CtaButton href="/contact" variant="outline">
              {t.getInTouch}
            </CtaButton>
          </div>
        </Reveal>
        <Reveal delayMs={150} className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/25 to-transparent" />
          <Image
            src="/priya-cartoon-portrait.jpg"
            alt={t.portraitAlt}
            width={1024}
            height={1024}
            priority
            className="relative aspect-square w-full rounded-[2rem] object-cover shadow-xl"
          />
        </Reveal>
      </div>
    </section>
  );
}
