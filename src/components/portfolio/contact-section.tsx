import { ContactCard } from "@/components/portfolio/contact-card";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { SocialLinks } from "@/components/portfolio/social-links";
import { contactItems } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="bg-secondary/50">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <SectionHeading kicker="Contact" title="Let's Start the Conversation" />
        <Reveal className="grid gap-6 sm:grid-cols-3">
          {contactItems.map((item) => (
            <ContactCard
              key={item.label}
              label={item.label}
              value={item.value}
              href={"href" in item ? item.href : undefined}
            />
          ))}
        </Reveal>
        <Reveal delayMs={100} className="mt-10">
          <SocialLinks variant="card" className="justify-center" />
        </Reveal>
      </div>
    </section>
  );
}
