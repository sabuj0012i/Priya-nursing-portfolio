import Image from "next/image";
import { CtaButton } from "@/components/portfolio/cta-button";
import { Reveal } from "@/components/portfolio/reveal";
import { SocialLinks } from "@/components/portfolio/social-links";
import { profile } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <p className="text-sm font-medium tracking-[0.3em] text-primary uppercase">
            {profile.role}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight font-semibold md:text-6xl">
            {profile.fullName}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Looking for a creative, challenging place to work with people, keep
            learning, and contribute in a dynamic environment.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CtaButton href="#education">View Education</CtaButton>
            <CtaButton href="#contact" variant="outline">
              Get in Touch
            </CtaButton>
          </div>
          <SocialLinks className="mt-8" />
        </Reveal>
        <Reveal delayMs={150} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/25 to-transparent" />
          <Image
            src="/priya-cartoon-portrait.jpg"
            alt={`${profile.fullName}, midwifery student`}
            width={1024}
            height={1024}
            priority
            className="relative aspect-square w-full rounded-[2rem] object-cover shadow-xl"
          />
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-border bg-card px-5 py-4 shadow-lg">
            <p className="font-display text-3xl font-semibold text-primary">3.93</p>
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Third Year CGPA
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
