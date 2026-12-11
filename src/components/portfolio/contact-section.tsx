"use client";

import { ContactCard } from "@/components/portfolio/contact-card";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { useLanguage } from "@/lib/language";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-secondary/50">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <SectionHeading kicker={t.contactKicker} title={t.contactTitle} />
        <Reveal className="grid gap-4 md:grid-cols-3 md:gap-6">
          {t.contact.map((item) => (
            <ContactCard
              key={item.key}
              contactKey={item.key}
              label={item.label}
              value={item.value}
              href={item.href}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
