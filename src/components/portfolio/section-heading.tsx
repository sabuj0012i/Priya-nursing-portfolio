import { Reveal } from "@/components/portfolio/reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
};

export function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="text-sm font-medium tracking-[0.25em] text-primary uppercase">
        {kicker}
      </p>
      <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-5 h-px w-16 bg-primary/60" />
    </Reveal>
  );
}
